// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// API Client class
class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Get authentication headers
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // GET request
  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  // POST request
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Create API client instance
const apiClient = new ApiClient();

// Authentication API
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData);
    if (response.token) {
      apiClient.setToken(response.token);
    }
    return response;
  },

  // Login user
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);
    if (response.token) {
      apiClient.setToken(response.token);
    }
    return response;
  },

  // Logout user
  logout: async () => {
    await apiClient.post('/auth/logout');
    apiClient.setToken(null);
  },

  // Get current user
  getMe: async () => {
    return apiClient.get('/auth/me');
  },

  // Update user profile
  updateProfile: async (profileData) => {
    return apiClient.put('/auth/profile', profileData);
  },

  // Update password
  updatePassword: async (passwordData) => {
    return apiClient.put('/auth/password', passwordData);
  },
};

// Products API
export const productsAPI = {
  // Get all products
  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/products${queryString ? `?${queryString}` : ''}`);
  },

  // Get single product
  getProduct: async (id) => {
    return apiClient.get(`/products/${id}`);
  },

  // Search products
  searchProducts: async (query, filters = {}) => {
    const params = { q: query, ...filters };
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/products/search?${queryString}`);
  },

  // Get featured products
  getFeaturedProducts: async () => {
    return apiClient.get('/products/featured');
  },

  // Get products by category
  getProductsByCategory: async (categoryId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/products/category/${categoryId}${queryString ? `?${queryString}` : ''}`);
  },
};

// Categories API
export const categoriesAPI = {
  // Get all categories
  getCategories: async () => {
    return apiClient.get('/categories');
  },

  // Get single category
  getCategory: async (id) => {
    return apiClient.get(`/categories/${id}`);
  },
};

// Cart API
export const cartAPI = {
  // Get user's cart
  getCart: async () => {
    return apiClient.get('/cart');
  },

  // Add item to cart
  addToCart: async (productId, quantity, options = {}) => {
    return apiClient.post('/cart/add', {
      productId,
      quantity,
      ...options,
    });
  },

  // Update cart item
  updateCartItem: async (productId, quantity, options = {}) => {
    return apiClient.put(`/cart/update/${productId}`, {
      quantity,
      ...options,
    });
  },

  // Remove item from cart
  removeFromCart: async (productId, options = {}) => {
    const queryString = new URLSearchParams(options).toString();
    return apiClient.delete(`/cart/remove/${productId}${queryString ? `?${queryString}` : ''}`);
  },

  // Clear cart
  clearCart: async () => {
    return apiClient.delete('/cart/clear');
  },
};

// Orders API
export const ordersAPI = {
  // Get user's orders
  getUserOrders: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/orders/my-orders${queryString ? `?${queryString}` : ''}`);
  },

  // Get single order
  getOrder: async (id) => {
    return apiClient.get(`/orders/${id}`);
  },

  // Create new order
  createOrder: async (orderData) => {
    return apiClient.post('/orders', orderData);
  },

  // Cancel order
  cancelOrder: async (id) => {
    return apiClient.put(`/orders/${id}/cancel`);
  },
};

// Reviews API
export const reviewsAPI = {
  // Get user's reviews
  getUserReviews: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/reviews${queryString ? `?${queryString}` : ''}`);
  },

  // Get product reviews
  getProductReviews: async (productId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/reviews/product/${productId}${queryString ? `?${queryString}` : ''}`);
  },

  // Create review
  createReview: async (reviewData) => {
    return apiClient.post('/reviews', reviewData);
  },

  // Update review
  updateReview: async (id, reviewData) => {
    return apiClient.put(`/reviews/${id}`, reviewData);
  },

  // Delete review
  deleteReview: async (id) => {
    return apiClient.delete(`/reviews/${id}`);
  },
};

// Export API client for direct use
export default apiClient;
