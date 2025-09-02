<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('assigments', function (Blueprint $table) {
            $table->string('assignment_date')
                  ->default(DB::raw('CURRENT_DATE'))
                  ->after('project_id'); // Optional: position the column
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('assigments', function (Blueprint $table) {
            $table->dropColumn('assignment_date');
        });
    }
};
