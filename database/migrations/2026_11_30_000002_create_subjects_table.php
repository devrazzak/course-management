<?php

use App\Enums\Term;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('subjects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('batch_id')->constrained()->restrictOnDelete();
            $table->foreignId('teacher_id')->constrained('users')->restrictOnDelete();
            $table->string('code', 20);
            $table->string('title', 100);
            $table->enum('term', array_column(Term::cases(), 'value'));
            $table->smallInteger('year');
            $table->boolean('is_archived')->default(false);
            $table->timestamps();

            $table->unique(['batch_id', 'code', 'term', 'year']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subjects');
    }
};
