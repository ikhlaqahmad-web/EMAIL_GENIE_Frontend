import React, { useState } from 'react'

const Tooltip = ({ children, text, position = 'bottom' }) => {
  const [visible, setVisible] = useState(false)

  const positionClasses = {
    top: 'bottom-full mb-2',
    bottom: 'top-full mt-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2'
  }

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="inline-block"
      >
        {children}
      </div>
      {visible && (
        <div
          className={`absolute ${positionClasses[position]} z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-lg whitespace-nowrap`}
        >
          {text}
          <div
            className={`absolute w-2 h-2 bg-gray-900 transform rotate-45 ${
              position === 'top'
                ? 'top-full -translate-y-1'
                : position === 'bottom'
                ? 'bottom-full translate-y-1'
                : position === 'left'
                ? 'left-full -translate-x-1'
                : 'right-full translate-x-1'
            }`}
          />
        </div>
      )}
    </div>
  )
}

export default Tooltip