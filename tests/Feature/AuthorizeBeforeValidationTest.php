<?php

namespace Tests\Feature;

use App\Models\Assignment;
use App\Models\Lecture;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthorizeBeforeValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_invalid_input_for_the_record_of_another_teacher_is_forbidden(): void
    {
        $lecture = Lecture::factory()->create();
        $assignment = Assignment::factory()->create();
        $submission = Submission::factory()->create();
        $this->actingAs(User::factory()->teacher()->create());

        $this->put(route('teacher.subjects.update', $lecture->subject_id))->assertForbidden();
        $this->post(route('teacher.subjects.lectures.store', $lecture->subject_id))->assertForbidden();
        $this->put(route('teacher.lectures.update', $lecture))->assertForbidden();
        $this->post(route('teacher.subjects.assignments.store', $lecture->subject_id))->assertForbidden();
        $this->put(route('teacher.assignments.update', $assignment))->assertForbidden();
        $this->patch(route('teacher.assignments.deadline.update', $assignment))->assertForbidden();
        $this->patch(route('teacher.submissions.grade', $submission))->assertForbidden();
    }

    public function test_invalid_input_for_the_assignment_of_another_batch_is_forbidden(): void
    {
        $this->actingAs(User::factory()->student()->create())
            ->post(route('student.assignments.submission.store', Assignment::factory()->create()))
            ->assertForbidden();
    }

    public function test_invalid_input_for_the_batch_of_a_teacher_is_forbidden(): void
    {
        $this->actingAs(User::factory()->admin()->create())
            ->patch(route('admin.users.batch.update', User::factory()->teacher()->create()))
            ->assertForbidden();
    }
}
