import React, { useState } from 'react'
import { Camera, Bell, User, Menu, X, LogOut, Settings, HelpCircle } from 'lucide-react'

const Navbar = ({ onMenuClick, isMobile }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen)
    if (notificationsOpen) setNotificationsOpen(false)
  }

  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen)
    if (userMenuOpen) setUserMenuOpen(false)
  }

  return (
    <nav className="bg-surface border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {isMobile && (
            <button 
              onClick={onMenuClick}
              className="mr-3 p-2 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          )}
          
          <div className="flex items-center space-x-2 md:space-x-3">
            <Camera className="w-7 h-7 md:w-8 md:h-8 text-primary-500" />
            <h1 className="text-xl md:text-2xl font-bold text-text">ClaimSnap AI</h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 md:space-x-4">
          {/* Notifications */}
          <div className="relative">
            <button 
              className="p-2 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              onClick={toggleNotifications}
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-0 right-0 block w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            {/* Notifications dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-3 border-b border-gray-200">
                  <h3 className="font-medium text-gray-900">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
                    <p className="text-sm font-medium text-gray-900">AI analysis complete</p>
                    <p className="text-xs text-gray-500 mt-1">5 photos have been analyzed and tagged</p>
                    <p className="text-xs text-gray-400 mt-1">2 minutes ago</p>
                  </div>
                  <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
                    <p className="text-sm font-medium text-gray-900">New claim created</p>
                    <p className="text-xs text-gray-500 mt-1">Claim #CLM-12345 has been created</p>
                    <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                  </div>
                </div>
                <div className="p-2 text-center border-t border-gray-200">
                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* User menu */}
          <div className="relative">
            <button 
              className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              onClick={toggleUserMenu}
            >
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium hidden md:inline">Demo User</span>
            </button>
            
            {/* User dropdown */}
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-3 border-b border-gray-200">
                  <p className="font-medium text-gray-900">Demo User</p>
                  <p className="text-xs text-gray-500">demo@example.com</p>
                </div>
                <div className="py-1">
                  <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <Settings className="w-4 h-4" />
                    <span>Account Settings</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                    <HelpCircle className="w-4 h-4" />
                    <span>Help & Support</span>
                  </button>
                </div>
                <div className="py-1 border-t border-gray-200">
                  <button className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
