<?php

namespace Tests\Feature\Auth;

use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_user_cannot_change_their_role_or_university_id(): void
    {
        $user = User::factory()->student()->create();
        $universityId = $user->university_id;

        $this->actingAs($user)
            ->put(route('profile.update'), [
                'name' => 'New Name',
                'email' => 'new@course.test',
                'role' => 'admin',
                'university_id' => 'CHANGED',
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'New Name',
            'email' => 'new@course.test',
            'role' => 'student',
            'university_id' => $universityId,
        ]);
    }

    public function test_the_email_of_another_user_is_rejected(): void
    {
        $other = User::factory()->create();

        $this->actingAs(User::factory()->student()->create())
            ->put(route('profile.update'), ['name' => 'Name', 'email' => $other->email])
            ->assertSessionHasErrors('email');
    }

    public function test_a_student_can_remove_their_email(): void
    {
        User::factory()->student()->create(['email' => null]);
        $student = User::factory()->student()->create();

        $this->actingAs($student)->put(route('profile.update'), ['name' => 'Name', 'email' => ''])
            ->assertSessionHasNoErrors();

        $this->assertNull($student->refresh()->email);
        $this->get(route('profile.edit'))->assertInertia(fn ($page) => $page->where('profile.email', null));
    }

    public function test_the_email_of_an_admin_and_a_teacher_stays_required(): void
    {
        foreach (['admin', 'teacher'] as $role) {
            $this->actingAs(User::factory()->{$role}()->create())
                ->put(route('profile.update'), ['name' => 'Name', 'email' => ''])
                ->assertSessionHasErrors('email');
        }
    }

    public function test_changing_the_password_needs_the_current_one(): void
    {
        $user = User::factory()->student()->create();
        $new = ['password' => 'new-password', 'password_confirmation' => 'new-password'];
        $this->actingAs($user);

        $this->put(route('profile.password.update'), ['current_password' => 'wrong', ...$new])
            ->assertSessionHasErrors('current_password');
        $this->assertTrue(Hash::check('password', $user->refresh()->password));

        $this->put(route('profile.password.update'), ['current_password' => 'password', ...$new])
            ->assertSessionHasNoErrors();
        $this->assertTrue(Hash::check('new-password', $user->refresh()->password));
    }

    public function test_the_university_id_cannot_become_the_password(): void
    {
        $user = User::factory()->student()->create();

        $this->actingAs($user)->put(route('profile.password.update'), [
            'current_password' => 'password',
            'password' => $user->university_id,
            'password_confirmation' => $user->university_id,
        ])->assertSessionHasErrors('password');
    }

    public function test_a_new_password_has_8_to_72_characters(): void
    {
        $this->actingAs(User::factory()->admin()->create());
        $change = fn (int $length) => $this->put(route('profile.password.update'), [
            'current_password' => 'password',
            'password' => str_repeat('a', $length),
            'password_confirmation' => str_repeat('a', $length),
        ]);

        $change(7)->assertSessionHasErrors('password');
        $change(73)->assertSessionHasErrors('password');
        $change(72)->assertSessionHasNoErrors();
    }

    public function test_every_role_can_save_a_phone_number(): void
    {
        foreach (['admin', 'teacher', 'student'] as $role) {
            $user = User::factory()->{$role}()->create();

            $this->actingAs($user)->put(route('profile.update'), [
                'name' => 'Name', 'email' => $user->email, 'phone' => '+880 1712-345678',
            ])->assertSessionHasNoErrors();

            $this->assertSame('+880 1712-345678', $user->refresh()->phone);
        }

        $this->get(route('profile.edit'))
            ->assertInertia(fn ($page) => $page->where('profile.phone', '+880 1712-345678'));
    }

    public function test_a_phone_number_has_only_digits_spaces_hyphens_and_a_leading_plus(): void
    {
        $this->actingAs($user = User::factory()->student()->create());

        foreach (['phone', '123', '0171+2345678', str_repeat('1', 21)] as $phone) {
            $this->put(route('profile.update'), ['name' => 'Name', 'phone' => $phone])
                ->assertSessionHasErrors('phone');
        }
        $this->assertNull($user->refresh()->phone);
    }

    public function test_a_user_can_add_and_replace_the_profile_picture(): void
    {
        Storage::fake('local');
        $this->actingAs($user = User::factory()->student()->create());
        $upload = fn (string $name) => $this->post(route('profile.photo.update'), [
            'photo' => UploadedFile::fake()->image($name),
        ])->assertSessionHasNoErrors();
        $this->get(route('users.photo', $user))->assertNotFound();

        $upload('first.png');
        $first = $user->refresh()->avatar_path;
        Storage::disk('local')->assertExists($first);
        $this->get(route('users.photo', $user))->assertOk();

        $upload('second.jpg');
        Storage::disk('local')->assertMissing($first);
        Storage::disk('local')->assertExists($user->refresh()->avatar_path);
        $this->get(route('profile.edit'))
            ->assertInertia(fn ($page) => $page->where('auth.user.avatar_url', $user->avatar_url));

        // Saving the other details keeps the picture
        $this->put(route('profile.update'), ['name' => 'Other'])->assertSessionHasNoErrors();
        Storage::disk('local')->assertExists($user->refresh()->avatar_path);
    }

    public function test_only_a_real_picture_up_to_2_mb_is_accepted(): void
    {
        Storage::fake('local');
        $this->actingAs($user = User::factory()->student()->create());

        $files = [
            UploadedFile::fake()->create('page.svg', 1, 'image/svg+xml'),
            UploadedFile::fake()->create('renamed.png', 1, 'text/html'),
            UploadedFile::fake()->image('big.png')->size(2049),
        ];
        foreach ($files as $file) {
            $this->post(route('profile.photo.update'), ['photo' => $file])->assertSessionHasErrors('photo');
        }
        $this->assertNull($user->refresh()->avatar_path);
    }

    public function test_the_password_has_its_own_page(): void
    {
        $this->actingAs(User::factory()->teacher()->create())->get(route('profile.password.edit'))
            ->assertInertia(fn ($page) => $page->component('profile/password'));
    }

    public function test_the_picture_of_a_teacher_shows_to_students_on_their_subjects(): void
    {
        Storage::fake('local');
        $subject = Subject::factory()->create();
        $this->actingAs($subject->teacher)
            ->post(route('profile.photo.update'), ['photo' => UploadedFile::fake()->image('me.png')]);
        $teacher = $subject->teacher->refresh();

        $this->actingAs(User::factory()->for($subject->batch)->create());

        $this->get(route('student.subjects.show', $subject))
            ->assertInertia(fn ($page) => $page->where('subject.teacher_avatar_url', $teacher->avatar_url));
        $this->get(route('users.photo', $teacher))->assertOk();
    }

    public function test_the_picture_of_a_student_is_not_for_every_user(): void
    {
        Storage::fake('local');
        $subject = Subject::factory()->create();
        $student = User::factory()->for($subject->batch)->create();
        $this->actingAs($student)
            ->post(route('profile.photo.update'), ['photo' => UploadedFile::fake()->image('me.png')]);
        $formerStudent = User::factory()->student()->create(['avatar_path' => $student->refresh()->avatar_path]);
        Submission::factory()->for(Assignment::factory()->for($subject))->for($formerStudent, 'student')->create();

        foreach ([$subject->teacher, User::factory()->admin()->create()] as $viewer) {
            $this->actingAs($viewer)->get(route('users.photo', $student))->assertOk();
        }
        // Moved to another batch, but the teacher still has the submission
        $this->actingAs($subject->teacher)->get(route('users.photo', $formerStudent))->assertOk();

        $classmate = User::factory()->for($subject->batch)->create();
        foreach ([$classmate, User::factory()->teacher()->create()] as $viewer) {
            $this->actingAs($viewer)->get(route('users.photo', $student))->assertForbidden();
        }
    }
}
