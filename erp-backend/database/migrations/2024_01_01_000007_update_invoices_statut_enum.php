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
        Schema::table('invoices', function (Blueprint $table) {
            // Drop the existing enum and recreate with new values
            $table->enum('statut', ['brouillon', 'unpaid', 'envoyee', 'payee', 'partiellement_payee', 'annulee'])->default('unpaid')->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('invoices', function (Blueprint $table) {
            $table->enum('statut', ['brouillon', 'envoyee', 'payee', 'partiellement_payee', 'annulee'])->default('brouillon')->change();
        });
    }
};
