import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Upload, 
  Images, 
  FileText, 
  Settings,
  CreditCard 
} from 'lucide-react'

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/upload', icon: Upload, label: 'Upload Photos' },
    { to: '/photos', icon: Images, label: 'Photo Library' },
    { to: '/claims', icon: FileText, label: 'Claims' },
  ]

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-surface border-r border-gray-200 p-4">
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600 border border-primary-200'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="mt-8 pt-8 border-t border-gray-200">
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
    </aside>
  )
}

export default Sidebar