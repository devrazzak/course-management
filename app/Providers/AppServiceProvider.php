<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        // Fails on lazy loading outside production, so N+1 queries are caught early
        Model::shouldBeStrict(! $this->app->isProduction());

        JsonResource::withoutWrapping();

        RateLimiter::for('login', fn (Request $request): Limit => Limit::perMinute(10)
            ->by($request->string('login')->lower().'|'.$request->ip())
            ->response(fn () => back()->withErrors(['login' => 'Too many login attempts. Try again in a minute.'])));
    }
}
