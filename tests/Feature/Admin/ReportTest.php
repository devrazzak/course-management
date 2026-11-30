<?php

namespace Tests\Feature\Admin;

use App\Enums\Term;
use App\Models\Assignment;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ReportTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_the_report_counts_the_activity_of_every_subject(): void
    {
        $subject = Subject::factory()->create(['code' => 'A-1']);
        Subject::factory()->archived()->create(['code' => 'B-1']);
        Subject::factory()->create(['term' => Term::Spring, 'year' => 2020]);
        Lecture::factory()->for($subject)->count(2)->create();
        $assignment = Assignment::factory()->for($subject)->create();
        Submission::factory()->for($assignment)->create();
        Submission::factory()->for($assignment)->graded()->create();

        $this->get(route('admin.reports.index'))->assertInertia(fn ($page) => $page
            ->component('admin/reports/index')
            ->where('semester', 'fall-2026')
            ->has('subjects', 2)
            ->where('subjects.0.lectures_count', 2)
            ->where('subjects.0.assignments_count', 1)
            ->where('subjects.0.submissions_count', 2)
            ->where('subjects.0.graded_count', 1)
            ->where('subjects.1.submissions_count', 0));
    }

    public function test_the_report_is_exported_as_csv(): void
    {
        $subject = Subject::factory()->create(['code' => 'A-1', 'title' => '=HYPERLINK("x")']);

        $response = $this->get(route('admin.reports.export', ['semester' => 'fall-2026']))
            ->assertDownload('subject-report-fall-2026.csv');

        $csv = $response->streamedContent();
        $this->assertStringContainsString('Code,Title,Batch,Teacher,Semester', $csv);
        $this->assertStringContainsString("A-1,\"'=HYPERLINK(\"\"x\"\")\",{$subject->batch->name}", $csv);
    }

    public function test_other_roles_cannot_see_reports(): void
    {
        foreach (['teacher', 'student'] as $role) {
            $this->actingAs(User::factory()->{$role}()->create());

            $this->get(route('admin.reports.index'))->assertForbidden();
            $this->get(route('admin.reports.export'))->assertForbidden();
        }
    }
}
