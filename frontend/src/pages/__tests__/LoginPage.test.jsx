import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import LoginPage from '../pages/LoginPage'
import * as api from '../services/api'

jest.mock('../services/api')

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorage.clear()
  })

  test('renders login form with email and password fields', () => {
    renderWithRouter(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText(/email/i)
    const passwordInput = screen.getByPlaceholderText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    expect(emailInput).toBeInTheDocument()
    expect(passwordInput).toBeInTheDocument()
    expect(submitButton).toBeInTheDocument()
  })

  test('shows password toggle functionality', () => {
    renderWithRouter(<LoginPage />)
    
    const passwordInput = screen.getByPlaceholderText(/password/i)
    const toggleButton = screen.getByRole('button', { name: /show/i })

    expect(passwordInput).toHaveAttribute('type', 'password')
    fireEvent.click(toggleButton)
    expect(passwordInput).toHaveAttribute('type', 'text')
  })

  test('validates email format before submission', async () => {
    renderWithRouter(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText(/email/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.click(submitButton)

    const errorMessage = await screen.findByText(/valid email/i)
    expect(errorMessage).toBeInTheDocument()
  })

  test('handles successful login', async () => {
    api.authAPI.login.mockResolvedValue({
      data: {
        token: 'mock-token',
        user: { id: 1, email: 'test@test.com', role: 'citizen', name: 'Test User' },
      },
    })

    renderWithRouter(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText(/email/i)
    const passwordInput = screen.getByPlaceholderText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    fireEvent.change(emailInput, { target: { value: 'test@test.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(api.authAPI.login).toHaveBeenCalledWith('test@test.com', 'password123')
    })
  })

  test('displays error on failed login', async () => {
    api.authAPI.login.mockRejectedValue({
      response: { data: { error: 'Invalid credentials' } },
    })

    renderWithRouter(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText(/email/i)
    const passwordInput = screen.getByPlaceholderText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    fireEvent.change(emailInput, { target: { value: 'test@test.com' } })
    fireEvent.change(passwordInput, { target: { value: 'wrongpass' } })
    fireEvent.click(submitButton)

    const errorMessage = await screen.findByText(/invalid credentials/i)
    expect(errorMessage).toBeInTheDocument()
  })
})
