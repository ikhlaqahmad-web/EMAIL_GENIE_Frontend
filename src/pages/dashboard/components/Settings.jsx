// web_app/src/pages/dashboard/Settings.jsx
import React, { useState, useEffect } from 'react'
import { useAuth } from "../../../context/AuthContext"
import {
  User,
  Shield,
  Bell,
  Link2,
  CreditCard,
  Settings as SettingsIcon,
  Mail,
  Key,
  Smartphone,
  Globe,
  Server,
  Save,
  Upload,
  CheckCircle,
  XCircle,
  ToggleLeft,
  ToggleRight,
  HelpCircle,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Trash2,
  Download,
  Calendar,
  Moon,
  Palette,
  Languages,
  Volume2,
  X,
  ChevronRight,
  ExternalLink,
  Database,
  Activity,
  Code,
  Zap,
  RefreshCw
} from 'lucide-react'

const Settings = ({ onClose, showFullscreen = false }) => {
  const { user, updateUserProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    aiSuggestions: true,
    weeklyReports: false,
    marketing: false,
    securityAlerts: true,
    teamActivity: true
  })
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: '30'
  })
  const [isFullscreen, setIsFullscreen] = useState(showFullscreen)

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, color: 'text-blue-600' },
    { id: 'account', label: 'Account', icon: Shield, color: 'text-green-600' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'text-amber-600' },
    { id: 'integrations', label: 'Integrations', icon: Link2, color: 'text-purple-600' },
    { id: 'billing', label: 'Billing', icon: CreditCard, color: 'text-red-600' },
    { id: 'security', label: 'Security', icon: ShieldCheck, color: 'text-red-500' },
    { id: 'appearance', label: 'Appearance', icon: Palette, color: 'text-pink-600' },
    { id: 'advanced', label: 'Advanced', icon: Code, color: 'text-gray-600' }
  ]

  const integrations = [
    { name: 'Gmail', icon: Mail, connected: true, color: 'text-red-500', lastSync: 'Just now' },
    { name: 'Outlook', icon: Globe, connected: false, color: 'text-blue-600', lastSync: 'Never' },
    { name: 'Yahoo Mail', icon: Mail, connected: false, color: 'text-purple-600', lastSync: 'Never' },
    { name: 'Custom IMAP', icon: Server, connected: false, color: 'text-blue-600', lastSync: 'Never' },
    { name: 'Google Calendar', icon: Calendar, connected: false, color: 'text-green-600', lastSync: 'Never' }
  ]

  const handleToggle = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleSecurityToggle = (key) => {
    setSecurity(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleSaveProfile = () => {
    console.log('Profile saved')
    // Show success feedback
    const saveBtn = document.querySelector('.save-profile-btn')
    if (saveBtn) {
      saveBtn.innerHTML = '<div class="flex items-center gap-2"><CheckCircle className="w-4 h-4" />Saved</div>'
      setTimeout(() => {
        saveBtn.innerHTML = '<div class="flex items-center gap-2"><Save className="w-4 h-4" />Save Changes</div>'
      }, 2000)
    }
  }

  // Fullscreen mode
  if (isFullscreen) {
    return (
      <div className="fixed inset-0 bg-white z-50">
        <div className="max-w-7xl mx-auto h-screen flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <SettingsIcon className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 border-r border-gray-200 bg-gray-50 overflow-y-auto p-4">
              <div className="mb-6">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                {tabs.map(tab => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all ${isActive
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? tab.color : 'text-gray-600'}`} />
                      <span className="text-sm font-medium">{tab.label}</span>
                      {isActive && <ChevronRight className="w-4 h-4 ml-auto text-blue-600" />}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <SettingsContent
                activeTab={activeTab}
                user={user}
                notifications={notifications}
                security={security}
                integrations={integrations}
                handleToggle={handleToggle}
                handleSecurityToggle={handleSecurityToggle}
                handleSaveProfile={handleSaveProfile}
                setActiveTab={setActiveTab}
                tabs={tabs}
                onClose={onClose}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Slide-in modal mode (default)
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      {/* Settings Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white z-50 shadow-2xl animate-slideInRight">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <SettingsIcon className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Settings</h1>
                <p className="text-xs text-gray-500">Manage your account preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsFullscreen(true)}
                className="p-2 hover:bg-gray-100 rounded-lg"
                title="Open in fullscreen"
              >
                <ExternalLink className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Tab Navigation */}
            <div className="w-48 border-r border-gray-200 bg-gray-50 overflow-y-auto p-3">
              <div className="mb-4 p-2 rounded-lg bg-white border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">{user?.name}</p>
                    <p className="text-xs text-gray-500 truncate">Account</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>Verified</span>
                </div>
              </div>

              <div className="space-y-1">
                {tabs.map(tab => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm transition-all ${isActive
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? tab.color : 'text-gray-600'}`} />
                      <span className="flex-1 text-left">{tab.label}</span>
                      {isActive && <ChevronRight className="w-3 h-3 text-blue-600" />}
                    </button>
                  )
                })}
              </div>

              {/* Quick Actions */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="text-xs font-semibold text-gray-700 mb-2 px-1">Quick Actions</h3>
                <div className="space-y-1">
                  <button className="flex items-center gap-2 w-full px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded">
                    <HelpCircle className="w-3 h-3" />
                    Help Center
                  </button>
                  <button className="flex items-center gap-2 w-full px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded">
                    <Download className="w-3 h-3" />
                    Export Data
                  </button>
                  <button className="flex items-center gap-2 w-full px-2 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-3 h-3" />
                    Delete Account
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-4">
              <SettingsContent
                activeTab={activeTab}
                user={user}
                notifications={notifications}
                security={security}
                integrations={integrations}
                handleToggle={handleToggle}
                handleSecurityToggle={handleSecurityToggle}
                handleSaveProfile={handleSaveProfile}
                setActiveTab={setActiveTab}
                tabs={tabs}
                onClose={onClose}
                isCompact={true}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// Settings Content Component
const SettingsContent = ({
  activeTab,
  user,
  notifications,
  security,
  integrations,
  handleToggle,
  handleSecurityToggle,
  handleSaveProfile,
  setActiveTab,
  tabs,
  onClose,
  isCompact = false
}) => {
  return (
    <div className={`${isCompact ? 'space-y-4' : 'space-y-6'}`}>
      {activeTab === 'profile' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
              <p className="text-sm text-gray-500">Manage your personal information</p>
            </div>
            <button
              onClick={handleSaveProfile}
              className="save-profile-btn flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
                <span className="text-2xl text-white font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs text-gray-700">
                  <Upload className="w-3 h-3" />
                  Upload
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs text-red-600">
                  <Trash2 className="w-3 h-3" />
                  Remove
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Tell us about yourself..."
                  defaultValue="AI email assistant enthusiast"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'integrations' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Email Integrations</h2>
            <p className="text-sm text-gray-500">Connect your email accounts</p>
          </div>

          <div className="space-y-2">
            {integrations.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${service.connected ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                        <Icon className={`w-5 h-5 ${service.color}`} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{service.name}</div>
                        <div className="text-xs text-gray-500">
                          {service.connected ? `Last sync: ${service.lastSync}` : 'Not connected'}
                        </div>
                      </div>
                    </div>
                    <button className={`px-3 py-1 rounded text-sm font-medium ${service.connected
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}>
                      {service.connected ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
            <div className="flex items-center gap-2 mb-1">
              <Server className="w-4 h-4 text-blue-600" />
              <h4 className="text-sm font-medium text-gray-900">Custom IMAP/SMTP</h4>
            </div>
            <p className="text-xs text-gray-600 mb-2">
              Configure custom email server settings for advanced users
            </p>
            <button className="text-xs text-blue-600 hover:text-blue-700">
              Configure settings →
            </button>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
            <p className="text-sm text-gray-500">Manage how you receive alerts</p>
          </div>

          <div className="space-y-2">
            {Object.entries(notifications).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                  <div className="text-xs text-gray-500">
                    Receive {key.replace(/([A-Z])/g, ' $1').toLowerCase()} notifications
                  </div>
                </div>
                <button
                  onClick={() => handleToggle(key)}
                  className="relative"
                >
                  {value ? (
                    <ToggleRight className="w-10 h-5 text-blue-600" />
                  ) : (
                    <ToggleLeft className="w-10 h-5 text-gray-400" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Security</h2>
            <p className="text-sm text-gray-500">Manage account security settings</p>
          </div>

          <div className="space-y-3">
            {/* 2FA Card */}
            <div className="p-3 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-semibold text-gray-900">Two-Factor Authentication</h3>
              </div>
              <p className="text-xs text-gray-600 mb-3">
                Add an extra layer of security to your account
              </p>
              <button
                onClick={() => handleSecurityToggle('twoFactorAuth')}
                className={`px-3 py-1.5 rounded text-sm font-medium ${security.twoFactorAuth
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
              >
                {security.twoFactorAuth ? 'Disable 2FA' : 'Enable 2FA'}
              </button>
            </div>

            {/* Session Timeout */}
            <div className="p-3 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">Session Timeout</span>
                </div>
                <select
                  value={security.sessionTimeout}
                  onChange={(e) => handleSecurityToggle({ target: { value: e.target.value } })}
                  className="text-sm border border-gray-300 rounded px-2 py-1"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="240">4 hours</option>
                </select>
              </div>
              <p className="text-xs text-gray-500">
                Automatically log out after period of inactivity
              </p>
            </div>

            {/* Login Alerts */}
            <div className="p-3 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-gray-600" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Login Alerts</div>
                    <div className="text-xs text-gray-500">Get notified of new sign-ins</div>
                  </div>
                </div>
                <button
                  onClick={() => handleSecurityToggle('loginAlerts')}
                  className="relative"
                >
                  {security.loginAlerts ? (
                    <ToggleRight className="w-10 h-5 text-blue-600" />
                  ) : (
                    <ToggleLeft className="w-10 h-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
            <p className="text-sm text-gray-500">Customize the look and feel</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 text-center">
              <div className="w-full h-20 bg-white rounded mb-2 border border-gray-300"></div>
              <span className="text-sm text-gray-900">Light</span>
            </button>
            <button className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 text-center">
              <div className="w-full h-20 bg-gray-900 rounded mb-2 border border-gray-700"></div>
              <span className="text-sm text-gray-900">Dark</span>
            </button>
            <button className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 text-center">
              <div className="w-full h-20 bg-blue-50 rounded mb-2 border border-blue-200"></div>
              <span className="text-sm text-gray-900">Auto</span>
            </button>
            <button className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 text-center">
              <div className="w-full h-20 bg-gradient-to-br from-blue-50 to-indigo-50 rounded mb-2 border border-blue-200"></div>
              <span className="text-sm text-gray-900">Blue</span>
            </button>
          </div>
        </div>
      )}

      {!['profile', 'integrations', 'notifications', 'security', 'appearance'].includes(activeTab) && (
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 mx-auto flex items-center justify-center mb-4">
            {(() => {
              const tab = tabs.find(t => t.id === activeTab)
              const Icon = tab?.icon
              return Icon ? <Icon className="w-8 h-8 text-blue-600" /> : null
            })()}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {tabs.find(t => t.id === activeTab)?.label}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-4">
            This section is coming soon with more features!
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
              View Docs
            </button>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
              Contact Support
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings