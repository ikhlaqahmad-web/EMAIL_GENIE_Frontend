// web_app/src/pages/dashboard/components/Drafts.jsx
import React, { useState } from 'react'
import { FileText, Edit, Trash2, Send, Clock, MoreVertical } from 'lucide-react'

const Drafts = ({ onClose }) => {
    const [drafts, setDrafts] = useState([
        {
            id: 1,
            subject: 'Project Proposal - Client Meeting',
            preview: 'Following up on our discussion about the upcoming project...',
            lastEdited: '2 hours ago',
            to: 'client@business.com',
            hasAttachment: true
        },
        {
            id: 2,
            subject: 'Team Meeting Agenda',
            preview: 'Here is the agenda for our weekly team sync meeting...',
            lastEdited: 'Yesterday',
            to: 'team@company.com',
            hasAttachment: false
        },
        {
            id: 3,
            subject: 'Monthly Report - March 2024',
            preview: 'Attached is the monthly performance report for March...',
            lastEdited: '2 days ago',
            to: 'management@company.com',
            hasAttachment: true
        },
        {
            id: 4,
            subject: 'Follow-up: Job Application',
            preview: 'Thank you for considering my application for the position...',
            lastEdited: '1 week ago',
            to: 'hr@careers.com',
            hasAttachment: false
        }
    ])

    const deleteDraft = (id) => {
        setDrafts(drafts.filter(draft => draft.id !== id))
    }

    const sendDraft = (id) => {
        alert(`Sending draft ${id}...`)
        deleteDraft(id)
    }

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[80vh] flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Drafts</h1>
                            <p className="text-sm text-gray-600 mt-1">Unsaved emails and templates</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-4">
                        {drafts.map(draft => (
                            <div key={draft.id} className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors group">
                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                    <FileText className="w-5 h-5 text-gray-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="font-medium text-gray-900">{draft.subject}</h3>
                                            <p className="text-sm text-gray-600">To: {draft.to}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {draft.hasAttachment && (
                                                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                    Attachment
                                                </span>
                                            )}
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {draft.lastEdited}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 line-clamp-2">{draft.preview}</p>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => sendDraft(draft.id)}
                                        className="p-1.5 hover:bg-green-100 rounded-lg"
                                        title="Send Now"
                                    >
                                        <Send className="w-4 h-4 text-green-600" />
                                    </button>
                                    <button className="p-1.5 hover:bg-blue-100 rounded-lg">
                                        <Edit className="w-4 h-4 text-blue-600" />
                                    </button>
                                    <button
                                        onClick={() => deleteDraft(draft.id)}
                                        className="p-1.5 hover:bg-red-100 rounded-lg"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {drafts.length === 0 && (
                        <div className="text-center py-12">
                            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No drafts</h3>
                            <p className="text-gray-600">Start composing an email to create a draft</p>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{drafts.length} draft emails</span>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                                Delete All
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                New Draft
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Drafts