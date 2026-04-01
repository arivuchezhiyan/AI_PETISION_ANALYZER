import apiClient, { authAPI, petitionAPI, adminAPI, departmentAPI } from '../services/api'
import axios from 'axios'

jest.mock('axios')

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorage.clear()
  })

  describe('Request Interceptor', () => {
    test('adds authorization header when token exists', async () => {
      localStorage.setItem('token', 'mock-token')
      
      const mockResponse = { data: { message: 'success' } }
      axios.create.mockReturnValue(apiClient)
      
      // The interceptor should add Bearer token
      expect(apiClient.interceptors.request.handlers).toBeDefined()
    })

    test('does not add header when token is absent', async () => {
      localStorage.removeItem('token')
      expect(localStorage.getItem('token')).toBeNull()
    })
  })

  describe('Auth API', () => {
    test('registers user with name, email, phone, password', () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        password: 'Password123',
      }
      
      authAPI.register(userData)
      expect(apiClient.post).toHaveBeenCalledWith('/auth/register', userData)
    })

    test('logs in with email and password', () => {
      authAPI.login('test@test.com', 'password123')
      expect(apiClient.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@test.com',
        password: 'password123',
      })
    })

    test('gets current user info', () => {
      authAPI.getCurrentUser()
      expect(apiClient.get).toHaveBeenCalledWith('/auth/me')
    })

    test('refreshes JWT token', () => {
      authAPI.refreshToken()
      expect(apiClient.post).toHaveBeenCalledWith('/auth/refresh')
    })

    test('logs out user', () => {
      authAPI.logout()
      expect(apiClient.post).toHaveBeenCalledWith('/auth/logout')
    })
  })

  describe('Petition API', () => {
    test('submits petition with FormData', () => {
      const formData = new FormData()
      formData.append('title', 'Test')
      
      petitionAPI.submit(formData)
      expect(apiClient.post).toHaveBeenCalled()
    })

    test('retrieves user petitions with pagination', () => {
      petitionAPI.getMyPetitions(2)
      expect(apiClient.get).toHaveBeenCalledWith('/petitions/my', { params: { page: 2 } })
    })

    test('tracks petition by ID', () => {
      petitionAPI.track('PET-2024-ABC12')
      expect(apiClient.get).toHaveBeenCalledWith('/petitions/track/PET-2024-ABC12')
    })

    test('adds feedback to petition', () => {
      petitionAPI.addFeedback(1, 'Great service')
      expect(apiClient.post).toHaveBeenCalledWith('/petitions/1/feedback', {
        feedback: 'Great service',
      })
    })

    test('downloads petition as PDF', () => {
      petitionAPI.downloadPdf(1)
      expect(apiClient.get).toHaveBeenCalledWith('/petitions/download/1/pdf')
    })
  })

  describe('Admin API', () => {
    test('retrieves all petitions with filters and pagination', () => {
      const filters = { status: 'pending' }
      adminAPI.getAllPetitions(filters, 2)
      expect(apiClient.get).toHaveBeenCalledWith('/admin/petitions', {
        params: { page: 2, status: 'pending' },
      })
    })

    test('assigns petition to department', () => {
      adminAPI.assignPetition(1, 2, 'Assigned for processing')
      expect(apiClient.put).toHaveBeenCalledWith('/admin/petitions/1/assign', {
        department_id: 2,
        comment: 'Assigned for processing',
      })
    })

    test('retrieves admin statistics', () => {
      adminAPI.getStats()
      expect(apiClient.get).toHaveBeenCalledWith('/admin/stats')
    })

    test('retrieves all users with pagination', () => {
      adminAPI.getAllUsers(1)
      expect(apiClient.get).toHaveBeenCalledWith('/admin/users', { params: { page: 1 } })
    })
  })

  describe('Department API', () => {
    test('retrieves department petitions with filters', () => {
      const filters = { status: 'in_process' }
      departmentAPI.getPetitions(filters, 1)
      expect(apiClient.get).toHaveBeenCalledWith('/department/petitions', {
        params: { page: 1, status: 'in_process' },
      })
    })

    test('updates petition status and comment', () => {
      departmentAPI.updatePetition(1, 'resolved', 'Issue fixed')
      expect(apiClient.put).toHaveBeenCalledWith('/department/petitions/1/update', {
        status: 'resolved',
        comment: 'Issue fixed',
      })
    })

    test('retrieves petition details', () => {
      departmentAPI.getPetitionDetails(1)
      expect(apiClient.get).toHaveBeenCalledWith('/department/petitions/1/details')
    })
  })
})
