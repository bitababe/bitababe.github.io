const API_URL = 'http://localhost:5000/api';

// Helper function cho fetch
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Có lỗi xảy ra' }));
    throw new Error(error.error || 'Có lỗi xảy ra');
  }

  return response.json();
}

// ==================== PRODUCTS ====================
export const productsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/products${query ? `?${query}` : ''}`);
  },
  
  getById: (id) => fetchAPI(`/products/${id}`),
  
  getByCode: (code) => fetchAPI(`/products/code/${code}`),
  
  create: (data) => fetchAPI('/products', { method: 'POST', body: data }),
  
  update: (id, data) => fetchAPI(`/products/${id}`, { method: 'PUT', body: data }),
  
  delete: (id) => fetchAPI(`/products/${id}`, { method: 'DELETE' }),
  
  import: (products) => fetchAPI('/products/import', { method: 'POST', body: { products } }),
  
  updateStock: (id, quantity, type) => fetchAPI(`/products/${id}/stock`, { 
    method: 'PATCH', 
    body: { quantity, type } 
  }),
};

// ==================== CUSTOMERS ====================
export const customersAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/customers${query ? `?${query}` : ''}`);
  },
  
  getById: (id) => fetchAPI(`/customers/${id}`),
  
  create: (data) => fetchAPI('/customers', { method: 'POST', body: data }),
  
  update: (id, data) => fetchAPI(`/customers/${id}`, { method: 'PUT', body: data }),
  
  delete: (id) => fetchAPI(`/customers/${id}`, { method: 'DELETE' }),
  
  updatePayment: (id, amount) => fetchAPI(`/customers/${id}/payment`, { 
    method: 'PATCH', 
    body: { amount } 
  }),
};

// ==================== ORDERS ====================
export const ordersAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/orders${query ? `?${query}` : ''}`);
  },
  
  getById: (id) => fetchAPI(`/orders/${id}`),
  
  create: (data) => fetchAPI('/orders', { method: 'POST', body: data }),
  
  updateStatus: (id, status) => fetchAPI(`/orders/${id}/status`, { 
    method: 'PATCH', 
    body: { status } 
  }),
  
  updatePayment: (id, amount) => fetchAPI(`/orders/${id}/payment`, { 
    method: 'PATCH', 
    body: { amount } 
  }),
  
  cancel: (id) => fetchAPI(`/orders/${id}`, { method: 'DELETE' }),
};

// ==================== CATEGORIES ====================
export const categoriesAPI = {
  getAll: () => fetchAPI('/categories'),
  
  getById: (id) => fetchAPI(`/categories/${id}`),
  
  create: (data) => fetchAPI('/categories', { method: 'POST', body: data }),
  
  update: (id, data) => fetchAPI(`/categories/${id}`, { method: 'PUT', body: data }),
  
  delete: (id) => fetchAPI(`/categories/${id}`, { method: 'DELETE' }),
};

// ==================== SETTINGS ====================
export const settingsAPI = {
  getAll: () => fetchAPI('/settings'),
  
  get: (key) => fetchAPI(`/settings/${key}`),
  
  update: (data) => fetchAPI('/settings', { method: 'PUT', body: data }),
  
  updateOne: (key, value) => fetchAPI(`/settings/${key}`, { method: 'PUT', body: { value } }),
};

// ==================== NOTIFICATIONS ====================
export const notificationsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/notifications${query ? `?${query}` : ''}`);
  },
  
  getUnreadCount: () => fetchAPI('/notifications/unread-count'),
  
  create: (data) => fetchAPI('/notifications', { method: 'POST', body: data }),
  
  markAsRead: (id) => fetchAPI(`/notifications/${id}/read`, { method: 'PATCH' }),
  
  markAllAsRead: () => fetchAPI('/notifications/read-all', { method: 'PATCH' }),
  
  delete: (id) => fetchAPI(`/notifications/${id}`, { method: 'DELETE' }),
  
  clearRead: () => fetchAPI('/notifications/clear/read', { method: 'DELETE' }),
};

// ==================== DASHBOARD ====================
export const dashboardAPI = {
  getStats: () => fetchAPI('/dashboard/stats'),
  
  getRevenueChart: (days = 7) => fetchAPI(`/dashboard/revenue-chart?days=${days}`),
  
  getTopProducts: (limit = 10) => fetchAPI(`/dashboard/top-products?limit=${limit}`),
  
  getRecentOrders: (limit = 10) => fetchAPI(`/dashboard/recent-orders?limit=${limit}`),
  
  getLowStock: () => fetchAPI('/dashboard/low-stock'),
};

export default {
  products: productsAPI,
  customers: customersAPI,
  orders: ordersAPI,
  categories: categoriesAPI,
  settings: settingsAPI,
  notifications: notificationsAPI,
  dashboard: dashboardAPI,
};
