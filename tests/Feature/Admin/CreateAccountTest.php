<?php

namespace Tests\Feature\Admin;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class CreateAccountTest extends TestCase
{
    use RefreshDatabase;

    private const ACCOUNT = [
        'name' => 'New User',
        'email' => 'new@course.test',
        'university_id' => '2023100999',
    ];

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_the_admin_adds_an_active_teacher_with_the_default_password(): void
    {
        $this->post(route('admin.teachers.store'), [...self::ACCOUNT, 'designation' => 'Professor'])
            ->assertRedirect(route('admin.users.index'));

        $this->assertHasDefaultAccount(UserRole::Teacher);
    }

    public function test_the_admin_adds_a_student_to_a_batch(): void
    {
        $batch = Batch::factory()->create();

        $this->post(route('admin.students.store'), [...self::ACCOUNT, 'batch_id' => (string) $batch->id])
            ->assertRedirect(route('admin.users.index'));

        $student = $this->assertHasDefaultAccount(UserRole::Student);
        $this->assertSame($batch->id, $student->batch_id);
    }

    public function test_required_and_unique_fields_are_validated(): void
    {
        User::factory()->create(['email' => 'new@course.test', 'university_id' => '2023100999']);

        $this->post(route('admin.teachers.store'), self::ACCOUNT)
            ->assertSessionHasErrors(['email', 'university_id', 'designation']);
        $this->post(route('admin.students.store'), [...self::ACCOUNT, 'batch_id' => 999])
            ->assertSessionHasErrors(['email', 'university_id', 'batch_id']);
    }

    public function test_a_university_id_has_only_letters_digits_and_hyphens(): void
    {
        $data = [...self::ACCOUNT, 'designation' => 'Professor'];

        foreach (['a@b.test', 'T_100', 'T 100', 'T.100'] as $universityId) {
            $this->post(route('admin.teachers.store'), [...$data, 'university_id' => $universityId])
                ->assertSessionHasErrors('university_id');
        }

        $this->post(route('admin.teachers.store'), [...$data, 'university_id' => 'CSE-T-100'])
            ->assertSessionHasNoErrors();
    }

    private function assertHasDefaultAccount(UserRole $role): User
    {
        $user = User::query()->firstWhere('email', 'new@course.test');

        $this->assertSame($role, $user->role);
        $this->assertSame(UserStatus::Active, $user->status);
        $this->assertTrue($user->must_change_password);
        $this->assertTrue(Hash::check('2023100999', $user->password));

        return $user;
    }
}
