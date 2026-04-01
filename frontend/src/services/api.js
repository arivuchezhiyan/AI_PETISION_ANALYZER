import axios from 'axios'

// Get API base URL from environment or use default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - add JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect to login if it's a 401 and NOT on the login endpoint
    if (error.response?.status === 401 && !error.config.url.includes('/auth/login')) {
      // Clear token and redirect to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// ============ AUTH ENDPOINTS ============

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  getCurrentUser: () => apiClient.get('/auth/me'),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: () => apiClient.post('/auth/refresh'),
}

// ============ PETITION ENDPOINTS ============

export const petitionAPI = {
  submit: (formData) => {
    // Use FormData for file uploads
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
    return apiClient.post('/petitions/submit', formData, config)
  },

  getMyPetitions: (page = 1) => apiClient.get('/petitions/my', { params: { page } }),

  track: (petitionId) => apiClient.get(`/petitions/track/${petitionId}`),

  addFeedback: (petitionId, feedback) =>
    apiClient.post(`/petitions/${petitionId}/feedback`, { feedback }),

  downloadPdf: (petitionId) => apiClient.get(`/petitions/download/${petitionId}/pdf`),
}

// ============ ADMIN ENDPOINTS ============

export const adminAPI = {
  getAllPetitions: (filters = {}, page = 1) => {
    const params = { page, ...filters }
    return apiClient.get('/admin/petitions', { params })
  },

  assignPetition: (petitionId, departmentId, comment = '') =>
    apiClient.put(`/admin/petitions/${petitionId}/assign`, {
      department_id: departmentId,
      comment,
    }),

  getStats: () => apiClient.get('/admin/stats'),

  getAllUsers: (page = 1) => apiClient.get('/admin/users', { params: { page } }),
}

// ============ DEPARTMENT ENDPOINTS ============

export const departmentAPI = {
  getPetitions: (filters = {}, page = 1) => {
    const params = { page, ...filters }
    return apiClient.get('/department/petitions', { params })
  },

  updatePetition: (petitionId, status, comment) =>
    apiClient.put(`/department/petitions/${petitionId}/update`, {
      status,
      comment,
    }),

  getPetitionDetails: (petitionId) => apiClient.get(`/department/petitions/${petitionId}/details`),
}

export default apiClient
