import React from 'react'
import { CheckCircle, X } from 'lucide-react'

const SuccessMessage = ({ 
  message = 'Operation completed successfully', 
  details = null, 
  onDismiss = null,
  className = ''
}) => {
  return (
    <div className={`bg-green-50 border border-green-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <CheckCircle className="w-5 h-5 text-green-500" />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-green-800">{message}</h3>
          {details && (
            <div className="mt-1 text-sm text-green-700">
              {details}
            </div>
          )}
        </div>
        {onDismiss && (
          <button
            type="button"
            className="ml-auto -mx-1.5 -my-1.5 bg-green-50 text-green-500 rounded-lg p-1.5 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600"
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

export default SuccessMessage

