import { authFetch } from './api';

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: 'system' | 'orders' | 'payments' | 'users' | 'products';
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  metadata?: any;
}

class NotificationService {
  private notifications: Notification[] = [];
  private listeners: ((notifications: Notification[]) => void)[] = [];
  private pollInterval: NodeJS.Timeout | null = null;
  private lastCheck: Date = new Date();

  constructor() {
    this.startPolling();
    this.createSystemNotifications();
  }

  // Start real-time polling
  private startPolling() {
    this.pollInterval = setInterval(() => {
      this.checkForNewNotifications();
    }, 10000); // Check every 10 seconds
  }

  // Stop polling
  public stopPolling() {
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
      this.pollInterval = null;
    }
  }

  // Check for new notifications based on system events
  private async checkForNewNotifications() {
    try {
      // Check for new orders
      await this.checkNewOrders();
      
      // Check for new payments
      await this.checkNewPayments();
      
      // Check for low stock products
      await this.checkLowStock();
      
      // Check for overdue invoices
      await this.checkOverdueInvoices();
      
      // Check for new clients
      await this.checkNewClients();
      
      this.notifyListeners();
    } catch (error) {
      console.error('Error checking notifications:', error);
    }
  }

  // Check for new orders
  private async checkNewOrders() {
    try {
      const response = await authFetch('/orders');
      if (response.ok) {
        const orders = await response.json();
        const newOrders = orders.filter((order: any) => 
          new Date(order.created_at) > this.lastCheck
        );
        
        newOrders.forEach((order: any) => {
          this.addNotification({
            id: `order-${order.id}`,
            type: 'info',
            title: 'Nouvelle commande',
            message: `Commande ${order.reference || order.id} créée par ${order.client_name || 'Client'} pour ${order.total_amount || 0} €.`,
            timestamp: new Date().toISOString(),
            read: false,
            category: 'orders',
            priority: 'medium',
            actionUrl: '/commandes',
            metadata: { orderId: order.id }
          });
        });
      }
    } catch (error) {
      console.error('Error checking orders:', error);
    }
  }

  // Check for new payments
  private async checkNewPayments() {
    try {
      const response = await authFetch('/payments');
      if (response.ok) {
        const payments = await response.json();
        const newPayments = payments.filter((payment: any) => 
          new Date(payment.created_at) > this.lastCheck
        );
        
        newPayments.forEach((payment: any) => {
          this.addNotification({
            id: `payment-${payment.id}`,
            type: 'success',
            title: 'Paiement reçu',
            message: `Paiement de ${payment.amount || 0} € reçu pour la facture ${payment.invoice_reference || payment.id}.`,
            timestamp: new Date().toISOString(),
            read: false,
            category: 'payments',
            priority: 'medium',
            actionUrl: '/paiements',
            metadata: { paymentId: payment.id, amount: payment.amount }
          });
        });
      }
    } catch (error) {
      console.error('Error checking payments:', error);
    }
  }

  // Check for low stock products
  private async checkLowStock() {
    try {
      const response = await authFetch('/products');
      if (response.ok) {
        const products = await response.json();
        const lowStockProducts = products.filter((product: any) => 
          product.stock_quantity <= 5 && product.stock_quantity > 0
        );
        
        lowStockProducts.forEach((product: any) => {
          const existingNotification = this.notifications.find(n => 
            n.id === `lowstock-${product.id}`
          );
          
          if (!existingNotification) {
            this.addNotification({
              id: `lowstock-${product.id}`,
              type: 'warning',
              title: 'Stock faible',
              message: `Le produit "${product.name}" a un stock de seulement ${product.stock_quantity} unité(s) restante(s).`,
              timestamp: new Date().toISOString(),
              read: false,
              category: 'products',
              priority: 'high',
              actionUrl: '/produits',
              metadata: { productId: product.id, currentStock: product.stock_quantity }
            });
          }
        });
      }
    } catch (error) {
      console.error('Error checking stock:', error);
    }
  }

  // Check for overdue invoices
  private async checkOverdueInvoices() {
    try {
      const response = await authFetch('/invoices');
      if (response.ok) {
        const invoices = await response.json();
        const overdueInvoices = invoices.filter((invoice: any) => {
          if (invoice.status === 'paid' || !invoice.due_date) return false;
          const dueDate = new Date(invoice.due_date);
          const today = new Date();
          const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
          return daysOverdue > 0;
        });
        
        overdueInvoices.forEach((invoice: any) => {
          const existingNotification = this.notifications.find(n => 
            n.id === `overdue-${invoice.id}`
          );
          
          if (!existingNotification) {
            const dueDate = new Date(invoice.due_date);
            const today = new Date();
            const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
            
            this.addNotification({
              id: `overdue-${invoice.id}`,
              type: 'warning',
              title: 'Facture en retard',
              message: `La facture ${invoice.reference || invoice.id} est en retard de paiement depuis ${daysOverdue} jour(s).`,
              timestamp: new Date().toISOString(),
              read: false,
              category: 'payments',
              priority: 'high',
              actionUrl: '/factures',
              metadata: { invoiceId: invoice.id, daysOverdue }
            });
          }
        });
      }
    } catch (error) {
      console.error('Error checking invoices:', error);
    }
  }

  // Check for new clients
  private async checkNewClients() {
    try {
      const response = await authFetch('/clients');
      if (response.ok) {
        const clients = await response.json();
        const newClients = clients.filter((client: any) => 
          new Date(client.created_at) > this.lastCheck
        );
        
        newClients.forEach((client: any) => {
          this.addNotification({
            id: `client-${client.id}`,
            type: 'info',
            title: 'Nouveau client',
            message: `Un nouveau client "${client.name || client.company_name}" s'est inscrit sur votre plateforme.`,
            timestamp: new Date().toISOString(),
            read: false,
            category: 'users',
            priority: 'low',
            actionUrl: '/clients',
            metadata: { clientId: client.id, clientName: client.name || client.company_name }
          });
        });
      }
    } catch (error) {
      console.error('Error checking clients:', error);
    }
  }

  // Create initial system notifications
  private createSystemNotifications() {
    const systemNotifications = [
      {
        id: 'system-welcome',
        type: 'info' as const,
        title: 'Bienvenue sur ERP Pro',
        message: 'Votre système ERP est maintenant opérationnel. Surveillez cette page pour les notifications en temps réel.',
        timestamp: new Date().toISOString(),
        read: false,
        category: 'system' as const,
        priority: 'low' as const,
        actionUrl: '/dashboard'
      },
      {
        id: 'system-backup',
        type: 'success' as const,
        title: 'Sauvegarde automatique',
        message: 'La sauvegarde automatique de vos données a été effectuée avec succès.',
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        read: true,
        category: 'system' as const,
        priority: 'low' as const
      }
    ];

    systemNotifications.forEach(notification => {
      this.addNotification(notification);
    });
  }

  // Add a new notification
  private addNotification(notification: Notification) {
    // Check if notification already exists
    const exists = this.notifications.find(n => n.id === notification.id);
    if (!exists) {
      this.notifications.unshift(notification);
      this.notifyListeners();
    }
  }

  // Get all notifications
  public getNotifications(): Notification[] {
    return [...this.notifications];
  }

  // Get unread count
  public getUnreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  // Mark notification as read
  public markAsRead(id: string) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
      this.notifyListeners();
    }
  }

  // Mark notification as unread
  public markAsUnread(id: string) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = false;
      this.notifyListeners();
    }
  }

  // Mark all as read
  public markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.notifyListeners();
  }

  // Delete notification
  public deleteNotification(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.notifyListeners();
  }

  // Delete all read notifications
  public deleteReadNotifications() {
    this.notifications = this.notifications.filter(n => !n.read);
    this.notifyListeners();
  }

  // Add listener for real-time updates
  public addListener(listener: (notifications: Notification[]) => void) {
    this.listeners.push(listener);
    // Immediately call listener with current notifications
    listener(this.notifications);
  }

  // Remove listener
  public removeListener(listener: (notifications: Notification[]) => void) {
    this.listeners = this.listeners.filter(l => l !== listener);
  }

  // Notify all listeners
  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.notifications));
  }

  // Update last check time
  public updateLastCheck() {
    this.lastCheck = new Date();
  }

  // Get statistics
  public getStats() {
    return {
      total: this.notifications.length,
      unread: this.notifications.filter(n => !n.read).length,
      highPriority: this.notifications.filter(n => n.priority === 'high').length,
      read: this.notifications.filter(n => n.read).length
    };
  }
}

// Create singleton instance
export const notificationService = new NotificationService();

export default notificationService;
