<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class LoginController extends Controller
{
    // Show login page
    public function showLoginForm()
    {
        return view('user.login'); // your Blade file
    }

    // Handle login
    public function login(Request $request)
    {
        $request->validate([
            'identifier' => 'required|string', // can be email or student_id
            'password' => 'required|string',
        ]);

        $credentials = $request->only('password'); // password always included
        $identifier = $request->input('identifier');

        // Determine if input is email or student_id
        if (filter_var($identifier, FILTER_VALIDATE_EMAIL)) {
            $credentials['email'] = $identifier;
        } else {
            $credentials['student_id'] = $identifier;
        }

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
             // Redirect to userDashboard on successful login
        return redirect()->route('userDashboard')->with('success', 'Login successful!');
        }

        throw ValidationException::withMessages([
            'identifier' => ['The provided credentials do not match our records.'],
        ]);
    }

    // Optional: logout
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/login');
    }
}
