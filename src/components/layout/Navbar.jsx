import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  Mail,
  Menu,
  X,
  Sparkles,
  Zap,
  ArrowRight,
  ChevronRight
} from 'lucide-react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Features', href: '#features', icon: Sparkles },
    { label: 'How It Works', href: '#how-it-works', icon: Zap }
  ]

  const handleLogin = () => {
    navigate('/login')
  }

  const handleSignup = () => {
    navigate('/signup')
  }

  const handleDashboardClick = () => {
    if (user) {
      navigate('/dashboard')
    } else {
      navigate('/login')
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white/95 backdrop-blur-sm'} border-b border-gray-200`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">EmailGenie</h1>
                <p className="text-xs text-gray-600 hidden sm:block group-hover:text-blue-500 transition-colors">AI Email Platform</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-all duration-200 group"
                  >
                    <Icon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    {link.label}
                  </a>
                )
              })}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <button
                  onClick={handleDashboardClick}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm font-medium flex items-center group shadow-md hover:shadow-lg"
                >
                  Dashboard
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <>
                  <button 
                    onClick={handleLogin}
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium px-4 py-2"
                  >
                    Login
                  </button>
                  <button 
                    onClick={handleSignup}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm font-medium flex items-center group shadow-md hover:shadow-lg"
                  >
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white rounded-lg mt-2 border border-gray-200 shadow-lg">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center px-4 py-3 text-base text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors group"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                      {link.label}
                      <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-blue-500 transition-colors" />
                    </a>
                  )
                })}
                <div className="pt-2 border-t border-gray-200 space-y-2">
                  {user ? (
                    <button
                      onClick={() => {
                        handleDashboardClick()
                        setIsMenuOpen(false)
                      }}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm font-medium w-full flex items-center justify-center group shadow-md"
                    >
                      Go to Dashboard
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          handleLogin()
                          setIsMenuOpen(false)
                        }}
                        className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium w-full px-6 py-3 rounded-lg hover:bg-gray-50"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => {
                          handleSignup()
                          setIsMenuOpen(false)
                        }}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm font-medium w-full flex items-center justify-center group shadow-md"
                      >
                        Get Started Free
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar