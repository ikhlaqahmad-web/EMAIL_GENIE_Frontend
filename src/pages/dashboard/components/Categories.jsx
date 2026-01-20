// web_app/src/pages/dashboard/components/Categories.jsx
import React, { useState } from 'react'
import { Tag, Plus, Edit2, Trash2, Mail, Filter, Check } from 'lucide-react'

const Categories = ({ onClose }) => {
    const [categories, setCategories] = useState([
        { id: 1, name: 'Work', color: '#2563EB', count: 42, unread: 5 },
        { id: 2, name: 'Personal', color: '#d93025', count: 28, unread: 3 },
        { id: 3, name: 'Travel', color: '#188038', count: 15, unread: 0 },
        { id: 4, name: 'Finance', color: '#f29900', count: 23, unread: 2 },
        { id: 5, name: 'Shopping', color: '#a142f4', count: 18, unread: 1 },
        { id: 6, name: 'Social', color: '#e91e63', count: 35, unread: 7 },
        { id: 7, name: 'News', color: '#00bcd4', count: 52, unread: 12 },
        { id: 8, name: 'Promotions', color: '#9c27b0', count: 67, unread: 9 }
    ])

    const [newCategory, setNewCategory] = useState({ name: '', color: '#2563EB' })
    const [editingId, setEditingId] = useState(null)

    const addCategory = () => {
        if (newCategory.name.trim()) {
            const newCat = {
                id: Date.now(),
                name: newCategory.name,
                color: newCategory.color,
                count: 0,
                unread: 0
            }
            setCategories([...categories, newCat])
            setNewCategory({ name: '', color: '#2563EB' })
        }
    }

    const deleteCategory = (id) => {
        if (window.confirm('Delete this category?')) {
            setCategories(categories.filter(cat => cat.id !== id))
        }
    }

    const updateCategory = (id, updates) => {
        setCategories(categories.map(cat =>
            cat.id === id ? { ...cat, ...updates } : cat
        ))
        setEditingId(null)
    }

    const colorOptions = [
        '#2563EB', // blue
        '#d93025', // red
        '#188038', // green
        '#f29900', // orange
        '#a142f4', // purple
        '#e91e63', // pink
        '#00bcd4', // cyan
        '#9c27b0', // violet
    ]

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[80vh] flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                            <Tag className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Categories</h1>
                            <p className="text-sm text-gray-600 mt-1">Organize your emails with categories</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            value={newCategory.name}
                            onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                            placeholder="New category name..."
                            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <div className="flex items-center gap-2">
                            {colorOptions.map(color => (
                                <button
                                    key={color}
                                    onClick={() => setNewCategory({ ...newCategory, color })}
                                    className={`w-8 h-8 rounded-full border-2 ${newCategory.color === color ? 'border-gray-900' : 'border-transparent'}`}
                                    style={{ backgroundColor: color }}
                                    title={color}
                                />
                            ))}
                        </div>
                        <button
                            onClick={addCategory}
                            className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Add Category
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {categories.map(category => (
                            <div key={category.id} className="p-4 rounded-lg border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50 transition-all group">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-10 h-10 rounded-lg flex items-center justify-center"
                                            style={{ backgroundColor: `${category.color}20` }}
                                        >
                                            <Tag className="w-5 h-5" style={{ color: category.color }} />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-900">{category.name}</h3>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-sm text-gray-600 flex items-center gap-1">
                                                    <Mail className="w-3 h-3" />
                                                    {category.count} emails
                                                </span>
                                                {category.unread > 0 && (
                                                    <span className="text-sm text-blue-600 font-medium">
                                                        {category.unread} unread
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => setEditingId(category.id)}
                                            className="p-1.5 hover:bg-gray-200 rounded"
                                        >
                                            <Edit2 className="w-4 h-4 text-gray-600" />
                                        </button>
                                        <button
                                            onClick={() => deleteCategory(category.id)}
                                            className="p-1.5 hover:bg-red-100 rounded"
                                        >
                                            <Trash2 className="w-4 h-4 text-red-600" />
                                        </button>
                                    </div>
                                </div>

                                {editingId === category.id ? (
                                    <div className="mt-3 pt-3 border-t border-gray-200">
                                        <div className="flex items-center gap-2 mb-3">
                                            <input
                                                type="text"
                                                defaultValue={category.name}
                                                className="flex-1 px-3 py-1.5 border border-gray-300 rounded text-sm"
                                                onBlur={(e) => updateCategory(category.id, { name: e.target.value })}
                                            />
                                            <button
                                                onClick={() => setEditingId(null)}
                                                className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {colorOptions.map(color => (
                                                <button
                                                    key={color}
                                                    onClick={() => updateCategory(category.id, { color })}
                                                    className={`w-6 h-6 rounded-full ${category.color === color ? 'ring-2 ring-offset-1 ring-gray-900' : ''}`}
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <button className="px-3 py-1.5 text-sm text-gray-700 bg-gray-100 rounded hover:bg-gray-200">
                                            <Filter className="w-3 h-3 mr-1 inline" />
                                            Filter
                                        </button>
                                        <button className="px-3 py-1.5 text-sm text-indigo-700 bg-indigo-100 rounded hover:bg-indigo-200">
                                            View Emails
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                            {categories.length} categories • {categories.reduce((sum, cat) => sum + cat.count, 0)} total emails
                        </span>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
                            Apply Categories
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Categories