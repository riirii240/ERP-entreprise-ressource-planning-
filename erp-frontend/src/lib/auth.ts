import { apiPath } from './endpoints';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

export interface User {
  id: number;
  name: string;
  email: string;
}

class AuthService {
  private token: string | null = null;
  private user: User | null = null;

  constructor() {
    // Vérifier si nous sommes côté client avant d'accéder à localStorage
    if (typeof window !== 'undefined') {
      // Try multiple possible token keys for compatibility
      this.token = localStorage.getItem('jwt_token') || 
                   localStorage.getItem('token') || 
                   localStorage.getItem('auth_token');
      
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          this.user = JSON.parse(userStr);
        } catch (e) {
          console.error('Failed to parse user data:', e);
          this.user = null;
        }
      }
    }
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await fetch(apiPath('login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Échec de la connexion');
      }

      const data: AuthResponse = await response.json();
      
      // Validate token format
      if (!data.token || typeof data.token !== 'string') {
        throw new Error('Token invalide reçu du serveur');
      }
      
      // Sauvegarder le token et les informations utilisateur
      this.token = data.token;
      this.user = data.user;
      
      // Vérifier si nous sommes côté client avant d'accéder à localStorage
      if (typeof window !== 'undefined') {
        // Store token with consistent key
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('token', data.token); // Backup key
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  }

  async register(credentials: LoginCredentials & { name: string }): Promise<AuthResponse> {
    try {
      const response = await fetch(apiPath('register'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Échec de l\'inscription');
      }

      const data: AuthResponse = await response.json();
      
      // Validate token format
      if (!data.token || typeof data.token !== 'string') {
        throw new Error('Token invalide reçu du serveur');
      }
      
      // Sauvegarder le token et les informations utilisateur
      this.token = data.token;
      this.user = data.user;
      
      // Vérifier si nous sommes côté client avant d'accéder à localStorage
      if (typeof window !== 'undefined') {
        // Store token with consistent key
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('token', data.token); // Backup key
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  }

  logout(): void {
    this.token = null;
    this.user = null;
    
    // Vérifier si nous sommes côté client avant d'accéder à localStorage
    if (typeof window !== 'undefined') {
      // Clear all possible token keys
      localStorage.removeItem('jwt_token');
      localStorage.removeItem('token');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    }
  }

  getToken(): string | null {
    // If token is null, try to get it from localStorage again
    if (!this.token && typeof window !== 'undefined') {
      this.token = localStorage.getItem('jwt_token') || 
                   localStorage.getItem('token') || 
                   localStorage.getItem('auth_token');
    }
    return this.token;
  }

  getUser(): User | null {
    return this.user;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null && token.length > 0;
  }

  // Méthode pour faire des requêtes authentifiées
  async authenticatedRequest(url: string, options: RequestInit = {}): Promise<Response> {
    const token = this.getToken();
    if (!token) {
      throw new Error('Non authentifié');
    }

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    };

    return fetch(url, {
      ...options,
      headers,
    });
  }

  // Check if current token is still valid
  async validateToken(): Promise<boolean> {
    try {
      const response = await fetch(apiPath('me'), {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.getToken()}`,
          'Accept': 'application/json',
        },
      });
      
      if (response.ok) {
        const userData = await response.json();
        this.user = userData;
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(userData));
        }
        return true;
      } else if (response.status === 401) {
        // Token is invalid, clear it
        this.logout();
        return false;
      }
      
      return false;
    } catch (error) {
      console.error('Token validation failed:', error);
      this.logout();
      return false;
    }
  }

  // Force token refresh by re-authenticating
  async refreshToken(): Promise<boolean> {
    try {
      // Try to get user data from localStorage
      const userStr = localStorage.getItem('user');
      if (!userStr) {
        return false;
      }
      
      const user = JSON.parse(userStr);
      if (!user.email) {
        return false;
      }
      
      // For now, we'll just redirect to login
      // In a real app, you might have a refresh token endpoint
      this.logout();
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      this.logout();
      return false;
    }
  }
}

export const authService = new AuthService();
