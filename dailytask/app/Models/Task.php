<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'due_date',
        'status',
        'items',
    ];

    protected $casts = [
        'due_date' => 'date',
        'status' => 'boolean',
        'items' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}