<?php

namespace Tests\Feature\Admin;

use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserListTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_it_lists_users_with_their_batch(): void
    {
        $student = User::factory()->student()->create();

        $this->get(route('admin.users.index'))->assertInertia(fn ($page) => $page
            ->component('admin/users/index')
            ->has('users.data', 3)
            ->where('users.data.2.id', $student->id)
            ->where('users.data.2.batch_name', $student->batch->name)
            ->missing('users.data.2.password'));
    }

    public function test_the_user_list_keeps_students_in_university_id_order(): void
    {
        $second = User::factory()->student()->create(['university_id' => '202400000002']);
        $first = User::factory()->student()->create(['university_id' => '202400000001']);
        $third = User::factory()->student()->create(['university_id' => '202400000003']);

        $this->get(route('admin.users.index', ['role' => 'student']))
            ->assertInertia(fn ($page) => $page
                ->where('users.data.0.id', $first->id)
                ->where('users.data.1.id', $second->id)
                ->where('users.data.2.id', $third->id));

        // Without a filter the staff, here the admin and the batch creators, come first
        $this->get(route('admin.users.index'))
            ->assertInertia(fn ($page) => $page->where('users.data', fn ($users) => $users->pluck('id')->slice(-3)->values()->all()
                === [$first->id, $second->id, $third->id]));
    }

    public function test_it_searches_by_name_email_and_university_id(): void
    {
        $student = User::factory()->create([
            'name' => 'Unusual Name',
            'email' => 'rare@course.test',
            'university_id' => 'ZZ-999',
        ]);
        User::factory()->count(2)->create();

        foreach (['unusual', 'rare@', 'ZZ-9'] as $search) {
            $this->get(route('admin.users.index', ['search' => $search]))->assertInertia(fn ($page) => $page
                ->has('users.data', 1)
                ->where('users.data.0.id', $student->id));
        }
    }

    public function test_it_filters_by_role_and_status(): void
    {
        User::factory()->teacher()->create();
        $pending = User::factory()->teacher()->status(UserStatus::Pending)->create();

        $this->get(route('admin.users.index', ['role' => 'teacher', 'status' => 'pending']))
            ->assertInertia(fn ($page) => $page
                ->has('users.data', 1)
                ->where('users.data.0.id', $pending->id));
    }

    public function test_the_list_is_paginated(): void
    {
        config(['course.pagination.per_page' => 2]);
        User::factory()->count(3)->create();

        $this->get(route('admin.users.index', ['role' => 'student']))->assertInertia(fn ($page) => $page
            ->has('users.data', 2)
            ->where('users.meta.total', 3)
            ->where('users.links.next', fn (string $url) => str_contains($url, 'role=student')));
    }

    public function test_the_allowed_actions_follow_the_policy(): void
    {
        User::factory()->teacher()->status(UserStatus::Pending)->create();

        $this->get(route('admin.users.index'))->assertInertia(fn ($page) => $page
            ->where('users.data.0.can.review', true)
            ->where('users.data.0.can.disable', false)
            ->where('users.data.1.can.reset_password', false));
    }
}
