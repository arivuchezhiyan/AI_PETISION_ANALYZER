import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, useAuth } from '../context/AuthContext'
import * as api from '../services/api'

jest.mock('../services/api')

// Test component that uses AuthContext
const TestComponent = () => {
  const { user, isAuthenticated, login, logout } = useAuth()

  return (
    <div>
      <p>Authenticated: {isAuthenticated ? 'yes' : 'no'}</p>
      {user && <p>User: {user.email}</p>}
      <button onClick={() => login('test@test.com', 'password')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorage.clear()
  })

  test('provides initial auth state', () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      </BrowserRouter>
    )

    expect(screen.getByText(/Authenticated: no/i)).toBeInTheDocument()
  })

  test('handles successful login', async () => {
    api.authAPI.login.mockResolvedValue({
      data: {
        token: 'mock-token',
        user: {
          id: 1,
          email: 'test@test.com',
          role: 'citizen',
          name: 'Test User',
        },
      },
    })

    render(
      <BrowserRouter>
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      </BrowserRouter>
    )

    const loginButton = screen.getByRole('button', { name: /Login/i })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(api.authAPI.login).toHaveBeenCalledWith('test@test.com', 'password')
    })
  })

  test('persists auth state in localStorage', async () => {
    api.authAPI.login.mockResolvedValue({
      data: {
        token: 'mock-token',
        user: {
          id: 1,
          email: 'test@test.com',
          role: 'citizen',
          name: 'Test User',
        },
      },
    })

    render(
      <BrowserRouter>
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      </BrowserRouter>
    )

    const loginButton = screen.getByRole('button', { name: /Login/i })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalledWith('token', 'mock-token')
    })
  })

  test('handles logout', async () => {
    api.authAPI.logout.mockResolvedValue({ data: { message: 'Logged out' } })
    localStorage.setItem('token', 'mock-token')
    localStorage.setItem(
      'user',
      JSON.stringify({
        id: 1,
        email: 'test@test.com',
        role: 'citizen',
        name: 'Test User',
      })
    )

    render(
      <BrowserRouter>
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      </BrowserRouter>
    )

    const logoutButton = screen.getByRole('button', { name: /Logout/i })
    fireEvent.click(logoutButton)

    await waitFor(() => {
      expect(api.authAPI.logout).toHaveBeenCalled()
    })
  })
})
