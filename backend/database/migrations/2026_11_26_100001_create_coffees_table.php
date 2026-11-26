<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('coffees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('categories')->cascadeOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('origin');
            $table->enum('roast_level', ['Light', 'Medium', 'Dark']);
            $table->enum('acidity_level', ['Rendah', 'Sedang', 'Tinggi']);
            $table->string('flavor_notes');
            $table->string('brewing_method');
            $table->text('summary');
            $table->longText('knowledge_text');
            $table->string('img')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coffees');
    }
};
