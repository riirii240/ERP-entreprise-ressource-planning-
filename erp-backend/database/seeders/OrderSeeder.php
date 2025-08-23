<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Client;
use App\Models\Product;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        $clients = Client::all();
        $products = Product::all();
        
        if ($clients->isEmpty() || $products->isEmpty()) {
            return;
        }

        $orders = [
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(30),
                'statut' => 'livree',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Electronics')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Accessories')->random()->id, 'quantite' => 2, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(25),
                'statut' => 'livree',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Furniture')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Books')->random()->id, 'quantite' => 3, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(20),
                'statut' => 'expediee',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Electronics')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Clothing')->random()->id, 'quantite' => 2, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(15),
                'statut' => 'expediee',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Electronics')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Accessories')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(10),
                'statut' => 'en_preparation',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Furniture')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Books')->random()->id, 'quantite' => 2, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(7),
                'statut' => 'en_preparation',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Clothing')->random()->id, 'quantite' => 3, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Accessories')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(5),
                'statut' => 'en_attente',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Electronics')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(3),
                'statut' => 'en_attente',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Furniture')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Electronics')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now()->subDays(1),
                'statut' => 'en_attente',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Books')->random()->id, 'quantite' => 5, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Clothing')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0]
                ]
            ],
            [
                'client_id' => $clients->random()->id,
                'date_commande' => now(),
                'statut' => 'en_attente',
                'total_ht' => 0,
                'total_ttc' => 0,
                'items' => [
                    ['product_id' => $products->where('category', 'Electronics')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Accessories')->random()->id, 'quantite' => 2, 'prix_unitaire' => 0],
                    ['product_id' => $products->where('category', 'Books')->random()->id, 'quantite' => 1, 'prix_unitaire' => 0]
                ]
            ]
        ];

        foreach ($orders as $orderData) {
            $items = $orderData['items'];
            unset($orderData['items']);
            
            // Calculer les totaux
            $total_ht = 0;
            $total_ttc = 0;
            
            foreach ($items as &$item) {
                $product = Product::find($item['product_id']);
                $item['prix_unitaire'] = $product->price;
                $item['total'] = $product->price * $item['quantite'];
                $total_ht += $item['total'];
            }
            
            $total_ttc = $total_ht * 1.20; // TVA 20%
            
            $orderData['total_ht'] = $total_ht;
            $orderData['total_ttc'] = $total_ttc;
            
            $order = Order::create($orderData);
            
            // Créer les éléments de commande
            foreach ($items as $item) {
                $item['order_id'] = $order->id;
                OrderItem::create($item);
            }
        }
    }
}
