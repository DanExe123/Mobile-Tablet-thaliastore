<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ReportedItem;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class ReportController extends Controller
{
    public function store(Request $request)
    {
        try {
            // Convert checkbox to boolean before validation
            $request->merge([
                'anonymous' => $request->has('anonymous')
            ]);

            $data = [
                'item_name'    => $request->input('itemName'),
                'category'     => $request->input('category'),
                'description'  => $request->input('description'),
                'location'     => $request->input('location'),
                'date_lost'    => $request->input('dateLost'),
                'contact_info' => $request->input('contactInfo'),
                'anonymous'    => $request->has('anonymous'),
            ];
            
            // Handle photo
            if ($request->hasFile('photo')) {
                $data['photo'] = $request->file('photo')->store('reported_items', 'public');
            }
            
            $data['user_id'] = Auth::id();
            
            ReportedItem::create($data);
            

            // Log success
            // Log::info('Reported item stored successfully:', $reportedItem->toArray());

            return redirect()->back()->with('success', 'Item reported successfully!');

        } catch (\Exception $e) {
            // Log any errors
            Log::error('Failed to store reported item: ', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'request' => $request->all()
            ]);

            return redirect()->back()->with('error', 'Failed to report item. Please try again.');
        }
    }
}
