<?php

namespace Tests\Feature\Admin;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Testing\TestResponse;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class StudentImportTest extends TestCase
{
    use RefreshDatabase;

    private Batch $batch;

    protected function setUp(): void
    {
        parent::setUp();

        $this->batch = Batch::factory()->create();
        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_valid_rows_become_active_students_with_the_default_password(): void
    {
        $this->import("name,university_id,email\nRahim Uddin,2023100501,rahim@course.test\n")
            ->assertRedirect(route('admin.students.import.create'))
            ->assertSessionHas('import_result', ['added' => 1, 'skipped' => []]);

        $student = User::query()->firstWhere('email', 'rahim@course.test');
        $this->assertSame(UserRole::Student, $student->role);
        $this->assertSame(UserStatus::Active, $student->status);
        $this->assertSame($this->batch->id, $student->batch_id);
        $this->assertTrue($student->must_change_password);
        $this->assertTrue(Hash::check('2023100501', $student->password));
    }

    public function test_bad_rows_are_skipped_with_a_reason_and_good_rows_are_kept(): void
    {
        User::factory()->create(['email' => 'taken@course.test', 'university_id' => '2023100001']);

        $this->import(implode("\r\n", [
            'name,university_id,email',
            'Good One,2023100501,good1@course.test',
            ',2023100502,no-name@course.test',
            'Bad Email,2023100503,not-an-email',
            'Taken Email,2023100504,taken@course.test',
            'Taken ID,2023100001,new@course.test',
            'Short Row',
            '',
            'Same ID In File,2023100501,again@course.test',
            'Good Two,2023100506,good2@course.test',
        ]));

        $result = session('import_result');
        $this->assertSame(2, $result['added']);
        $this->assertSame([3, 4, 5, 6, 7, 9], array_column($result['skipped'], 'line'));
        $this->assertSame(['The name field is required.'], $result['skipped'][0]['reasons']);
        $this->assertSame(['The email field must be a valid email address.'], $result['skipped'][1]['reasons']);
        $this->assertSame(['The email has already been taken.'], $result['skipped'][2]['reasons']);
        $this->assertSame(['The university ID has already been taken.'], $result['skipped'][3]['reasons']);
        $this->assertSame(['The university ID field is required.'], $result['skipped'][4]['reasons']);
        $this->assertSame(2, $this->batch->students()->count());
    }

    public function test_several_students_can_be_imported_without_an_email_column(): void
    {
        $this->import("name,university_id\nRahim Uddin,2023100501\nKarim Uddin,2023100502\n");

        $this->assertSame(['added' => 2, 'skipped' => []], session('import_result'));
        $this->assertSame([null, null], $this->batch->students()->pluck('email')->all());
    }

    public function test_the_email_is_optional_in_every_row(): void
    {
        $this->import(implode("\n", [
            'name,university_id,email',
            'Rahim Uddin,2023100501,',
            'Karim Uddin,2023100502',
            'Salma Akter,2023100503,salma@course.test',
        ]));

        $this->assertSame(['added' => 3, 'skipped' => []], session('import_result'));
        $this->assertSame(
            [null, null, 'salma@course.test'],
            $this->batch->students()->orderBy('university_id')->pluck('email')->all(),
        );
    }

    public function test_a_file_saved_by_excel_is_accepted(): void
    {
        $this->import("\xEF\xBB\xBFName,University_ID,Email\r\n\"Uddin, Rahim\",2023100501,rahim@course.test");

        $this->assertDatabaseHas('users', ['name' => 'Uddin, Rahim', 'university_id' => '2023100501']);
    }

    #[DataProvider('badFiles')]
    public function test_a_file_that_cannot_be_read_is_rejected(string $csv): void
    {
        $this->import($csv)->assertSessionHasErrors('file');

        $this->assertSame(0, $this->batch->students()->count());
    }

    /** @return array<string, array{string}> */
    public static function badFiles(): array
    {
        return [
            'wrong header' => ["id,name,email\n1,A,a@course.test"],
            'missing ID column' => ["name,email\nA,a@course.test"],
            'no header' => ['Rahim,2023100501,rahim@course.test'],
            'not UTF-8' => ["name,university_id,email\nJos\xE9,2023100501,jose@course.test"],
        ];
    }

    public function test_the_upload_is_validated(): void
    {
        $this->post(route('admin.students.import.store'), [
            'batch_id' => 999,
            'file' => UploadedFile::fake()->create('students.xlsx', 10),
        ])->assertSessionHasErrors(['batch_id', 'file']);

        $this->post(route('admin.students.import.store'), [
            'batch_id' => $this->batch->id,
            'file' => UploadedFile::fake()->create('students.csv', 2049),
        ])->assertSessionHasErrors('file');
    }

    public function test_the_result_is_shown_on_the_import_page(): void
    {
        $this->followRedirects($this->import("name,university_id,email\n,,"))
            ->assertInertia(fn ($page) => $page
                ->component('admin/students/import')
                ->where('result.added', 0)
                ->has('result.skipped', 0));
    }

    public function test_other_roles_cannot_import(): void
    {
        $this->actingAs(User::factory()->teacher()->create());

        $this->get(route('admin.students.import.create'))->assertForbidden();
        $this->import("name,university_id,email\n")->assertForbidden();
    }

    private function import(string $csv): TestResponse
    {
        return $this->post(route('admin.students.import.store'), [
            'batch_id' => $this->batch->id,
            'file' => UploadedFile::fake()->createWithContent('students.csv', $csv),
        ]);
    }
}
