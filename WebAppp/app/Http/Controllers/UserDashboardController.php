<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserDashboardController extends Controller
{
 // UserDashboardController.php
public function index()
{
    if (!Auth::check()) {
        abort(404); // force Laravel to show 404
    }

    return view('user.dashboard');
}


}
