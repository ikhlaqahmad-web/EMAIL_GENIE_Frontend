// web_app/src/pages/dashboard/components/Scheduled.jsx
import React, { useState } from 'react'
import { Clock, Calendar, Send, Edit, Trash2, MoreVertical, CheckCircle } from 'lucide-react'

const Scheduled = ({ onClose }) => {
    const [scheduledEmails, setScheduledEmails] = useState([
        {
            id: 1,
            to: 'team@company.com',
            subject: 'Weekly Team Meeting Reminder',
            scheduledFor: 'Today, 2:00 PM',
            status: 'pending',
            body: 'Reminder about our weekly sync meeting...'
        },
        {
            id: 2,
            to: 'clients@example.com',
            subject: 'Monthly Newsletter',
            scheduledFor: 'Tomorrow, 9:00 AM',
            status: 'pending',
            body: 'Here is our monthly update...'
        },
        {
            id: 3,
            to: 'john.doe@gmail.com',
            subject: 'Follow-up: Project Discussion',
            scheduledFor: 'Mar 20, 11:30 AM',
            status: 'pending',
            body: 'Following up on our conversation...'
        },
        {
            id: 4,
            to: 'hr@company.com',
            subject: 'Leave Application',
            scheduledFor: 'Mar 25, 10:00 AM',
            status: 'pending',
            body: 'Requesting leave for next week...'
        }
    ])

    const cancelSchedule = (id) => {
        setScheduledEmails(scheduledEmails.filter(email => email.id !== id))
    }

    const sendNow = (id) => {
        setScheduledEmails(scheduledEmails.map(email =>
            email.id === id ? { ...email, status: 'sent' } : email
        ))
        setTimeout(() => {
            setScheduledEmails(scheduledEmails.filter(email => email.id !== id))
        }, 2000)
    }

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[80vh] flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                            <Clock className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Scheduled Emails</h1>
                            <p className="text-sm text-gray-600 mt-1">Emails scheduled for future delivery</p>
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
                        {scheduledEmails.map(email => (
                            <div key={email.id} className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors group">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                    <Send className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="font-medium text-gray-900">{email.subject}</h3>
                                            <p className="text-sm text-gray-600">To: {email.to}</p>
                                        </div>
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${email.status === 'sent' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                            }`}>
                                            {email.status === 'sent' ? 'Sent' : 'Scheduled'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{email.body}</p>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {email.scheduledFor}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {email.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => sendNow(email.id)}
                                                className="p-1.5 hover:bg-green-100 rounded-lg"
                                                title="Send Now"
                                            >
                                                <Send className="w-4 h-4 text-green-600" />
                                            </button>
                                            <button className="p-1.5 hover:bg-gray-200 rounded-lg">
                                                <Edit className="w-4 h-4 text-gray-600" />
                                            </button>
                                        </>
                                    )}
                                    <button
                                        onClick={() => cancelSchedule(email.id)}
                                        className="p-1.5 hover:bg-red-100 rounded-lg"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {scheduledEmails.length === 0 && (
                        <div className="text-center py-12">
                            <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No scheduled emails</h3>
                            <p className="text-gray-600">Schedule emails to be sent at a later time</p>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                            {scheduledEmails.filter(e => e.status === 'pending').length} pending emails
                        </span>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                            Schedule New Email
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Scheduled