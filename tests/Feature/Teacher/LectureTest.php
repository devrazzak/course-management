<?php

namespace Tests\Feature\Teacher;

use App\Enums\Exam;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class LectureTest extends TestCase
{
    use RefreshDatabase;

    private User $teacher;

    private Subject $subject;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        $this->teacher = User::factory()->teacher()->create();
        $this->subject = Subject::factory()->for($this->teacher, 'teacher')->create(['code' => 'CSE-4205']);
        $this->actingAs($this->teacher);
    }

    public function test_the_subject_page_lists_the_newest_lecture_first(): void
    {
        Lecture::factory()->for($this->subject)->create(['lecture_no' => 1]);
        Lecture::factory()->for($this->subject)->create(['lecture_no' => 2]);

        $this->get(route('teacher.subjects.show', $this->subject))->assertInertia(fn ($page) => $page
            ->has('lectures', 2)
            ->where('lectures.0.lecture_no', 2)
            ->where('lectures.0.exam', 'midterm')
            ->where('exams.0.value', 'final')
            ->where('exams.1.value', 'midterm')
            ->where('exams.1.label', 'Mid Term')
            ->missing('lectures.0.file_path'));
    }

    public function test_the_next_lecture_number_is_suggested(): void
    {
        Lecture::factory()->for($this->subject)->create(['lecture_no' => 4]);

        $this->get(route('teacher.subjects.show', $this->subject))
            ->assertInertia(fn ($page) => $page->where('nextLectureNumber', 5)->has('limits.lecture'));
    }

    public function test_the_old_form_pages_redirect_to_the_subject(): void
    {
        $lecture = Lecture::factory()->for($this->subject)->create();

        $this->get(route('teacher.lectures.edit', $lecture))
            ->assertRedirect(route('teacher.subjects.show', $this->subject));
        $this->get(route('teacher.subjects.lectures.create', $this->subject))
            ->assertRedirect(route('teacher.subjects.show', $this->subject));
    }

    public function test_a_lecture_is_stored_on_the_private_disk(): void
    {
        $this->post(route('teacher.subjects.lectures.store', $this->subject), $this->payload())
            ->assertRedirect(route('teacher.subjects.show', $this->subject));

        $lecture = $this->subject->lectures()->sole();
        $this->assertSame('Introduction', $lecture->title);
        $this->assertSame(Exam::Midterm, $lecture->exam);
        $this->assertMatchesRegularExpression("#^lectures/{$this->subject->id}/[\w-]+\.pptx$#", $lecture->file_path);
        Storage::disk('local')->assertExists($lecture->file_path);
    }

    public function test_the_lecture_number_is_unique_in_the_subject(): void
    {
        Lecture::factory()->for($this->subject)->create(['lecture_no' => 1]);

        $this->post(route('teacher.subjects.lectures.store', $this->subject), $this->payload())
            ->assertSessionHasErrors('lecture_no');
        $this->assertSame([], Storage::disk('local')->allFiles());
    }

    #[DataProvider('badFiles')]
    public function test_the_file_type_and_size_are_checked(string $name, int $kilobytes): void
    {
        $this->post(route('teacher.subjects.lectures.store', $this->subject), [
            ...$this->payload(),
            'file' => UploadedFile::fake()->create($name, $kilobytes),
        ])->assertSessionHasErrors('file');
    }

    /** @return array<string, array{string, int}> */
    public static function badFiles(): array
    {
        return ['type' => ['lecture.exe', 10], 'size' => ['lecture.pdf', 20 * 1024 + 1]];
    }

    public function test_the_exam_is_midterm_or_final(): void
    {
        $url = route('teacher.subjects.lectures.store', $this->subject);

        $this->post($url, [...$this->payload(), 'exam' => ''])->assertSessionHasErrors('exam');
        $this->post($url, [...$this->payload(), 'exam' => 'quiz'])->assertSessionHasErrors('exam');
    }

    public function test_the_description_has_at_most_2000_characters(): void
    {
        $url = route('teacher.subjects.lectures.store', $this->subject);

        $this->post($url, [...$this->payload(), 'description' => str_repeat('a', 2001)])
            ->assertSessionHasErrors('description');
        $this->post($url, [...$this->payload(), 'description' => str_repeat('a', 2000)])
            ->assertSessionHasNoErrors();
    }

    public function test_editing_without_a_file_keeps_the_old_file(): void
    {
        $lecture = $this->uploadedLecture();

        $this->put(route('teacher.lectures.update', $lecture), ['exam' => 'final', 'lecture_no' => 1, 'title' => 'New title'])
            ->assertSessionHasNoErrors();

        Storage::disk('local')->assertExists($lecture->file_path);
        $this->assertSame('New title', $lecture->refresh()->title);
        $this->assertSame(Exam::Final, $lecture->exam);
    }

    public function test_editing_with_a_file_replaces_and_deletes_the_old_file(): void
    {
        $lecture = $this->uploadedLecture();

        $this->put(route('teacher.lectures.update', $lecture), $this->payload())->assertSessionHasNoErrors();

        Storage::disk('local')->assertMissing($lecture->file_path);
        Storage::disk('local')->assertExists($lecture->refresh()->file_path);
    }

    public function test_deleting_a_lecture_deletes_its_file(): void
    {
        $lecture = $this->uploadedLecture();

        $this->delete(route('teacher.lectures.destroy', $lecture))
            ->assertRedirect(route('teacher.subjects.show', $this->subject));

        $this->assertModelMissing($lecture);
        Storage::disk('local')->assertMissing($lecture->file_path);
    }

    public function test_the_teacher_downloads_the_file_with_a_readable_name(): void
    {
        $lecture = $this->uploadedLecture();

        $this->get(route('teacher.lectures.download', $lecture))
            ->assertDownload('cse-4205-lecture-1-introduction.pdf');
    }

    public function test_a_pdf_lecture_opens_in_the_browser(): void
    {
        $lecture = $this->uploadedLecture();

        $this->assertShownAsPdf($this->get(route('teacher.lectures.view', $lecture)), 'cse-4205-lecture-1-introduction.pdf');
        $this->get(route('teacher.subjects.show', $this->subject))
            ->assertInertia(fn ($page) => $page->where('lectures.0.is_pdf', true));
    }

    public function test_a_lecture_that_is_not_a_pdf_cannot_be_viewed(): void
    {
        $path = UploadedFile::fake()->create('slides.pptx', 10)->store("lectures/{$this->subject->id}", 'local');
        $lecture = Lecture::factory()->for($this->subject)->create(['file_path' => $path]);

        $this->get(route('teacher.lectures.view', $lecture))->assertNotFound();
        $this->get(route('teacher.subjects.show', $this->subject))
            ->assertInertia(fn ($page) => $page->where('lectures.0.is_pdf', false));
    }

    public function test_the_lecture_of_another_teacher_is_forbidden(): void
    {
        $lecture = Lecture::factory()->create();

        $this->get(route('teacher.subjects.lectures.create', $lecture->subject))->assertForbidden();
        $this->post(route('teacher.subjects.lectures.store', $lecture->subject), $this->payload())->assertForbidden();
        $this->get(route('teacher.lectures.edit', $lecture))->assertForbidden();
        $this->put(route('teacher.lectures.update', $lecture), $this->payload())->assertForbidden();
        $this->delete(route('teacher.lectures.destroy', $lecture))->assertForbidden();
        $this->get(route('teacher.lectures.download', $lecture))->assertForbidden();
        $this->get(route('teacher.lectures.view', $lecture))->assertForbidden();
    }

    private function uploadedLecture(): Lecture
    {
        $path = UploadedFile::fake()->create('old.pdf', 10)->store("lectures/{$this->subject->id}", 'local');

        return Lecture::factory()->for($this->subject)->create([
            'lecture_no' => 1,
            'title' => 'Introduction',
            'file_path' => $path,
        ]);
    }

    /** @return array<string, mixed> */
    private function payload(): array
    {
        return [
            'exam' => 'midterm',
            'lecture_no' => 1,
            'title' => 'Introduction',
            'file' => UploadedFile::fake()->create('Slides.PPTX', 100),
        ];
    }
}
