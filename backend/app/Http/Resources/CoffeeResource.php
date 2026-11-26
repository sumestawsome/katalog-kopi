<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CoffeeResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'category_id' => $this->category_id,
            'category' => new CategoryResource($this->whenLoaded('category')),
            'name' => $this->name,
            'slug' => $this->slug,
            'origin' => $this->origin,
            'roast_level' => $this->roast_level,
            'acidity_level' => $this->acidity_level,
            'flavor_notes' => $this->flavor_notes,
            'brewing_method' => $this->brewing_method,
            'summary' => $this->summary,
            'knowledge_text' => $this->knowledge_text,
            'img' => $this->img,
            'img_url' => $this->img ? url('storage/' . $this->img) : null,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
