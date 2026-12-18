<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('shop_id')->constrained()->restrictOnDelete();
            $table->foreignId('category_id')->constrained()->restrictOnDelete();
            $table->string('name', 150);
            $table->string('slug', 170)->unique();
            $table->text('description');
            $table->decimal('price', 12, 2);
            $table->integer('stock_quantity')->default(0);
            $table->enum('status', ['DRAFT', 'PENDING_REVIEW', 'PUBLISHED', 'REJECTED', 'ARCHIVED'])->default('PENDING_REVIEW');
            $table->string('rejection_reason')->nullable();
            $table->timestamps();
        });

        DB::statement('ALTER TABLE products ADD CONSTRAINT chk_products_price CHECK (price >= 0)');

        DB::statement('ALTER TABLE products ADD CONSTRAINT chk_products_stock CHECK (stock_quantity >= 0)');
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
