
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all applications
export const getApplications = () =>
  API.get('/applications');

// Get one application
export const getApplicationById = (id) =>
  API.get(`/applications/${id}`);

// Create application
export const createApplication = (data) =>
  API.post('/applications', data);

// Update application
export const updateApplication = (id, data) =>
  API.put(`/applications/${id}`, data);

// Delete application
export const deleteApplication = (id) =>
  API.delete(`/applications/${id}`);

// Get dashboard statistics
export const getDashboardStats = () =>
  API.get('/applications/stats');

export default API;
