import React from 'react'
import { Camera, Bell, User } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="bg-surface border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Camera className="w-8 h-8 text-primary-500" />
          <h1 className="text-2xl font-bold text-text">ClaimSnap AI</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-md">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-md">
            <User className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium">Demo User</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar