<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Coffee extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'origin',
        'roast_level',
        'acidity_level',
        'flavor_notes',
        'brewing_method',
        'summary',
        'knowledge_text',
        'img',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
