<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ReportedItem extends Model
{
    use HasFactory;

    // Allow mass assignment for these fields
    protected $fillable = [
        'user_id',
        'item_name',
        'category',
        'description',
        'location',
        'date_lost',
        'photo',
        'contact_info',
        'anonymous',
    ];

    // Optional: Cast 'anonymous' to boolean
    protected $casts = [
        'anonymous' => 'boolean',
        'date_lost' => 'date',
    ];

    // Optional: Define relationship to User
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
