const API_URL = 'http://localhost:5000/api/products';
const AUTH_URL = 'http://localhost:5000/api/auth';

// GET SAVED TOKEN
const getToken = () => {
  return localStorage.getItem('producthub_token');
};

// COMMON REQUEST FUNCTION
const apiRequest = async (url, options = {}) => {
  const token = getToken();

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Request failed');
  }

  return result;
};

// REGISTER USER
export const registerUser = async (user) => {
  const result = await apiRequest(`${AUTH_URL}/register`, {
    method: 'POST',
    body: JSON.stringify(user)
  });

  localStorage.setItem('producthub_token', result.token);

  return result;
};

// LOGIN USER
export const loginUser = async (credentials) => {
  const result = await apiRequest(`${AUTH_URL}/login`, {
    method: 'POST',
    body: JSON.stringify(credentials)
  });

  localStorage.setItem('producthub_token', result.token);

  return result;
};

// LOGOUT USER
export const logoutUser = () => {
  localStorage.removeItem('producthub_token');
};

// GET ALL PRODUCTS
export const getProducts = async () => {
  const result = await apiRequest(API_URL);
  return result.data;
};

// GET ONE PRODUCT
export const getProductById = async (id) => {
  const result = await apiRequest(`${API_URL}/${id}`);
  return result.data;
};

// ADD PRODUCT
export const addProduct = async (product) => {
  return apiRequest(API_URL, {
    method: 'POST',
    body: JSON.stringify(product)
  });
};

// UPDATE PRODUCT
export const updateProduct = async (id, product) => {
  return apiRequest(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product)
  });
};

// DELETE PRODUCT
export const deleteProduct = async (id) => {
  return apiRequest(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
};

// GET STATISTICS
export const getProductStats = async () => {
  return apiRequest(`${API_URL}/stats`);
};