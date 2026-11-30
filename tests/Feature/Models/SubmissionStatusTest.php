<?php

namespace Tests\Feature\Models;

use App\Enums\SubmissionStatus;
use App\Models\Assignment;
use App\Models\Submission;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SubmissionStatusTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_submission_after_the_deadline_is_late(): void
    {
        $assignment = Assignment::factory()->overdue()->create();
        $submission = Submission::factory()->for($assignment)->create()->load('assignment');

        $this->assertTrue($submission->is_late);
        $this->assertSame(SubmissionStatus::Late, $submission->status);
    }

    public function test_extending_the_deadline_fixes_old_late_submissions(): void
    {
        $assignment = Assignment::factory()->overdue()->create();
        $submission = Submission::factory()->for($assignment)->create();

        $assignment->update(['due_at' => now()->addDay()]);

        $this->assertSame(SubmissionStatus::Submitted, $submission->load('assignment')->status);
    }

    public function test_a_graded_submission_has_the_graded_status_even_when_late(): void
    {
        $assignment = Assignment::factory()->overdue()->create();
        $submission = Submission::factory()->for($assignment)->graded()->create()->load('assignment');

        $this->assertSame(SubmissionStatus::Graded, $submission->status);
    }

    public function test_an_assignment_is_closed_only_after_the_deadline_without_late_submissions(): void
    {
        $this->assertFalse(Assignment::factory()->create()->is_closed);
        $this->assertTrue(Assignment::factory()->overdue()->create()->is_closed);
        $this->assertFalse(Assignment::factory()->overdue()->allowLate()->create()->is_closed);
    }
}
