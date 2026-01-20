// web_app/src/context/ToastContext.jsx
import React, { createContext, useState, useContext, useCallback, useMemo } from 'react'
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Info, 
  X 
} from 'lucide-react'

const ToastContext = createContext(null)

const Toast = ({ id, message, type, onClose }) => {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-400" />,
    error: <XCircle className="w-5 h-5 text-red-400" />,
    warning: <AlertCircle className="w-5 h-5 text-yellow-400" />,
    info: <Info className="w-5 h-5 text-blue-400" />
  }

  const backgrounds = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200'
  }

  const textColors = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800'
  }

  return (
    <div
      className={`flex items-center p-4 mb-3 rounded-lg border ${backgrounds[type]} animate-slideIn`}
      role="alert"
    >
      <div className="flex-shrink-0 mr-3">
        {icons[type]}
      </div>
      <div className={`flex-1 text-sm font-medium ${textColors[type]}`}>
        {message}
      </div>
      <button
        type="button"
        onClick={() => onClose(id)}
        className="ml-4 flex-shrink-0 inline-flex text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 rounded-full p-1"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random()
    
    setToasts(prev => [
      ...prev,
      { id, message, type, duration }
    ])

    // Auto-dismiss after duration
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, duration)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  // Helper methods for common toast types
  const showSuccess = useCallback((message, duration = 5000) => {
    showToast(message, 'success', duration)
  }, [showToast])

  const showError = useCallback((message, duration = 5000) => {
    showToast(message, 'error', duration)
  }, [showToast])

  const showWarning = useCallback((message, duration = 5000) => {
    showToast(message, 'warning', duration)
  }, [showToast])

  const showInfo = useCallback((message, duration = 5000) => {
    showToast(message, 'info', duration)
  }, [showToast])

  const clearAllToasts = useCallback(() => {
    setToasts([])
  }, [])

  const contextValue = useMemo(() => ({
    showToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    clearAllToasts
  }), [showToast, showSuccess, showError, showWarning, showInfo, clearAllToasts])

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div className="fixed inset-0 z-50 pointer-events-none">
        <div className="absolute top-4 right-4 w-96 max-w-full pointer-events-auto">
          {toasts.map(toast => (
            <Toast
              key={toast.id}
              id={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={removeToast}
            />
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

// Add CSS for animations (add to your global CSS)
// @keyframes slideIn {
//   from {
//     transform: translateX(100%);
//     opacity: 0;
//   }
//   to {
//     transform: translateX(0);
//     opacity: 1;
//   }
// }
// 
// .animate-slideIn {
//   animation: slideIn 0.3s ease-out;
// }