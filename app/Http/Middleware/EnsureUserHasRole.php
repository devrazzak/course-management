<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        abort_unless(
            in_array($request->user()->role, array_map(UserRole::from(...), $roles), true),
            Response::HTTP_FORBIDDEN,
        );

        return $next($request);
    }
}
