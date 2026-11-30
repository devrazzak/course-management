<?php

use App\Enums\Exam;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const TABLES = ['lectures', 'assignments'];

    public function up(): void
    {
        foreach (self::TABLES as $name) {
            // The default is for the rows that already exist; the forms always send a value
            Schema::table($name, function (Blueprint $table) {
                $table->enum('exam', array_column(Exam::cases(), 'value'))->default(Exam::Midterm)->after('subject_id');
            });
        }
    }

    public function down(): void
    {
        foreach (self::TABLES as $name) {
            Schema::table($name, function (Blueprint $table) {
                $table->dropColumn('exam');
            });
        }
    }
};
