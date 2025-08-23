<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            // Électronique
            [
                'name' => 'Laptop Dell XPS 13',
                'sku' => 'LAP-DELL-XPS13',
                'price' => 1299.99,
                'quantity' => 25,
                'category' => 'Electronics',
                'description' => 'High-performance laptop with 13-inch display',
                'active' => true
            ],
            [
                'name' => 'iPhone 15 Pro',
                'sku' => 'PHN-IPHONE-15PRO',
                'price' => 999.99,
                'quantity' => 50,
                'category' => 'Electronics',
                'description' => 'Latest iPhone with advanced camera system',
                'active' => true
            ],
            [
                'name' => 'Samsung Galaxy S24',
                'sku' => 'PHN-SAMSUNG-S24',
                'price' => 899.99,
                'quantity' => 30,
                'category' => 'Electronics',
                'description' => 'Android flagship with AI features',
                'active' => true
            ],
            [
                'name' => 'MacBook Air M2',
                'sku' => 'LAP-MACBOOK-AIR-M2',
                'price' => 1199.99,
                'quantity' => 20,
                'category' => 'Electronics',
                'description' => 'Lightweight laptop with M2 chip',
                'active' => true
            ],
            [
                'name' => 'iPad Pro 12.9"',
                'sku' => 'TAB-IPAD-PRO-12',
                'price' => 1099.99,
                'quantity' => 35,
                'category' => 'Electronics',
                'description' => 'Professional tablet for creative work',
                'active' => true
            ],
            
            // Mobilier
            [
                'name' => 'Office Chair Ergonomic',
                'sku' => 'FUR-CHAIR-ERG01',
                'price' => 299.99,
                'quantity' => 15,
                'category' => 'Furniture',
                'description' => 'Comfortable ergonomic office chair',
                'active' => true
            ],
            [
                'name' => 'Standing Desk Adjustable',
                'sku' => 'FUR-DESK-STAND01',
                'price' => 449.99,
                'quantity' => 12,
                'category' => 'Furniture',
                'description' => 'Electric adjustable standing desk',
                'active' => true
            ],
            [
                'name' => 'Bookshelf 5-Shelf',
                'sku' => 'FUR-SHELF-BOOK01',
                'price' => 89.99,
                'quantity' => 25,
                'category' => 'Furniture',
                'description' => 'Modern 5-shelf bookcase',
                'active' => true
            ],
            [
                'name' => 'Coffee Table Glass',
                'sku' => 'FUR-TABLE-COFFEE01',
                'price' => 199.99,
                'quantity' => 18,
                'category' => 'Furniture',
                'description' => 'Elegant glass coffee table',
                'active' => true
            ],
            
            // Vêtements
            [
                'name' => 'Business Suit Classic',
                'sku' => 'CLO-SUIT-BUS01',
                'price' => 399.99,
                'quantity' => 40,
                'category' => 'Clothing',
                'description' => 'Professional business suit',
                'active' => true
            ],
            [
                'name' => 'Casual Shirt Cotton',
                'sku' => 'CLO-SHIRT-CAS01',
                'price' => 49.99,
                'quantity' => 100,
                'category' => 'Clothing',
                'description' => 'Comfortable cotton casual shirt',
                'active' => true
            ],
            [
                'name' => 'Jeans Slim Fit',
                'sku' => 'CLO-JEANS-SLIM01',
                'price' => 79.99,
                'quantity' => 75,
                'category' => 'Clothing',
                'description' => 'Modern slim fit jeans',
                'active' => true
            ],
            
            // Livres
            [
                'name' => 'Business Strategy Book',
                'sku' => 'BOOK-BUS-STRAT01',
                'price' => 29.99,
                'quantity' => 200,
                'category' => 'Books',
                'description' => 'Comprehensive business strategy guide',
                'active' => true
            ],
            [
                'name' => 'Programming Fundamentals',
                'sku' => 'BOOK-PROG-FUND01',
                'price' => 39.99,
                'quantity' => 150,
                'category' => 'Books',
                'description' => 'Learn programming from scratch',
                'active' => true
            ],
            
            // Accessoires
            [
                'name' => 'Wireless Mouse Logitech',
                'sku' => 'ACC-MOUSE-WIRE01',
                'price' => 29.99,
                'quantity' => 80,
                'category' => 'Accessories',
                'description' => 'Ergonomic wireless mouse',
                'active' => true
            ],
            [
                'name' => 'USB-C Hub 7-Port',
                'sku' => 'ACC-HUB-USB7',
                'price' => 59.99,
                'quantity' => 45,
                'category' => 'Accessories',
                'description' => '7-port USB-C hub with HDMI',
                'active' => true
            ],
            [
                'name' => 'Bluetooth Headphones',
                'sku' => 'ACC-HEAD-BT01',
                'price' => 89.99,
                'quantity' => 60,
                'category' => 'Accessories',
                'description' => 'Noise-cancelling wireless headphones',
                'active' => true
            ]
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(
                ['sku' => $product['sku']],
                $product
            );
        }
    }
}
