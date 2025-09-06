import { Product, Order } from '../types';

const API_BASE_URL = 'https://alqycoxzai.execute-api.eu-north-1.amazonaws.com/live'; // Replace with your actual API URL

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products');
  }

  async getProduct(id: string): Promise<Product> {
    return this.request<Product>(`/products/${id}`);
  }

  // Admin Products
  async getAllProductsAdmin(): Promise<Product[]> {
    return this.request<Product[]>('/admin/products');
  }

  async createProduct(product: Omit<Product, '_id'>): Promise<Product> {
    return this.request<Product>('/admin/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  async updateProduct(id: string, product: Partial<Product>): Promise<void> {
    return this.request<void>(`/admin/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  }

  async deleteProduct(id: string): Promise<void> {
    return this.request<void>(`/admin/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Orders
  async createOrder(orderData: {
    customer_name: string;
    customer_email: string;
    items: Array<{
      product_id: string;
      quantity: number;
    }>;
  }): Promise<{ message: string; id: string }> {
    return this.request<{ message: string; id: string }>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  // Admin Orders
  async getAllOrders(): Promise<Order[]> {
    return this.request<Order[]>('/admin/orders');
  }

  async getOrder(id: string): Promise<Order> {
    return this.request<Order>(`/admin/orders/${id}`);
  }

  async updateOrder(id: string, order: Partial<Order>): Promise<void> {
    return this.request<void>(`/admin/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(order),
    });
  }

  async deleteOrder(id: string): Promise<void> {
    return this.request<void>(`/admin/orders/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();