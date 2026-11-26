<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Coffee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Return aggregate statistics for admin dashboard.
     */
    public function stats()
    {
        $totalCoffees = Coffee::count();
        $totalCategories = Category::count();

        $roastCounts = Coffee::select('roast_level', DB::raw('count(*) as count'))
            ->groupBy('roast_level')
            ->pluck('count', 'roast_level');

        $acidityCounts = Coffee::select('acidity_level', DB::raw('count(*) as count'))
            ->groupBy('acidity_level')
            ->pluck('count', 'acidity_level');

        $categoryCounts = Category::withCount('coffees')
            ->get()
            ->map(function ($cat) {
                return [
                    'id' => $cat->id,
                    'name' => $cat->name,
                    'count' => $cat->coffees_count,
                ];
            });

        $recentCoffees = Coffee::with('category')
            ->latest()
            ->take(5)
            ->get(['id', 'name', 'slug', 'category_id', 'roast_level', 'origin', 'created_at']);

        return response()->json([
            'total_coffees' => $totalCoffees,
            'total_categories' => $totalCategories,
            'roast_distribution' => [
                'Light' => (int) ($roastCounts['Light'] ?? 0),
                'Medium' => (int) ($roastCounts['Medium'] ?? 0),
                'Dark' => (int) ($roastCounts['Dark'] ?? 0),
            ],
            'acidity_distribution' => [
                'Rendah' => (int) ($acidityCounts['Rendah'] ?? 0),
                'Sedang' => (int) ($acidityCounts['Sedang'] ?? 0),
                'Tinggi' => (int) ($acidityCounts['Tinggi'] ?? 0),
            ],
            'category_distribution' => $categoryCounts,
            'recent_coffees' => $recentCoffees,
        ]);
    }
}
