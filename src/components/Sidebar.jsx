import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Upload, 
  Images, 
  FileText, 
  Settings,
  CreditCard,
  X,
  HelpCircle,
  Camera
} from 'lucide-react'

const Sidebar = ({ isOpen, isMobile, onClose }) => {
  const location = useLocation()
  
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/upload', icon: Upload, label: 'Upload Photos' },
    { to: '/photos', icon: Images, label: 'Photo Library' },
    { to: '/claims', icon: FileText, label: 'Claims' },
    { to: '/settings', icon: Settings, label: 'Settings' },
    { to: '/help', icon: HelpCircle, label: 'Help & Support' },
  ]

  // Handle navigation click on mobile - close sidebar after navigation
  const handleNavClick = () => {
    if (isMobile) {
      onClose()
    }
  }

  // Determine sidebar classes based on mobile/desktop and open/closed state
  const sidebarClasses = isMobile
    ? `fixed inset-y-0 left-0 z-30 w-72 bg-surface border-r border-gray-200 p-4 transform transition-transform duration-300 ease-in-out sidebar ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`
    : 'fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-surface border-r border-gray-200 p-4 hidden lg:block sidebar'

  return (
    <aside className={sidebarClasses}>
      {/* Mobile header with close button */}
      {isMobile && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <Camera className="w-5 h-5 text-primary-600" />
            </div>
            <h2 className="text-lg font-bold text-text">ClaimSnap AI</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to
          
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-600 border border-primary-200'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
      
      {/* Subscription card */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CreditCard className="w-5 h-5 text-primary-600" />
            <span className="font-medium text-primary-600">Pro Plan</span>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Unlimited uploads & AI analysis
          </p>
          <button className="w-full btn-primary text-sm py-2">
            Upgrade to Pro
          </button>
        </div>
      </div>
      
      {/* Version info */}
      <div className="mt-6 text-xs text-gray-400 text-center">
        <p>ClaimSnap AI v1.0.0</p>
      </div>
    </aside>
  )
}

export default Sidebar
