import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from || '/dashboard'

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      showToast('Please fill in all fields', 'error')
      return
    }

    const result = await login(formData.email, formData.password)

    if (result.success) {
      showToast('Successfully logged in!', 'success')
      navigate(from)
    } else {
      showToast(result.error || 'Invalid credentials', 'error')
    }
  }

  const handleGoogleLogin = () => {
    showToast('Google login feature coming soon!', 'info')
  }

  const handleMicrosoftLogin = () => {
    showToast('Microsoft login feature coming soon!', 'info')
  }

  const handleBackClick = () => {
    navigate(-1)
  }

  return (
    <div className="h-screen bg-white flex items-center justify-center p-4 overflow-hidden">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white backdrop-blur-sm rounded-2xl border border-gray-200 shadow-2xl max-h-[90vh]">
        {/* Left Side - Welcome Section */}
        <div className="md:w-2/5 bg-gray-50 p-6 flex flex-col justify-center border-r border-gray-200 relative">
          {/* Back Button */}
          <button
            onClick={handleBackClick}
            className="absolute top-5 left-5 inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors group bg-white backdrop-blur-sm rounded-lg px-3 py-1.5 border border-gray-300 hover:border-blue-600"
          >
            <svg 
              className="w-4 h-4 mr-2 group-hover:-translate-x-0.5 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium">Back</span>
          </button>

          <div className="mt-6 flex flex-col items-center text-center">
           {/* Centered Email Logo */}
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mb-4 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
              Welcome Back to EmailGenie
            </h1>
            <p className="text-gray-600 text-xs">
              Sign in to access your AI-powered email workspace
            </p>
          </div>

          <div className="space-y-4 mt-6">
            <div className="flex items-start space-x-3">
              <div className="w-5 h-5 rounded-md bg-green-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-medium text-xs">Smart Inbox Management</p>
                <p className="text-gray-600 text-xs">AI-powered email sorting</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-medium text-xs">Real-time Collaboration</p>
                <p className="text-gray-600 text-xs">Work with your team seamlessly</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-medium text-xs">Advanced Security</p>
                <p className="text-gray-600 text-xs">End-to-end encryption</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form Section */}
        <div className="md:w-3/5 p-6 overflow-y-auto">
          <div className="text-center mb-4">
            <h2 className="text-lg font-bold text-gray-900 mb-1">Sign In to Your Account</h2>
            <p className="text-gray-600 text-xs">Access your AI-powered email dashboard</p>
          </div>

          {/* Social Login Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <button
              onClick={handleGoogleLogin}
              className="flex-1 flex items-center justify-center px-3 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-xs font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:border-blue-600"
            >
              <div className="w-4 h-4 mr-2">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
              Continue with Google
            </button>

            <button
              onClick={handleMicrosoftLogin}
              className="flex-1 flex items-center justify-center px-3 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-gray-900 text-xs font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:border-blue-600"
            >
              <div className="w-4 h-4 mr-2">
                <svg viewBox="0 0 23 23" className="w-full h-full">
                  <path fill="#f35325" d="M1 1h10v10H1z" />
                  <path fill="#81bc06" d="M12 1h10v10H12z" />
                  <path fill="#05a6f0" d="M1 12h10v10H1z" />
                  <path fill="#ffba08" d="M12 12h10v10H12z" />
                </svg>
              </div>
              Continue with Microsoft
            </button>
          </div>

          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-2 text-gray-500 text-xs font-medium">OR SIGN IN WITH EMAIL</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-transparent transition-all text-xs"
                placeholder="you@company.com"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-gray-700">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-transparent transition-all pr-8 text-xs"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-900 transition-colors text-xs"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="rememberMe"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-3.5 h-3.5 rounded bg-white border-gray-300 text-blue-600 focus:ring-1 focus:ring-blue-600"
                />
                <label htmlFor="rememberMe" className="ml-1.5 text-xs text-gray-600">
                  Remember me for 30 days
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] mt-1 text-sm"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Create account for free
              </Link>
            </p>
          </div>

          <div className="mt-3 text-center">
            <p className="text-xs text-gray-500">
              By signing in, you agree to our{' '}
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Terms
              </a>{' '}
              and{' '}
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login