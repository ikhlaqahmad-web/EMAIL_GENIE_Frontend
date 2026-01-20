import React, { useEffect } from 'react'

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const typeConfig = {
    success: {
      bg: 'bg-green-500/20 border-green-500/30',
      icon: '✅'
    },
    error: {
      bg: 'bg-red-500/20 border-red-500/30',
      icon: '❌'
    },
    warning: {
      bg: 'bg-yellow-500/20 border-yellow-500/30',
      icon: '⚠️'
    },
    info: {
      bg: 'bg-blue-500/20 border-blue-500/30',
      icon: 'ℹ️'
    }
  }

  return (
    <div
      className={`p-4 rounded-lg border backdrop-blur-sm animate-slide-in ${typeConfig[type].bg}`}
    >
      <div className="flex items-center space-x-3">
        <span>{typeConfig[type].icon}</span>
        <span className="text-white text-sm">{message}</span>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white ml-2"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default Toast