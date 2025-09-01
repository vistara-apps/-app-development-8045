import React from 'react'
import { useAccessibility } from '../components/AccessibilityProvider'
import { 
  Eye, 
  Zap, 
  Monitor, 
  Moon, 
  Sun, 
  Type, 
  Move, 
  Bell, 
  Shield, 
  Lock,
  Check
} from 'lucide-react'

const Settings = () => {
  const { 
    highContrast, 
    largeText, 
    reducedMotion,
    toggleHighContrast,
    toggleLargeText,
    toggleReducedMotion
  } = useAccessibility()

  // Setting sections
  const accessibilitySettings = [
    {
      id: 'high-contrast',
      title: 'High Contrast Mode',
      description: 'Increase contrast for better readability',
      icon: Eye,
      enabled: highContrast,
      toggle: toggleHighContrast
    },
    {
      id: 'large-text',
      title: 'Large Text',
      description: 'Increase text size for better readability',
      icon: Type,
      enabled: largeText,
      toggle: toggleLargeText
    },
    {
      id: 'reduced-motion',
      title: 'Reduced Motion',
      description: 'Minimize animations and transitions',
      icon: Move,
      enabled: reducedMotion,
      toggle: toggleReducedMotion
    }
  ]

  const appearanceSettings = [
    {
      id: 'theme',
      title: 'Theme',
      description: 'Choose between light, dark, or system theme',
      icon: Moon,
      options: [
        { id: 'light', label: 'Light', icon: Sun },
        { id: 'dark', label: 'Dark', icon: Moon },
        { id: 'system', label: 'System', icon: Monitor, selected: true }
      ]
    }
  ]

  const notificationSettings = [
    {
      id: 'email-notifications',
      title: 'Email Notifications',
      description: 'Receive email notifications for important updates',
      icon: Bell,
      enabled: true,
      toggle: () => {}
    }
  ]

  const securitySettings = [
    {
      id: 'two-factor',
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      icon: Shield,
      enabled: false,
      toggle: () => {}
    },
    {
      id: 'password',
      title: 'Change Password',
      description: 'Update your account password',
      icon: Lock,
      action: () => {}
    }
  ]

  // Toggle switch component
  const ToggleSwitch = ({ enabled, onChange, label }) => (
    <button
      className={`relative inline-flex h-6 w-11 items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
        enabled ? 'bg-primary-500' : 'bg-gray-300'
      }`}
      onClick={onChange}
      role="switch"
      aria-checked={enabled}
      aria-label={label}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )

  // Setting card component
  const SettingCard = ({ setting }) => (
    <div className="bg-surface rounded-lg border border-gray-200 p-4 hover:border-gray-300 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-50 rounded-lg">
            <setting.icon className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{setting.title}</h3>
            <p className="text-sm text-gray-600">{setting.description}</p>
          </div>
        </div>
        
        {setting.toggle && (
          <ToggleSwitch 
            enabled={setting.enabled} 
            onChange={setting.toggle}
            label={`Toggle ${setting.title}`}
          />
        )}
        
        {setting.action && (
          <button 
            className="btn-secondary text-sm py-2 px-4"
            onClick={setting.action}
          >
            Change
          </button>
        )}
        
        {setting.options && (
          <div className="flex space-x-2">
            {setting.options.map(option => (
              <button
                key={option.id}
                className={`p-2 rounded-md flex items-center justify-center ${
                  option.selected 
                    ? 'bg-primary-50 text-primary-600 border border-primary-200' 
                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
                aria-label={option.label}
                title={option.label}
              >
                <option.icon className="w-5 h-5" />
                {option.selected && (
                  <span className="sr-only">Selected</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-text mb-2">Settings</h1>
        <p className="text-base leading-7 text-gray-600">
          Customize your ClaimSnap AI experience
        </p>
      </div>
      
      {/* Accessibility Settings */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Eye className="w-5 h-5 mr-2" />
          Accessibility
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {accessibilitySettings.map(setting => (
            <SettingCard key={setting.id} setting={setting} />
          ))}
        </div>
      </div>
      
      {/* Appearance Settings */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Monitor className="w-5 h-5 mr-2" />
          Appearance
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {appearanceSettings.map(setting => (
            <SettingCard key={setting.id} setting={setting} />
          ))}
        </div>
      </div>
      
      {/* Notification Settings */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Bell className="w-5 h-5 mr-2" />
          Notifications
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {notificationSettings.map(setting => (
            <SettingCard key={setting.id} setting={setting} />
          ))}
        </div>
      </div>
      
      {/* Security Settings */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Security
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {securitySettings.map(setting => (
            <SettingCard key={setting.id} setting={setting} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Settings

