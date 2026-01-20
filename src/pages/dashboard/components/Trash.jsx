// web_app/src/pages/dashboard/components/Trash.jsx
import React, { useState } from 'react'
import { Trash2, Undo, Delete, Clock, User, Search } from 'lucide-react'

const TrashComponent = ({ onClose }) => {
    const [deletedItems, setDeletedItems] = useState([
        {
            id: 1,
            type: 'email',
            from: 'Promotions',
            email: 'deals@store.com',
            subject: 'Spring Sale - 50% Off Everything',
            deletedDate: '2 days ago',
            size: '2.4 MB'
        },
        {
            id: 2,
            type: 'email',
            from: 'Social Network',
            email: 'updates@social.com',
            subject: 'Friend Request Reminder',
            deletedDate: '1 week ago',
            size: '1.1 MB'
        },
        {
            id: 3,
            type: 'email',
            from: 'Old Contact',
            email: 'oldfriend@example.com',
            subject: 'Long time no see!',
            deletedDate: '2 weeks ago',
            size: '850 KB'
        },
        {
            id: 4,
            type: 'email',
            from: 'News Service',
            email: 'news@service.com',
            subject: 'Daily News Digest',
            deletedDate: '3 weeks ago',
            size: '3.2 MB'
        }
    ])

    const restoreItem = (id) => {
        setDeletedItems(deletedItems.filter(item => item.id !== id))
        alert('Item restored to inbox')
    }

    const permanentDelete = (id) => {
        if (window.confirm('Permanently delete this item?')) {
            setDeletedItems(deletedItems.filter(item => item.id !== id))
        }
    }

    const emptyTrash = () => {
        if (window.confirm('Empty trash? This action cannot be undone.')) {
            setDeletedItems([])
        }
    }

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[80vh] flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                            <Trash2 className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Trash</h1>
                            <p className="text-sm text-gray-600 mt-1">Deleted items will be permanently removed after 30 days</p>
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
                            placeholder="Search in trash..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-lg text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500"
                        />
                    </div>
                    <button
                        onClick={emptyTrash}
                        className="px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
                    >
                        Empty Trash
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="divide-y divide-gray-100">
                        {deletedItems.map(item => (
                            <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group">
                                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="text-sm font-medium text-gray-900">{item.from}</p>
                                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                                            {item.type}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-900 font-medium mb-1">{item.subject}</p>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-gray-500">{item.email}</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            Deleted: {item.deletedDate}
                                        </span>
                                        <span className="text-xs text-gray-500">{item.size}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => restoreItem(item.id)}
                                        className="p-1.5 hover:bg-green-100 rounded"
                                        title="Restore"
                                    >
                                        <Undo className="w-4 h-4 text-green-600" />
                                    </button>
                                    <button
                                        onClick={() => permanentDelete(item.id)}
                                        className="p-1.5 hover:bg-red-100 rounded"
                                    >
                                        <Delete className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {deletedItems.length === 0 && (
                        <div className="text-center py-12">
                            <Trash2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Trash is empty</h3>
                            <p className="text-gray-600">No items in trash</p>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                            {deletedItems.length} items in trash •
                            <span className="text-red-600 ml-2">
                                Auto-delete in 30 days
                            </span>
                        </div>
                        <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                            Download Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TrashComponent