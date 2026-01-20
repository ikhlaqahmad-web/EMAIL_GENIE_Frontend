import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    const strength = calculatePasswordStrength(formData.password)
    setPasswordStrength(strength)
  }, [formData.password])

  const calculatePasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password)) strength += 25
    if (/[^A-Za-z0-9]/.test(password)) strength += 25
    return strength
  }

  const getStrengthColor = (strength) => {
    if (strength < 50) return 'bg-red-500'
    if (strength < 75) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match!', 'error')
      return
    }

    if (!formData.acceptTerms) {
      showToast('Please accept the terms and conditions', 'error')
      return
    }

    if (passwordStrength < 75) {
      showToast('Please choose a stronger password', 'warning')
      return
    }

    const result = await login(formData.email, formData.password)

    if (result.success) {
      showToast('Account created successfully!', 'success')
      navigate('/dashboard')
    } else {
      showToast('Signup failed. Please try again.', 'error')
    }
  }

  const handleGoogleSignup = () => {
    showToast('Google signup feature coming soon!', 'info')
  }

  const handleMicrosoftSignup = () => {
    showToast('Microsoft signup feature coming soon!', 'info')
  }

  const handleBackClick = () => {
    navigate(-1)
  }

  return (
    <div className="h-screen bg-white flex items-center justify-center p-4 overflow-hidden">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white backdrop-blur-sm rounded-2xl border border-gray-200 shadow-2xl max-h-[90vh]">
        {/* Left Side - Welcome Section with Back Button */}
        <div className="md:w-2/5 bg-gray-50 p-6 flex flex-col justify-center border-r border-gray-200 relative">
          {/* Back Button in Sidebar */}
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
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mb-4 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
              Join Our AI Email Platform
            </h1>
            <p className="text-gray-600 text-xs">
              Create your account to experience the future of email communication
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
                <p className="text-gray-900 font-medium text-xs">AI-Powered Writing</p>
                <p className="text-gray-600 text-xs">Smart suggestions and auto-complete</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-medium text-xs">Secure & Encrypted</p>
                <p className="text-gray-600 text-xs">Enterprise-grade security</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-medium text-xs">Advanced Analytics</p>
                <p className="text-gray-600 text-xs">Track performance and engagement</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form Section */}
        <div className="md:w-3/5 p-6 overflow-y-auto">
          <div className="text-center mb-4">
            <h2 className="text-lg font-bold text-gray-900 mb-1">Create Account</h2>
            <p className="text-gray-600 text-xs">Start your AI-powered email journey</p>
          </div>

          {/* Social Signup Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <button
              onClick={handleGoogleSignup}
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
              onClick={handleMicrosoftSignup}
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
            <span className="px-2 text-gray-500 text-xs font-medium">OR SIGN UP WITH EMAIL</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-transparent transition-all text-xs"
                  placeholder="Name here"
                  required
                />
              </div>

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
                  placeholder=".........@gmail.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Password
                  </label>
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
                  {formData.password && (
                    <div className="mt-1.5">
                      <div className="flex justify-between text-xs text-gray-600 mb-0.5">
                        <span>Password Strength</span>
                        <span>{passwordStrength}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1">
                        <div
                          className={`h-1 rounded-full transition-all duration-300 ${getStrengthColor(
                            passwordStrength
                          )}`}
                          style={{ width: `${passwordStrength}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 bg-white border rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-transparent transition-all pr-8 text-xs ${
                        formData.confirmPassword &&
                        formData.password !== formData.confirmPassword
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-900 transition-colors text-xs"
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {formData.confirmPassword &&
                    formData.password !== formData.confirmPassword && (
                      <p className="text-red-500 text-xs mt-0.5">
                        Passwords do not match
                      </p>
                    )}
                </div>
              </div>
            </div>

            {formData.password && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs text-gray-600">
                <div className={`flex items-center ${formData.password.length >= 8 ? 'text-green-600' : ''}`}>
                  <span className="mr-1 text-xs">•</span> 8+ chars
                </div>
                <div className={`flex items-center ${/[A-Z]/.test(formData.password) ? 'text-green-600' : ''}`}>
                  <span className="mr-1 text-xs">•</span> Uppercase
                </div>
                <div className={`flex items-center ${/[0-9]/.test(formData.password) ? 'text-green-600' : ''}`}>
                  <span className="mr-1 text-xs">•</span> Number
                </div>
                <div className={`flex items-center ${/[^A-Za-z0-9]/.test(formData.password) ? 'text-green-600' : ''}`}>
                  <span className="mr-1 text-xs">•</span> Special char
                </div>
              </div>
            )}

            <div className="flex items-start pt-1">
              <input
                type="checkbox"
                id="terms"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                className="w-3.5 h-3.5 mt-0.5 rounded bg-white border-gray-300 text-blue-600 focus:ring-1 focus:ring-blue-600 flex-shrink-0"
              />
              <label htmlFor="terms" className="ml-1.5 text-xs text-gray-600 leading-relaxed">
                I agree to the{' '}
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-700 transition-colors font-medium"
                >
                  Terms
                </a>{' '}
                and{' '}
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-700 transition-colors font-medium"
                >
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] mt-1 text-sm"
            >
              Create Account
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Sign in here
              </Link>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Your data is encrypted and secure. We never share your information.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup