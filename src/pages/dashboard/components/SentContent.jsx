// web_app/src/pages/dashboard/components/SentContent.jsx
import React, { useState } from 'react'
import { Send, CheckCircle, Clock, Download, Eye, RefreshCw, Search, Mail, BarChart3 } from 'lucide-react'
import { useAuth } from "../../../context/AuthContext"

const SentContent = () => {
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
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h2 className="text-xl font-medium text-gray-900 mb-2">Connect your email to view sent items</h2>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        Connect your email account to view your sent emails. All emails you send will be tracked here.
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
                /* Sent Items Section (Shown when emails are connected) */
                <>
                    {/* Stats Section */}
                    <div className="mb-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Send className="w-5 h-5 text-green-600" />
                                    <span className="text-sm text-gray-600">Total Sent</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <CheckCircle className="w-5 h-5 text-blue-600" />
                                    <span className="text-sm text-gray-600">Delivered</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Eye className="w-5 h-5 text-amber-600" />
                                    <span className="text-sm text-gray-600">Opened</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0</p>
                            </div>
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <BarChart3 className="w-5 h-5 text-purple-600" />
                                    <span className="text-sm text-gray-600">Avg. Open Rate</span>
                                </div>
                                <p className="text-2xl font-normal text-gray-900">0%</p>
                            </div>
                        </div>
                    </div>

                    {/* Empty State (when connected but no sent items) */}
                    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                        <Send className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-medium text-gray-900 mb-2">No sent emails yet</h2>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            When you send emails, they will appear here. You can track delivery status and open rates.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                Compose First Email
                            </button>
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Tips Section */}
                    <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
                        <h3 className="text-sm font-medium text-gray-900 mb-4">Sent email features:</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Delivery tracking</p>
                                    <p className="text-xs text-gray-600">Track when your emails are successfully delivered</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                    <Eye className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Open tracking</p>
                                    <p className="text-xs text-gray-600">See when recipients open your emails</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                                    <Clock className="w-4 h-4 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Sent history</p>
                                    <p className="text-xs text-gray-600">Keep a record of all emails you've sent</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                                    <BarChart3 className="w-4 h-4 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Performance analytics</p>
                                    <p className="text-xs text-gray-600">Get insights on your email performance</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default SentContent