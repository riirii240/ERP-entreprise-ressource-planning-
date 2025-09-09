<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Product;
use App\Models\Notification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;

class NotificationTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    protected $user;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Créer un utilisateur de test
        $this->user = User::factory()->create();
    }

    /** @test */
    public function it_can_create_notification_for_low_stock_product()
    {
        // Créer un produit avec stock faible
        $product = Product::create([
            'name' => 'Test Product',
            'sku' => 'TEST001',
            'price' => 10.00,
            'quantity' => 3, // Stock faible
            'category' => 'Test',
            'active' => true
        ]);

        // Vérifier qu'une notification a été créée
        $this->assertDatabaseHas('notifications', [
            'type' => 'warning',
            'title' => 'Stock faible',
            'category' => 'products',
            'priority' => 'high'
        ]);

        // Vérifier que la notification contient les bonnes métadonnées
        $notification = Notification::where('category', 'products')->first();
        $this->assertEquals($product->id, $notification->metadata['product_id']);
        $this->assertEquals($product->name, $notification->metadata['product_name']);
    }

    /** @test */
    public function it_can_create_notification_for_out_of_stock_product()
    {
        // Créer un produit avec stock normal
        $product = Product::create([
            'name' => 'Test Product',
            'sku' => 'TEST002',
            'price' => 15.00,
            'quantity' => 10,
            'category' => 'Test',
            'active' => true
        ]);

        // Mettre à jour le stock à 0
        $product->update(['quantity' => 0]);

        // Vérifier qu'une notification de rupture de stock a été créée
        $this->assertDatabaseHas('notifications', [
            'type' => 'error',
            'title' => 'Rupture de stock',
            'category' => 'products',
            'priority' => 'high'
        ]);
    }

    /** @test */
    public function it_can_create_notification_for_new_product()
    {
        // Créer un nouveau produit
        $product = Product::create([
            'name' => 'New Product',
            'sku' => 'NEW001',
            'price' => 25.00,
            'quantity' => 50,
            'category' => 'New',
            'active' => true
        ]);

        // Vérifier qu'une notification de nouveau produit a été créée
        $this->assertDatabaseHas('notifications', [
            'type' => 'success',
            'title' => 'Nouveau produit créé',
            'category' => 'products',
            'priority' => 'medium'
        ]);
    }

    /** @test */
    public function it_can_create_notification_for_stock_replenishment()
    {
        // Créer un produit avec stock faible
        $product = Product::create([
            'name' => 'Low Stock Product',
            'sku' => 'LOW001',
            'price' => 20.00,
            'quantity' => 3, // Stock faible
            'category' => 'Test',
            'active' => true
        ]);

        // Mettre à jour le stock à un niveau normal
        $product->update(['quantity' => 25]);

        // Vérifier qu'une notification de réapprovisionnement a été créée
        $this->assertDatabaseHas('notifications', [
            'type' => 'success',
            'title' => 'Stock réapprovisionné',
            'category' => 'products',
            'priority' => 'medium'
        ]);
    }

    /** @test */
    public function it_can_create_notification_for_product_update()
    {
        // Créer un produit
        $product = Product::create([
            'name' => 'Update Test Product',
            'sku' => 'UPDATE001',
            'price' => 30.00,
            'quantity' => 100,
            'category' => 'Test',
            'active' => true
        ]);

        // Mettre à jour le produit
        $product->update(['name' => 'Updated Product Name']);

        // Vérifier qu'une notification de mise à jour a été créée
        $this->assertDatabaseHas('notifications', [
            'type' => 'info',
            'title' => 'Produit mis à jour',
            'category' => 'products',
            'priority' => 'low'
        ]);
    }

    /** @test */
    public function it_can_create_notification_for_product_deletion()
    {
        // Créer un produit
        $product = Product::create([
            'name' => 'Delete Test Product',
            'sku' => 'DELETE001',
            'price' => 40.00,
            'quantity' => 75,
            'category' => 'Test',
            'active' => true
        ]);

        // Supprimer le produit
        $product->delete();

        // Vérifier qu'une notification de suppression a été créée
        $this->assertDatabaseHas('notifications', [
            'type' => 'warning',
            'title' => 'Produit supprimé',
            'category' => 'products',
            'priority' => 'medium'
        ]);
    }

    /** @test */
    public function it_prevents_duplicate_low_stock_notifications()
    {
        // Créer un produit avec stock faible
        $product = Product::create([
            'name' => 'Duplicate Test Product',
            'sku' => 'DUP001',
            'price' => 50.00,
            'quantity' => 2, // Stock faible
            'category' => 'Test',
            'active' => true
        ]);

        // Compter les notifications de stock faible
        $lowStockNotifications = Notification::where('category', 'products')
            ->where('metadata->type', 'low_stock')
            ->count();

        // Mettre à jour le stock (toujours faible)
        $product->update(['quantity' => 1]);

        // Vérifier qu'aucune nouvelle notification n'a été créée
        $newLowStockNotifications = Notification::where('category', 'products')
            ->where('metadata->type', 'low_stock')
            ->count();

        $this->assertEquals($lowStockNotifications, $newLowStockNotifications);
    }

    /** @test */
    public function it_can_retrieve_notifications_via_api()
    {
        // Créer quelques notifications de test
        Notification::create([
            'type' => 'info',
            'title' => 'Test Notification',
            'message' => 'This is a test notification',
            'category' => 'system',
            'priority' => 'low'
        ]);

        // Faire une requête API pour récupérer les notifications
        $response = $this->actingAs($this->user)
            ->getJson('/api/notifications');

        $response->assertStatus(200)
            ->assertJsonCount(1);
    }

    /** @test */
    public function it_can_mark_notification_as_read()
    {
        // Créer une notification
        $notification = Notification::create([
            'type' => 'info',
            'title' => 'Test Notification',
            'message' => 'This is a test notification',
            'category' => 'system',
            'priority' => 'low',
            'read' => false
        ]);

        // Marquer comme lue via l'API
        $response = $this->actingAs($this->user)
            ->postJson("/api/notifications/{$notification->id}/read");

        $response->assertStatus(200);

        // Vérifier que la notification est marquée comme lue
        $this->assertDatabaseHas('notifications', [
            'id' => $notification->id,
            'read' => true
        ]);
    }
}
