// web_app/src/pages/dashboard/components/Archive.jsx
import React, { useState } from 'react'
import { Archive as ArchiveIcon, Search, Inbox, Clock, User, Trash2, Undo2 } from 'lucide-react'

const Archive = ({ onClose }) => {
    const [archivedEmails, setArchivedEmails] = useState([
        {
            id: 1,
            from: 'Newsletter',
            email: 'news@service.com',
            subject: 'Weekly Tech Digest',
            preview: 'Latest tech news and updates from around the world...',
            archivedDate: 'Mar 10, 2024',
            category: 'News'
        },
        {
            id: 2,
            from: 'Social Media',
            email: 'notifications@social.com',
            subject: 'Your Weekly Summary',
            preview: 'Here is what you missed on your social networks...',
            archivedDate: 'Mar 5, 2024',
            category: 'Social'
        },
        {
            id: 3,
            from: 'Online Store',
            email: 'orders@store.com',
            subject: 'Order Confirmation #89432',
            preview: 'Thank you for your order! Here are your order details...',
            archivedDate: 'Feb 28, 2024',
            category: 'Shopping'
        },
        {
            id: 4,
            from: 'Bank Alerts',
            email: 'alerts@bank.com',
            subject: 'Monthly Statement Available',
            preview: 'Your monthly account statement is now available...',
            archivedDate: 'Feb 25, 2024',
            category: 'Finance'
        }
    ])

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')

    const unarchiveEmail = (id) => {
        setArchivedEmails(archivedEmails.filter(email => email.id !== id))
        alert('Email moved back to inbox')
    }

    const deleteArchived = (id) => {
        setArchivedEmails(archivedEmails.filter(email => email.id !== id))
    }

    const categories = ['all', ...new Set(archivedEmails.map(e => e.category))]

    const filteredEmails = archivedEmails.filter(email => {
        const matchesSearch = email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
            email.from.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || email.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[80vh] flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                            <ArchiveIcon className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Archive</h1>
                            <p className="text-sm text-gray-600 mt-1">Archived emails and conversations</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 border-b border-gray-200 flex items-center gap-4 flex-shrink-0">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search archived emails..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-lg text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-3 py-1.5 rounded text-sm font-medium capitalize ${selectedCategory === category
                                        ? 'bg-purple-100 text-purple-700'
                                        : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="divide-y divide-gray-100">
                        {filteredEmails.map(email => (
                            <div key={email.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group">
                                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                                    <ArchiveIcon className="w-4 h-4 text-purple-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="text-sm font-medium text-gray-900">{email.from}</p>
                                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                                            {email.category}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-900 font-medium mb-1">{email.subject}</p>
                                    <p className="text-sm text-gray-600 mb-1">{email.preview}</p>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-500">{email.email}</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            Archived: {email.archivedDate}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => unarchiveEmail(email.id)}
                                        className="p-1.5 hover:bg-green-100 rounded"
                                        title="Unarchive"
                                    >
                                        <Undo2 className="w-4 h-4 text-green-600" />
                                    </button>
                                    <button
                                        onClick={() => deleteArchived(email.id)}
                                        className="p-1.5 hover:bg-red-100 rounded"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredEmails.length === 0 && (
                        <div className="text-center py-12">
                            <ArchiveIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Archive is empty</h3>
                            <p className="text-gray-600">No archived emails found</p>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                        {filteredEmails.length} archived emails • {archivedEmails.length} total
                    </span>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                            Empty Archive
                        </button>
                        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700">
                            Export Archive
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Archive