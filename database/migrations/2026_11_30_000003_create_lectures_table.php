<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lectures', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subject_id')->constrained()->restrictOnDelete();
            $table->smallInteger('lecture_no');
            $table->string('title', 150);
            $table->text('description')->nullable();
            $table->string('file_path');
            $table->timestamps();

            $table->unique(['subject_id', 'lecture_no']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lectures');
    }
};
