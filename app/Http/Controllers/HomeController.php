<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function __invoke(Request $request): RedirectResponse
    {
        // This is a second redirect, so keep the flash message for the dashboard
        $request->session()->reflash();

        return redirect()->route($request->user()->role->value.'.dashboard');
    }
}
