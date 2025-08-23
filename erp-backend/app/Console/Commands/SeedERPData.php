<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Database\Seeders\ProductSeeder;
use Database\Seeders\ClientSeeder;
use Database\Seeders\OrderSeeder;
use Database\Seeders\InvoiceSeeder;
use Database\Seeders\PaymentSeeder;

class SeedERPData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'erp:seed {--fresh : Truncate all tables before seeding}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Seed the ERP database with sample data';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🌱 Starting ERP database seeding...');

        if ($this->option('fresh')) {
            $this->warn('⚠️  Fresh option selected - all existing data will be truncated!');
            if (!$this->confirm('Are you sure you want to continue?')) {
                $this->info('Seeding cancelled.');
                return;
            }
            
            $this->call('migrate:fresh');
            $this->info('✅ Database migrated fresh');
        }

        // Seed products
        $this->info('📦 Seeding products...');
        $this->call(ProductSeeder::class);
        $this->info('✅ Products seeded successfully');

        // Seed clients
        $this->info('👥 Seeding clients...');
        $this->call(ClientSeeder::class);
        $this->info('✅ Clients seeded successfully');

        // Seed orders
        $this->info('📋 Seeding orders...');
        $this->call(OrderSeeder::class);
        $this->info('✅ Orders seeded successfully');

        // Seed invoices
        $this->info('🧾 Seeding invoices...');
        $this->call(InvoiceSeeder::class);
        $this->info('✅ Invoices seeded successfully');

        // Seed payments
        $this->info('💳 Seeding payments...');
        $this->call(PaymentSeeder::class);
        $this->info('✅ Payments seeded successfully');

        $this->info('🎉 ERP database seeding completed successfully!');
        
        // Display summary
        $this->newLine();
        $this->info('📊 Summary of seeded data:');
        $this->table(
            ['Entity', 'Count'],
            [
                ['Products', \App\Models\Product::count()],
                ['Clients', \App\Models\Client::count()],
                ['Orders', \App\Models\Order::count()],
                ['Order Items', \App\Models\OrderItem::count()],
                ['Invoices', \App\Models\Invoice::count()],
                ['Payments', \App\Models\Payment::count()],
            ]
        );
    }
}
