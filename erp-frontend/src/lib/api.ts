import { authService } from './auth';
import { apiPath } from './endpoints';

// Fonction utilitaire pour faire des requêtes authentifiées
export const authFetch = async (path: string, init: RequestInit = {}): Promise<Response> => {
  if (!authService.isAuthenticated()) {
    throw new Error('Non authentifié');
  }

  const url = path.startsWith('http') ? path : apiPath(path);
  const token = authService.getToken();
  
  if (!token) {
    throw new Error('Token d\'authentification manquant');
  }
  
  // Debug: Log token info (remove in production)
  console.log('Making authenticated request to:', url);
  console.log('Token exists:', !!token);
  console.log('Token length:', token.length);
  console.log('Token preview:', token.substring(0, 20) + '...');
  
  const res = await fetch(url, { 
    ...init, 
    headers: { 
      ...(init.headers||{}), 
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    } 
  });
  
  if (!res.ok) { 
    console.error('API', res.status, url, await res.clone().text()); 
    
    // Handle authentication errors specifically
    if (res.status === 401) {
      // Token might be expired, try to validate it
      console.warn('Token expired or invalid, attempting validation...');
      
      try {
        const isValid = await authService.validateToken();
        if (!isValid) {
          // Token is definitely invalid, redirect to login
          console.warn('Token validation failed, redirecting to login');
          authService.logout();
          window.location.href = '/auth/login';
          throw new Error('Session expirée, veuillez vous reconnecter');
        }
      } catch (validationError) {
        console.error('Token validation error:', validationError);
        authService.logout();
        window.location.href = '/auth/login';
        throw new Error('Session expirée, veuillez vous reconnecter');
      }
      
      // If we get here, the token might be valid but the request failed for other reasons
      throw new Error(`Erreur d'authentification: ${res.statusText}`);
    }
  }
  
  return res;
};

// Fonction pour les requêtes publiques (sans authentification)
export const publicFetch = async (endpoint: string, options: RequestInit = {}): Promise<Response> => {
  const url = endpoint.startsWith('http') ? endpoint : apiPath(endpoint);
  
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    ...options.headers,
  };

  return fetch(url, {
    ...options,
    headers,
  });
};

// Fonction pour les métriques (route publique)
export const fetchMetrics = async (): Promise<any> => {
  const response = await publicFetch('metrics');
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des métriques');
  }
  return response.json();
};

// Fonction pour les produits
export const fetchProducts = async (): Promise<any[]> => {
  const response = await authFetch('products');
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des produits');
  }
  return response.json();
};

export const createProduct = async (productData: any): Promise<any> => {
  const response = await authFetch('products', {
    method: 'POST',
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la création du produit');
  }
  return response.json();
};

export const updateProduct = async (id: number, productData: any): Promise<any> => {
  const response = await authFetch(`products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la mise à jour du produit');
  }
  return response.json();
};

export const deleteProduct = async (id: number): Promise<void> => {
  const response = await authFetch(`products/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression du produit');
  }
};

// Fonction pour les clients
export const fetchClients = async (): Promise<any[]> => {
  const response = await authFetch('clients');
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des clients');
  }
  return response.json();
};

export const createClient = async (clientData: any): Promise<any> => {
  const response = await authFetch('clients', {
    method: 'POST',
    body: JSON.stringify(clientData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la création du client');
  }
  return response.json();
};

export const updateClient = async (id: number, clientData: any): Promise<any> => {
  const response = await authFetch(`clients/${id}`, {
    method: 'PUT',
    body: JSON.stringify(clientData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la mise à jour du client');
  }
  return response.json();
};

export const deleteClient = async (id: number): Promise<void> => {
  const response = await authFetch(`clients/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression du client');
  }
};

// Fonction pour les commandes
export const fetchOrders = async (): Promise<any[]> => {
  const response = await authFetch('orders');
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des commandes');
  }
  return response.json();
};

export const createOrder = async (orderData: any): Promise<any> => {
  const response = await authFetch('orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la création de la commande');
  }
  return response.json();
};

export const updateOrder = async (id: number, orderData: any): Promise<any> => {
  const response = await authFetch(`orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(orderData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la mise à jour de la commande');
  }
  return response.json();
};

export const deleteOrder = async (id: number): Promise<void> => {
  const response = await authFetch(`orders/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression de la commande');
  }
};

// Fonction pour les factures
export const fetchInvoices = async (): Promise<any[]> => {
  const response = await authFetch('invoices');
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des factures');
  }
  return response.json();
};

export const createInvoice = async (invoiceData: any): Promise<any> => {
  const response = await authFetch('invoices', {
    method: 'POST',
    body: JSON.stringify(invoiceData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la création de la facture');
  }
  return response.json();
};

export const updateInvoice = async (id: number, invoiceData: any): Promise<any> => {
  const response = await authFetch(`invoices/${id}`, {
    method: 'PUT',
    body: JSON.stringify(invoiceData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la mise à jour de la facture');
  }
  return response.json();
};

export const deleteInvoice = async (id: number): Promise<void> => {
  const response = await authFetch(`invoices/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression de la facture');
  }
};

// Fonction pour les paiements
export const fetchPayments = async (): Promise<any[]> => {
  const response = await authFetch('payments');
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des paiements');
  }
  return response.json();
};

export const createPayment = async (paymentData: any): Promise<any> => {
  const response = await authFetch('payments', {
    method: 'POST',
    body: JSON.stringify(paymentData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la création du paiement');
  }
  return response.json();
};

export const updatePayment = async (id: number, paymentData: any): Promise<any> => {
  const response = await authFetch(`payments/${id}`, {
    method: 'PUT',
    body: JSON.stringify(paymentData),
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la mise à jour du paiement');
  }
  return response.json();
};

export const deletePayment = async (id: number): Promise<void> => {
  const response = await authFetch(`payments/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression du paiement');
  }
};
