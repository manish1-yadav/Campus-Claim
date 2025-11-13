import axios from 'axios';

const baseURL =
	process.env.REACT_APP_API_URL?.replace(/\/$/, '') ||
	'/api';
const API = axios.create({ baseURL });

// Helper to get the server base URL for images and static files
export const getServerBaseURL = () => {
	if (baseURL.startsWith('http')) {
		// If baseURL is absolute (e.g., 'http://localhost:5000/api'), remove '/api'
		return baseURL.replace(/\/api\/?$/, '');
	}
	// If baseURL is relative (e.g., '/api'), we're using a proxy
	// In development with proxy, return the server URL
	// In production, this should be set via REACT_APP_API_URL
	if (process.env.NODE_ENV === 'development') {
		// Default to localhost:5000 when using proxy
		return 'http://localhost:5000';
	}
	// For production, if baseURL is relative, assume same origin
	return '';
};

// Auth
export const registerUser = (data) => API.post("/users", data);
export const registerAdmin = (data) => API.post("/users/admin", data);
export const loginUser = (data) => API.post('/auth/login', data);
export const forgotPassword = (data) => API.post('/auth/forgot-password', data);
export const resetPassword = (data) => API.post('/auth/reset-password', data);

// Items
export const fetchItems = (params) => {
	const config = params ? { params } : {};
	return API.get('/items', config);
};
export const fetchMyItems = (token) => API.get('/items/my-items', {
    headers: { Authorization: `Bearer ${token}` }
});
export const fetchUserItems = (userId) => API.get(`/items/user/${userId}`);
export const addItem = (data, token) => API.post('/items', data, {
    headers: { Authorization: `Bearer ${token}` }
});
export const updateItemStatus = (id, status, token) => API.put(`/items/${id}/status`, { status }, {
    headers: { Authorization: `Bearer ${token}` }
});
export const claimItem = (id, token) => API.post(`/items/${id}/claim`, {}, {
    headers: { Authorization: `Bearer ${token}` }
});

// Admin
export const fetchAllItems = (token) => API.get('/admin/items', {
    headers: { Authorization: `Bearer ${token}` }
});
export const approveItem = (id, token) => API.put(`/admin/approve/${id}`, {}, {
    headers: { Authorization: `Bearer ${token}` }
});
export const rejectItem = (id, token) => API.put(`/admin/reject/${id}`, {}, {
    headers: { Authorization: `Bearer ${token}` }
});
