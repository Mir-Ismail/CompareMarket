// API base URL - uses relative path for cloud deployment or localhost for development
const API_BASE_URL = window.location.hostname.includes('replit.dev') 
  ? '/api'  // Use relative path in cloud environment (proxied)
  : 'http://localhost:3001/api';  // Use direct localhost in local development

// API utility functions
class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Helper method for making HTTP requests
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('token');
    
    // Check if body is FormData to handle file uploads properly
    const isFormData = options.body instanceof FormData;
    
    const config = {
      ...options,
      headers: {
        // Don't set Content-Type for FormData - let browser set multipart/form-data
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    // Only JSON.stringify non-FormData objects
    if (config.body && typeof config.body === 'object' && !isFormData) {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Auth API methods
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: userData,
    });
  }

  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me', {
      method: 'GET',
    });
  }

  async updateProfile(profileData) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: profileData,
    });
  }

  async changePassword(passwordData) {
    return this.request('/auth/password', {
      method: 'PUT',
      body: passwordData,
    });
  }

  // Product API methods
  async getProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/products${queryString ? '?' + queryString : ''}`, {
      method: 'GET',
    });
  }

  async getProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'GET',
    });
  }

  async getVendorProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/products/vendor/my-products${queryString ? '?' + queryString : ''}`, {
      method: 'GET',
    });
  }

  async createProduct(productData) {
    return this.request('/products', {
      method: 'POST',
      body: productData, // FormData object
    });
  }

  async updateProduct(id, productData) {
    return this.request(`/products/${id}`, {
      method: 'PUT', 
      body: productData, // FormData object
    });
  }

  async deleteProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  async getCategories() {
    return this.request('/products/categories/list', {
      method: 'GET',
    });
  }

  // Cart management methods
  async getCart() {
    return this.request('/cart', {
      method: 'GET',
    });
  }

  async addToCart(productId, quantity = 1) {
    return this.request('/cart/add', {
      method: 'POST',
      body: { productId, quantity }
    });
  }

  async updateCartItem(productId, quantity) {
    return this.request('/cart/update', {
      method: 'PUT',
      body: { productId, quantity }
    });
  }

  async removeFromCart(productId) {
    return this.request(`/cart/remove/${productId}`, {
      method: 'DELETE'
    });
  }

  async clearCart() {
    return this.request('/cart/clear', {
      method: 'DELETE'
    });
  }

  async getCartCount() {
    return this.request('/cart/count', {
      method: 'GET'
    });
  }

  // Order management methods
  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: orderData
    });
  }

  async getOrders(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/orders${queryString ? '?' + queryString : ''}`, {
      method: 'GET'
    });
  }

  async getOrder(id) {
    return this.request(`/orders/${id}`, {
      method: 'GET'
    });
  }

  async updateOrderStatus(id, statusData) {
    return this.request(`/orders/${id}/status`, {
      method: 'PUT',
      body: statusData
    });
  }

  async cancelOrder(id) {
    return this.request(`/orders/${id}/cancel`, {
      method: 'PUT'
    });
  }

  async getOrderStats() {
    return this.request('/orders/stats', {
      method: 'GET'
    });
  }

  // Review management methods
  async getProductReviews(productId, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reviews/product/${productId}${queryString ? '?' + queryString : ''}`, {
      method: 'GET'
    });
  }

  // Admin API methods
  async getAdminStats() {
    return this.request('/admin/stats', { method: 'GET' });
  }

  async getPendingVendors(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/admin/vendors/pending${queryString ? '?' + queryString : ''}`, { method: 'GET' });
  }

  async approveVendor(vendorId) {
    return this.request(`/admin/vendors/${vendorId}/approve`, { method: 'PUT' });
  }

  async rejectVendor(vendorId) {
    return this.request(`/admin/vendors/${vendorId}/reject`, { method: 'PUT' });
  }

  async getPendingProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/admin/products/pending${queryString ? '?' + queryString : ''}`, { method: 'GET' });
  }

  async approveProduct(productId) {
    return this.request(`/admin/products/${productId}/approve`, { method: 'PUT' });
  }

  async rejectProduct(productId) {
    return this.request(`/admin/products/${productId}/reject`, { method: 'PUT' });
  }

  async createReview(reviewData) {
    return this.request('/reviews', {
      method: 'POST',
      body: reviewData
    });
  }

  async updateReview(reviewId, reviewData) {
    return this.request(`/reviews/${reviewId}`, {
      method: 'PUT',
      body: reviewData
    });
  }

  async deleteReview(reviewId) {
    return this.request(`/reviews/${reviewId}`, {
      method: 'DELETE'
    });
  }

  async markReviewHelpful(reviewId) {
    return this.request(`/reviews/${reviewId}/helpful`, {
      method: 'PUT'
    });
  }

  async respondToReview(reviewId, response) {
    return this.request(`/reviews/${reviewId}/respond`, {
      method: 'PUT',
      body: { message: response }
    });
  }

  async getUserReviews(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reviews/user/my-reviews${queryString ? '?' + queryString : ''}`, {
      method: 'GET'
    });
  }

  async checkReviewEligibility(productId) {
    return this.request(`/reviews/check/${productId}`, {
      method: 'GET'
    });
  }

  // Helper methods for token management
  setToken(token) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  removeToken() {
    localStorage.removeItem('token');
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export default new ApiService();