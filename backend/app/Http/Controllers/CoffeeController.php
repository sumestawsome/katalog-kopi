<?php

namespace App\Http\Controllers;

use App\Http\Resources\CoffeeResource;
use App\Models\Coffee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class CoffeeController extends Controller
{
    /**
     * Display a listing of coffees with filtering and pagination.
     */
    public function index(Request $request)
    {
        $query = Coffee::with('category');

        if ($request->filled('keyword')) {
            $keyword = trim($request->keyword);
            $query->where(function ($q) use ($keyword) {
                $q->where('name', 'like', "%{$keyword}%")
                  ->orWhere('origin', 'like', "%{$keyword}%")
                  ->orWhere('flavor_notes', 'like', "%{$keyword}%")
                  ->orWhere('summary', 'like', "%{$keyword}%");
            });
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->filled('roast_level')) {
            $query->where('roast_level', $request->roast_level);
        }

        if ($request->filled('acidity_level')) {
            $query->where('acidity_level', $request->acidity_level);
        }

        $perPage = $request->integer('per_page', 12);
        
        // If all=true, return all without pagination
        if ($request->boolean('all')) {
            $coffees = $query->orderBy('name')->get();
            return CoffeeResource::collection($coffees);
        }

        $coffees = $query->orderBy('name')->paginate($perPage);

        return CoffeeResource::collection($coffees);
    }

    /**
     * Display a single coffee by slug or ID.
     */
    public function show($slug)
    {
        $coffee = Coffee::with('category')
            ->where('slug', $slug)
            ->orWhere('id', $slug)
            ->firstOrFail();

        return new CoffeeResource($coffee);
    }

    /**
     * Store a newly created coffee in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:coffees,slug',
            'origin' => 'required|string|max:255',
            'roast_level' => 'required|in:Light,Medium,Dark',
            'acidity_level' => 'required|in:Rendah,Sedang,Tinggi',
            'flavor_notes' => 'required|string|max:255',
            'brewing_method' => 'required|string|max:255',
            'summary' => 'required|string',
            'knowledge_text' => 'required|string',
            'img' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['name']);
            // Ensure unique slug
            $originalSlug = $validated['slug'];
            $count = 1;
            while (Coffee::where('slug', $validated['slug'])->exists()) {
                $validated['slug'] = "{$originalSlug}-" . (++$count);
            }
        }

        if ($request->hasFile('img')) {
            $path = $request->file('img')->store('coffees', 'public');
            $validated['img'] = $path;
        }

        $coffee = Coffee::create($validated);
        $coffee->load('category');

        return (new CoffeeResource($coffee))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Update the specified coffee in storage.
     */
    public function update(Request $request, Coffee $coffee)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:coffees,slug,' . $coffee->id,
            'origin' => 'required|string|max:255',
            'roast_level' => 'required|in:Light,Medium,Dark',
            'acidity_level' => 'required|in:Rendah,Sedang,Tinggi',
            'flavor_notes' => 'required|string|max:255',
            'brewing_method' => 'required|string|max:255',
            'summary' => 'required|string',
            'knowledge_text' => 'required|string',
            'img' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }

        if ($request->hasFile('img')) {
            if ($coffee->img && Storage::disk('public')->exists($coffee->img)) {
                Storage::disk('public')->delete($coffee->img);
            }
            $path = $request->file('img')->store('coffees', 'public');
            $validated['img'] = $path;
        }

        $coffee->update($validated);
        $coffee->load('category');

        return new CoffeeResource($coffee);
    }

    /**
     * Remove the specified coffee from storage.
     */
    public function destroy(Coffee $coffee)
    {
        if ($coffee->img && Storage::disk('public')->exists($coffee->img)) {
            Storage::disk('public')->delete($coffee->img);
        }

        $coffee->delete();

        return response()->json([
            'message' => 'Kopi berhasil dihapus.',
        ]);
    }
}
