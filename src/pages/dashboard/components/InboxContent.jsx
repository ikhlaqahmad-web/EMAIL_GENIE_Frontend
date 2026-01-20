// web_app/src/pages/dashboard/components/InboxContent.jsx
import React, { useState } from 'react'
import {
  Mail,
  Search,
  Archive,
  Trash2,
  Star,
  Clock,
  Download,
  MoreVertical,
  Filter,
  Paperclip,
  PlusCircle,
  RefreshCw,
  Inbox
} from 'lucide-react'
import { useAuth } from '../../../context/AuthContext'

const InboxContent = () => {
  const { user } = useAuth()
  const [connectedAccounts, setConnectedAccounts] = useState({
    gmail: false,
    outlook: false
  })

  const isAnyEmailConnected = Object.values(connectedAccounts).some(status => status === true)

  const toggleConnection = (provider) => {
    setConnectedAccounts(prev => ({
      ...prev,
      [provider]: !prev[provider]
    }))
  }

  const emailProviders = [
    {
      name: 'Gmail',
      icon: Mail,
      colorClass: 'text-red-600',
      bgClass: 'bg-red-50',
      email: user?.email || 'john.doe@gmail.com',
      connected: connectedAccounts.gmail,
    },
    {
      name: 'Outlook',
      icon: Mail,
      colorClass: 'text-blue-600',
      bgClass: 'bg-blue-50',
      email: 'john.doe@outlook.com',
      connected: connectedAccounts.outlook,
    }
  ]

  return (
    <div className="w-full">
      {/* Connect Email Section (Shown when no emails connected) */}
      {!isAnyEmailConnected ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Inbox className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">Connect your email to get started</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Connect your email account to view and manage your inbox. Start by connecting Gmail or Outlook.
          </p>

          <div className="max-w-md mx-auto space-y-3">
            {emailProviders.map((provider, i) => {
              const Icon = provider.icon
              return (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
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

          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Or add custom IMAP/SMTP server
            </button>
          </div>
        </div>
      ) : (
        /* Email List (Shown when emails are connected) */
        <div className="bg-white rounded-lg border border-gray-200">
          {/* Email List Header */}
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Archive className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded">
                <Filter className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Empty State (when connected but no emails) */}
          <div className="py-12 text-center">
            <Inbox className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No emails yet</h3>
            <p className="text-gray-600">Your connected inbox is empty. New emails will appear here.</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
              Send your first email
            </button>
          </div>

          {/* Sample Email (when you want to show sample data) */}
          {/* Uncomment this section if you want to show sample emails */}
          {/*
          <div className="divide-y divide-gray-100">
            {[1, 2, 3].map((email) => (
              <div key={email} className="flex items-center gap-4 p-4 hover:bg-gray-50">
                <input type="checkbox" className="rounded border-gray-300" />
                <button className="p-1 hover:bg-gray-200 rounded">
                  <Star className="w-4 h-4 text-gray-400" />
                </button>
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                  S
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-gray-900 truncate">Sarah Johnson</p>
                    <span className="text-xs text-gray-500">10:30 AM</span>
                  </div>
                  <p className="text-sm text-gray-900 font-medium truncate">Meeting Notes</p>
                  <p className="text-xs text-gray-500 truncate">Here are the notes from our meeting...</p>
                </div>
              </div>
            ))}
          </div>
          */}
        </div>
      )}

      {/* Stats when connected */}
      {isAnyEmailConnected && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Total Emails</span>
            </div>
            <p className="text-2xl font-normal text-gray-900">0</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">Unread</span>
            </div>
            <p className="text-2xl font-normal text-gray-900">0</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-amber-600" />
              <span className="text-sm text-gray-600">Starred</span>
            </div>
            <p className="text-2xl font-normal text-gray-900">0</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Paperclip className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600">With Attachments</span>
            </div>
            <p className="text-2xl font-normal text-gray-900">0</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default InboxContent