<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserHomeController extends Controller
{
    public function index()
    {
        return view('user.home'); // points to resources/views/user/home.blade.php
    }
}
