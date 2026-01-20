// web_app/src/pages/dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

// Import Compose component
import Compose from './Compose'

// Import all main content components
import InboxContent from './components/InboxContent'
import StarredContent from './components/StarredContent'
import SentContent from './components/SentContent'

// Import overlay components (keep these as overlays)
import Scheduled from './components/Scheduled'
import Drafts from './components/Drafts'
import Archive from './components/Archive'
import Trash from './components/Trash'
import Categories from './components/Categories'
import Analytics from './components/Analytics'
import Team from './components/Team'
import Settings from './components/Settings'

import {
  Mail,
  Clock,
  Search,
  Bell,
  Shield,
  FileText,
  Settings as SettingsIcon,
  MessageSquare,
  Monitor,
  Globe,
  Link2,
  LogOut,
  PenTool,
  BarChart3,
  ChevronRight,
  Server,
  ArrowUpRight,
  Inbox as InboxIcon,
  Send,
  Star,
  TrendingUp,
  Users,
  Zap,
  LayoutDashboard,
  Archive as ArchiveIcon,
  Tag,
  ChevronUp,
  Trash2 as TrashIcon,
  Menu,
  X,
  ChevronDown,
  RefreshCw,
  CheckCircle,
  CheckSquare,
  Paperclip,
  PlusCircle
} from 'lucide-react'

const Dashboard = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const [showMore, setShowMore] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [connectedAccounts, setConnectedAccounts] = useState({
    gmail: false,
    outlook: false
  })

  // State for main content views
  const [activeView, setActiveView] = useState('dashboard') // dashboard, inbox, starred, sent

  // State for overlay components
  const [showCompose, setShowCompose] = useState(false)
  const [showScheduled, setShowScheduled] = useState(false)
  const [showDrafts, setShowDrafts] = useState(false)
  const [showArchive, setShowArchive] = useState(false)
  const [showTrash, setShowTrash] = useState(false)
  const [showCategories, setShowCategories] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [showTeam, setShowTeam] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const isAnyEmailConnected = Object.values(connectedAccounts).some(status => status === true)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showProfileDropdown && !e.target.closest('.profile-dropdown-area')) {
        setShowProfileDropdown(false)
      }
      if (showSettings && !e.target.closest('.settings-dropdown-area')) {
        setShowSettings(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [showProfileDropdown, showSettings])

  // Function to close all overlays
  const closeAllOverlays = () => {
    setShowCompose(false)
    setShowScheduled(false)
    setShowDrafts(false)
    setShowArchive(false)
    setShowTrash(false)
    setShowCategories(false)
    setShowAnalytics(false)
    setShowTeam(false)
    setShowSettings(false)
  }

  // Function to open specific overlay and close others
  const openOverlay = (overlayName) => {
    closeAllOverlays()
    switch (overlayName) {
      case 'compose': setShowCompose(true); break
      case 'scheduled': setShowScheduled(true); break
      case 'drafts': setShowDrafts(true); break
      case 'archive': setShowArchive(true); break
      case 'trash': setShowTrash(true); break
      case 'categories': setShowCategories(true); break
      case 'analytics': setShowAnalytics(true); break
      case 'team': setShowTeam(true); break
      case 'settings': setShowSettings(true); break
    }
  }

  // Function to set active view
  const setView = (viewName) => {
    setActiveView(viewName)
    closeAllOverlays()
    closeMobileSidebar()
  }

  const primaryNavItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      action: () => setView('dashboard')
    },
    {
      icon: InboxIcon,
      label: 'Inbox',
      action: () => setView('inbox')
    },
    {
      icon: Star,
      label: 'Starred',
      action: () => setView('starred')
    },
    {
      icon: Send,
      label: 'Sent',
      action: () => setView('sent')
    },
    {
      icon: Clock,
      label: 'Scheduled',
      action: () => openOverlay('scheduled')
    }
  ]

  const secondaryNavItems = [
    {
      icon: FileText,
      label: 'Drafts',
      action: () => openOverlay('drafts')
    },
    {
      icon: ArchiveIcon,
      label: 'Archive',
      action: () => openOverlay('archive')
    },
    {
      icon: TrashIcon,
      label: 'Trash',
      action: () => openOverlay('trash')
    },
    {
      icon: Tag,
      label: 'Categories',
      action: () => openOverlay('categories')
    },
    {
      icon: BarChart3,
      label: 'Analytics',
      action: () => openOverlay('analytics')
    },
    {
      icon: Users,
      label: 'Team',
      action: () => openOverlay('team')
    },
    { type: 'label', name: 'Work', color: '#2563EB' },
    { type: 'label', name: 'Personal', color: '#d93025' },
    { type: 'label', name: 'Travel', color: '#188038' },
    { type: 'label', name: 'Finances', color: '#f29900' },
    { type: 'label', name: 'Shopping', color: '#a142f4' }
  ]

  const stats = [
    {
      icon: InboxIcon,
      title: 'Total Emails',
      value: isAnyEmailConnected ? '1,842' : '0',
      colorClass: 'text-blue-600',
      bgClass: 'bg-blue-50',
      change: isAnyEmailConnected ? '+12%' : '0%'
    },
    {
      icon: Send,
      title: 'Sent Today',
      value: isAnyEmailConnected ? '36' : '0',
      colorClass: 'text-green-600',
      bgClass: 'bg-green-50',
      change: isAnyEmailConnected ? '+5' : '0'
    },
    {
      icon: Star,
      title: 'Important',
      value: isAnyEmailConnected ? '24' : '0',
      colorClass: 'text-amber-600',
      bgClass: 'bg-amber-50',
      change: isAnyEmailConnected ? '+3' : '0'
    },
    {
      icon: TrendingUp,
      title: 'Productivity',
      value: isAnyEmailConnected ? '87%' : '0%',
      colorClass: 'text-purple-600',
      bgClass: 'bg-purple-50',
      change: isAnyEmailConnected ? '+2%' : '0%'
    }
  ]

  const emailProviders = [
    {
      name: 'Gmail',
      icon: Mail,
      colorClass: 'text-red-600',
      bgClass: 'bg-red-50',
      email: user?.email || 'john.doe@gmail.com',
      connected: connectedAccounts.gmail,
      lastSync: connectedAccounts.gmail ? 'Just now' : 'Never'
    },
    {
      name: 'Outlook',
      icon: Monitor,
      colorClass: 'text-blue-600',
      bgClass: 'bg-blue-50',
      email: 'john.doe@outlook.com',
      connected: connectedAccounts.outlook,
      lastSync: connectedAccounts.outlook ? 'Just now' : 'Never'
    }
  ]

  const quickActions = [
    { icon: PenTool, label: 'Compose', action: () => openOverlay('compose') },
    { icon: BarChart3, label: 'Analytics', action: () => openOverlay('analytics') },
    { icon: SettingsIcon, label: 'Settings', action: () => openOverlay('settings') },
    { icon: Users, label: 'Team', action: () => openOverlay('team') }
  ]

  const profileMenuItems = [
    { icon: Shield, label: 'Privacy & Security', action: () => openOverlay('settings') },
    { icon: FileText, label: 'Account Settings', action: () => openOverlay('settings') },
    { icon: SettingsIcon, label: 'Preferences', action: () => openOverlay('settings') },
    { icon: MessageSquare, label: 'Email Sync', action: () => { } },
    { separator: true },
    { icon: Monitor, label: 'Work Account', action: () => { } },
    { icon: Globe, label: 'Personal Account', action: () => { } },
    { separator: true },
    { icon: LogOut, label: 'Sign Out', action: logout, colorClass: 'text-red-600' }
  ]

  const recentActivity = isAnyEmailConnected ? [
    {
      icon: Mail,
      text: 'New message from Sarah Johnson',
      time: '5 min ago',
      colorClass: 'text-blue-600',
      bgClass: 'bg-blue-50',
      unread: true
    },
    {
      icon: Send,
      text: 'Meeting confirmation sent to team',
      time: '1 hour ago',
      colorClass: 'text-green-600',
      bgClass: 'bg-green-50',
      unread: false
    },
    {
      icon: InboxIcon,
      text: '5 new emails sorted automatically',
      time: '2 hours ago',
      colorClass: 'text-purple-600',
      bgClass: 'bg-purple-50',
      unread: false
    }
  ] : [
    {
      icon: Mail,
      text: 'No recent activity',
      time: 'Connect email to get started',
      colorClass: 'text-gray-600',
      bgClass: 'bg-gray-50',
      unread: false
    }
  ]

  const [notificationCount, setNotificationCount] = useState(3)

  const toggleConnection = (provider) => {
    setConnectedAccounts(prev => ({
      ...prev,
      [provider]: !prev[provider]
    }))
  }

  const closeMobileSidebar = () => {
    setIsMobileOpen(false)
  }

  const rightSidebarItems = [
    { icon: CheckSquare, label: 'Tasks', action: () => alert('Tasks feature coming soon!') },
    { icon: Link2, label: 'Connections', action: () => alert('Connections feature coming soon!') },
    { icon: BarChart3, label: 'Analytics', action: () => openOverlay('analytics') }
  ]

  // Render main content based on active view
  const renderMainContent = () => {
    switch (activeView) {
      case 'inbox':
        return <InboxContent />
      case 'starred':
        return <StarredContent />
      case 'sent':
        return <SentContent />
      case 'dashboard':
      default:
        return (
          <>
            {/* Dashboard Welcome Content */}
            <div className="mb-6">
              <h1 className="text-2xl font-normal text-gray-900 mb-1">
                Welcome back, {user?.name?.split(' ')[0] || 'John'}
              </h1>
              <p className="text-sm text-gray-600">Here's what's happening with your email today</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <div key={i} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <Icon className={`w-5 h-5 ${stat.colorClass}`} />
                      <span className={`text-xs ${isAnyEmailConnected ? 'text-green-600' : 'text-gray-400'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-normal text-gray-900 mb-1">{stat.value}</p>
                    <p className="text-xs text-gray-600">{stat.title}</p>
                  </div>
                )
              })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Connected Accounts */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <Link2 className="w-5 h-5 text-gray-700" />
                    <div>
                      <h2 className="text-base font-medium text-gray-900">Connected Accounts</h2>
                      <p className="text-xs text-gray-600">Manage your email connections</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {emailProviders.map((provider, i) => {
                      const Icon = provider.icon
                      return (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Icon className={`w-5 h-5 ${provider.connected ? provider.colorClass : 'text-gray-400'}`} />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{provider.name}</p>
                              <p className="text-xs text-gray-500">{provider.email}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => toggleConnection(provider.name.toLowerCase())}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${provider.connected
                                ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                              }`}
                          >
                            {provider.connected ? 'Connected' : 'Connect'}
                          </button>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                      onClick={() => alert('Custom IMAP/SMTP setup')}
                    >
                      <Server className="w-4 h-4" />
                      Add custom IMAP/SMTP
                    </button>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-base font-medium text-gray-900 mb-4">Recent Activity</h2>
                  <div className="space-y-2">
                    {recentActivity.map((item, i) => {
                      const Icon = item.icon
                      return (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={() => setView('inbox')}
                        >
                          <Icon className={`w-5 h-5 ${item.colorClass}`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900">{item.text}</p>
                            <p className="text-xs text-gray-500">{item.time}</p>
                          </div>
                          {item.unread && (
                            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-base font-medium text-gray-900 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action, i) => {
                      const Icon = action.icon
                      return (
                        <button
                          key={i}
                          onClick={action.action}
                          className="flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:shadow-sm transition-all"
                        >
                          <Icon className="w-5 h-5 text-gray-700" />
                          <span className="text-xs text-gray-900">{action.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Getting Started */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-base font-medium text-gray-900 mb-4">Getting Started</h3>
                  <div className="space-y-2">
                    {[
                      {
                        text: 'Connect your email account', action: () => {
                          // Focus on connected accounts section
                          const el = document.querySelector('h2')
                          if (el) el.scrollIntoView({ behavior: 'smooth' })
                        }
                      },
                      { text: 'Set up email filters', action: () => openOverlay('categories') },
                      { text: 'Configure preferences', action: () => openOverlay('settings') },
                      { text: 'Invite team members', action: () => openOverlay('team') }
                    ].map((step, i) => (
                      <button
                        key={i}
                        onClick={step.action}
                        className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-left"
                      >
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                        <p className="text-sm text-gray-700 flex-1">{step.text}</p>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upgrade Card */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-5 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5" />
                    <h3 className="font-medium">Upgrade to Pro</h3>
                  </div>
                  <p className="text-sm text-blue-100 mb-4">
                    Unlock advanced features and get priority support
                  </p>
                  <Link
                    to="/upgrade"
                    className="block w-full px-4 py-2 bg-white text-blue-600 rounded-md text-sm font-medium text-center hover:bg-blue-50 transition-colors"
                  >
                    View Plans
                  </Link>
                </div>
              </div>
            </div>
          </>
        )
    }
  }

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
      >
        {isMobileOpen ? (
          <X className="w-5 h-5 text-gray-700" />
        ) : (
          <Menu className="w-5 h-5 text-gray-700" />
        )}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-25 z-40"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Left Sidebar */}
      <div
        className={`
          bg-white h-screen fixed left-0 top-0 flex flex-col z-40 border-r border-gray-200
          transition-all duration-200 ease-in-out
          ${isCollapsed ? 'w-16' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Sidebar Header */}
        <div className="shrink-0 h-16 flex items-center px-3 border-b border-gray-200">
          <div className={`flex items-center gap-3 transition-all duration-200 ${isCollapsed ? 'justify-center w-full' : ''}`}>
            {!isCollapsed && (
              <>
                <button
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Menu className="w-5 h-5 text-gray-600" />
                </button>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-semibold text-gray-900 leading-none">EmailGenie</span>
                    <span className="text-xs text-gray-500">AI Email Platform</span>
                  </div>
                </div>
              </>
            )}
            {isCollapsed && (
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>
        </div>

        {/* Compose Button */}
        <div className="shrink-0 px-2 py-4">
          <button
            onClick={() => openOverlay('compose')}
            className={`flex items-center gap-4 rounded-2xl py-3 shadow-md hover:shadow-lg transition-all ${isCollapsed ? 'justify-center px-3' : 'px-6'
              }`}
            style={{
              backgroundColor: '#c2e7ff',
              boxShadow: '0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)'
            }}
            title={isCollapsed ? 'Compose' : ''}
          >
            <PenTool className="w-5 h-5 text-gray-700" />
            {!isCollapsed && <span className="text-sm font-medium text-gray-800">Compose</span>}
          </button>
        </div>

        {/* Navigation */}
        <div
          className="flex-1 overflow-y-auto py-1"
          onMouseEnter={() => !isMobileOpen && setIsCollapsed(false)}
          onMouseLeave={() => !isMobileOpen && setIsCollapsed(false)}
        >
          <div className="space-y-0.5 px-2">
            {primaryNavItems.map((item, index) => {
              const Icon = item.icon
              const isActive =
                (index === 0 && activeView === 'dashboard') ||
                (index === 1 && activeView === 'inbox') ||
                (index === 2 && activeView === 'starred') ||
                (index === 3 && activeView === 'sent')

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    item.action()
                    closeMobileSidebar()
                  }}
                  className={`flex items-center gap-4 px-4 py-2 rounded-r-full transition-all w-full ${isActive
                      ? 'bg-blue-100 text-gray-900 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                    } ${isCollapsed ? 'justify-center' : ''}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-gray-900' : 'text-gray-600'}`} />
                  {!isCollapsed && <span className="text-sm">{item.label}</span>}
                </button>
              )
            })}
          </div>

          {!isCollapsed && (
            <div className="px-2 py-1">
              <button
                onClick={() => setShowMore(!showMore)}
                className="flex items-center gap-4 w-full px-4 py-2 rounded-r-full text-gray-700 hover:bg-gray-100 transition-colors text-sm"
              >
                {showMore ? (
                  <>
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                    <span>Less</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                    <span>More</span>
                  </>
                )}
              </button>
            </div>
          )}

          {showMore && !isCollapsed && (
            <div className="space-y-0.5 px-2">
              {secondaryNavItems.map((item, index) => {
                if (item.type === 'label') {
                  return (
                    <button
                      key={`label-${item.name}`}
                      className="flex items-center gap-4 w-full px-4 py-2 rounded-r-full text-gray-700 hover:bg-gray-100 transition-colors text-sm"
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span>{item.name}</span>
                    </button>
                  )
                }

                const Icon = item.icon

                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.action()
                      closeMobileSidebar()
                    }}
                    className="flex items-center gap-4 w-full px-4 py-2 rounded-r-full text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-gray-600" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Left Sidebar Spacer */}
      <div className={`hidden lg:block shrink-0 transition-all duration-200 ${isCollapsed ? 'w-16' : 'w-64'}`} />

      {/* Main Content Area */}
      <div className="flex-1 min-h-screen bg-white flex flex-col" style={{ marginRight: '56px' }}>
        {/* Fixed Top Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
          <div className="h-16 px-4 flex items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    activeView === 'inbox' ? "Search in inbox..." :
                      activeView === 'starred' ? "Search in starred..." :
                        activeView === 'sent' ? "Search in sent..." :
                          "Search mail"
                  }
                  className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-lg text-sm text-gray-900 placeholder-gray-600 focus:outline-none focus:bg-white focus:shadow-md transition-all"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Profile Avatar - Positioned in absolute top right corner */}
        <div className="fixed top-3 right-6 z-40 profile-dropdown-area">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium hover:bg-blue-700 transition-colors shadow-md"
            title="Profile menu"
          >
            {user?.name?.charAt(0) || 'U'}
          </button>

          {showProfileDropdown && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfileDropdown(false)}></div>
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50">
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg font-medium">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{user?.name || 'John Doe'}</p>
                      <p className="text-sm text-gray-600 truncate">{user?.email || 'john.doe@example.com'}</p>
                    </div>
                  </div>
                </div>

                <div className="py-1">
                  {profileMenuItems.map((item, index) => {
                    if (item.separator) return <div key={index} className="my-1 border-t border-gray-200"></div>
                    const Icon = item.icon
                    return (
                      <button
                        key={item.label}
                        onClick={() => {
                          item.action()
                          setShowProfileDropdown(false)
                        }}
                        className={`flex items-center w-full px-4 py-2.5 text-sm hover:bg-gray-100 transition-colors ${item.colorClass || 'text-gray-700'}`}
                      >
                        <Icon className="w-5 h-5 mr-3" />
                        {item.label}
                      </button>
                    )
                  })}
                </div>

                <div className="p-3 border-t border-gray-200">
                  <Link
                    to="/upgrade"
                    className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Upgrade to Pro
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Action Icons - Positioned to the left of profile */}
        <div className="fixed top-3 right-20 z-40 flex items-center gap-1 settings-dropdown-area">
          {/* Email Provider Status Icons */}
          <div className="hidden md:flex items-center gap-1">
            {emailProviders.map((provider, i) => {
              const Icon = provider.icon
              return (
                <button
                  key={i}
                  onClick={() => toggleConnection(provider.name.toLowerCase())}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                  title={`${provider.name} - ${provider.connected ? 'Connected' : 'Connect'}`}
                >
                  <Icon className={`w-5 h-5 ${provider.connected ? provider.colorClass : 'text-gray-600'}`} />
                  {provider.connected && (
                    <CheckCircle className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 text-green-600 bg-white rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Refresh */}
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Refresh"
            onClick={() => {
              alert('Refreshing...')
            }}
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>

          {/* Notifications */}
          <button
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Notifications"
            onClick={() => alert('Notifications')}
          >
            <Bell className="w-5 h-5 text-gray-600" />
            {notificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full"></span>
            )}
          </button>

          {/* Settings */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative settings-dropdown-area"
            title="Settings"
          >
            <SettingsIcon className="w-5 h-5 text-gray-600" />
          </button>

          {/* Render Settings dropdown */}
          {showSettings && (
            <div className="absolute top-full right-0 mt-2">
              <Settings onClose={() => setShowSettings(false)} />
            </div>
          )}
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
          {renderMainContent()}
        </main>
      </div>

      {/* Right Sidebar - Fixed Icon Bar */}
      <div className="hidden lg:block fixed right-0 top-16 h-[calc(100vh-4rem)] w-14 bg-white border-l border-gray-200 z-30">
        <div className="flex flex-col items-center py-4 gap-2">
          {rightSidebarItems.map((item, i) => {
            const Icon = item.icon
            return (
              <button
                key={i}
                onClick={item.action}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors group relative"
                title={item.label}
              >
                <Icon className="w-5 h-5 text-gray-600" />
                <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {item.label}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Overlay Components */}
      {showCompose && <Compose onClose={() => setShowCompose(false)} />}
      {showScheduled && <Scheduled onClose={() => setShowScheduled(false)} />}
      {showDrafts && <Drafts onClose={() => setShowDrafts(false)} />}
      {showArchive && <Archive onClose={() => setShowArchive(false)} />}
      {showTrash && <Trash onClose={() => setShowTrash(false)} />}
      {showCategories && <Categories onClose={() => setShowCategories(false)} />}
      {showAnalytics && <Analytics onClose={() => setShowAnalytics(false)} />}
      {showTeam && <Team onClose={() => setShowTeam(false)} />}
    </div>
  )
}

export default Dashboard