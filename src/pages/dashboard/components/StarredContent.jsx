// web_app/src/pages/dashboard/components/StarredContent.jsx
import React, { useState } from 'react'
import { Star, Mail, Search, RefreshCw } from 'lucide-react'
import { useAuth } from "../../../context/AuthContext"

const StarredContent = () => {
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
                    <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                        <Star className="w-8 h-8 text-amber-600" />
                    </div>
                    <h2 className="text-xl font-medium text-gray-900 mb-2">Connect your email to star items</h2>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        Connect your email account to view and star important emails. Starred items will appear here for quick access.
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
                /* Starred Items Section (Shown when emails are connected) */
                <>
                    {/* Stats Section */}
                    <div className="mb-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Star className="w-5 h-5 text-amber-600" />
                                    <span className="text-sm text-gray-600">Total Starred</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Star className="w-5 h-5 text-blue-600" />
                                    <span className="text-sm text-gray-600">This Week</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Star className="w-5 h-5 text-green-600" />
                                    <span className="text-sm text-gray-600">This Month</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Star className="w-5 h-5 text-purple-600" />
                                    <span className="text-sm text-gray-600">Categories</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                        </div>
                    </div>

                    {/* Empty State (when connected but no starred items) */}
                    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                        <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-medium text-gray-900 mb-2">No starred items yet</h2>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Star important emails by clicking the star icon next to any email. Starred items will appear here for quick access.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                Go to Inbox
                            </button>
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                                View Tutorial
                            </button>
                        </div>
                    </div>

                    {/* Tips Section */}
                    <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
                        <h3 className="text-sm font-medium text-gray-900 mb-4">How to use starred items:</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                    <Star className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Priority emails</p>
                                    <p className="text-xs text-gray-600">Click the star icon next to emails that need immediate attention</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                    <Star className="w-4 h-4 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Follow-up reminders</p>
                                    <p className="text-xs text-gray-600">Star emails that require follow-up action later</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                                    <Star className="w-4 h-4 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Important documents</p>
                                    <p className="text-xs text-gray-600">Star emails with important attachments or information</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                                    <Star className="w-4 h-4 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Reference material</p>
                                    <p className="text-xs text-gray-600">Star emails you need to reference frequently</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default StarredContent