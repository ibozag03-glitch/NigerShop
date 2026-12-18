<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('shop_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('customer_orders')->restrictOnDelete();
            $table->foreignId('shop_id')->constrained()->restrictOnDelete();
            $table->enum('status', ['PENDING', 'CONFIRMED', 'PREPARED', 'DELIVERED', 'CANCELLED'])->default('PENDING');
            $table->decimal('total_amount', 12, 2);
            $table->timestamps();
            
            $table->unique(['order_id', 'shop_id']);
        });

        DB::statement('ALTER TABLE shop_orders ADD CONSTRAINT chk_shop_orders_total CHECK (total_amount >= 0)');
    }

    public function down(): void
    {
        Schema::dropIfExists('shop_orders');
    }
};
