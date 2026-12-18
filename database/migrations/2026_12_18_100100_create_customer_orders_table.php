<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customer_orders', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('customer_id');
            $table->string('order_number', 30)->unique();
            $table->decimal('total_amount', 12, 2);
            $table->string('delivery_address');
            $table->text('notes')->nullable();
            $table->timestamps();
            
            $table->foreign('customer_id')->references('id')->on('customers')->restrictOnDelete();
        });

        DB::statement('ALTER TABLE customer_orders ADD CONSTRAINT chk_customer_orders_total CHECK (total_amount >= 0)');
    }

    public function down(): void
    {
        Schema::dropIfExists('customer_orders');
    }
};
