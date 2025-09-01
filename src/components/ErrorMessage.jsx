import React from 'react'
import { AlertCircle, X } from 'lucide-react'

const ErrorMessage = ({ 
  message = 'An error occurred', 
  details = null, 
  onDismiss = null,
  className = ''
}) => {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertCircle className="w-5 h-5 text-red-500" />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-red-800">{message}</h3>
          {details && (
            <div className="mt-1 text-sm text-red-700">
              {details}
            </div>
          )}
        </div>
        {onDismiss && (
          <button
            type="button"
            className="ml-auto -mx-1.5 -my-1.5 bg-red-50 text-red-500 rounded-lg p-1.5 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-600"
            onClick={onDismiss}
          >
            <span className="sr-only">Dismiss</span>
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorMessage

