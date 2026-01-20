// web_app/src/pages/dashboard/components/Team.jsx
import React, { useState } from 'react'
import { Users, UserPlus, Mail, Phone, MoreVertical, Shield, Edit2, Trash2, Send } from 'lucide-react'

const Team = ({ onClose }) => {
    const [teamMembers, setTeamMembers] = useState([
        {
            id: 1,
            name: 'Alex Johnson',
            role: 'Project Manager',
            email: 'alex@company.com',
            status: 'active',
            avatarColor: 'bg-blue-600',
            lastActive: 'Online now'
        },
        {
            id: 2,
            name: 'Sarah Chen',
            role: 'Design Lead',
            email: 'sarah@company.com',
            status: 'active',
            avatarColor: 'bg-purple-600',
            lastActive: '2 hours ago'
        },
        {
            id: 3,
            name: 'Michael Rodriguez',
            role: 'Developer',
            email: 'michael@company.com',
            status: 'away',
            avatarColor: 'bg-green-600',
            lastActive: 'Yesterday'
        },
        {
            id: 4,
            name: 'Emma Wilson',
            role: 'Marketing Specialist',
            email: 'emma@company.com',
            status: 'active',
            avatarColor: 'bg-pink-600',
            lastActive: 'Online now'
        },
        {
            id: 5,
            name: 'David Kim',
            role: 'Data Analyst',
            email: 'david@company.com',
            status: 'offline',
            avatarColor: 'bg-amber-600',
            lastActive: '3 days ago'
        }
    ])

    const [newMember, setNewMember] = useState({ name: '', email: '', role: '' })
    const [showAddForm, setShowAddForm] = useState(false)

    const addTeamMember = () => {
        if (newMember.name && newMember.email && newMember.role) {
            const member = {
                id: Date.now(),
                name: newMember.name,
                email: newMember.email,
                role: newMember.role,
                status: 'active',
                avatarColor: 'bg-gray-600',
                lastActive: 'Just added'
            }
            setTeamMembers([...teamMembers, member])
            setNewMember({ name: '', email: '', role: '' })
            setShowAddForm(false)
        }
    }

    const removeMember = (id) => {
        if (window.confirm('Remove this team member?')) {
            setTeamMembers(teamMembers.filter(member => member.id !== id))
        }
    }

    const sendEmail = (email) => {
        alert(`Opening compose window to: ${email}`)
    }

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Team Management</h1>
                            <p className="text-sm text-gray-600 mt-1">Manage your team members and permissions</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900 mb-2">Team Members</h2>
                            <p className="text-sm text-gray-600">{teamMembers.length} active members</p>
                        </div>
                        <button
                            onClick={() => setShowAddForm(!showAddForm)}
                            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                        >
                            <UserPlus className="w-4 h-4" />
                            Add Member
                        </button>
                    </div>

                    {showAddForm && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={newMember.name}
                                    onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                                    className="px-3 py-2 border border-gray-300 rounded text-sm"
                                />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={newMember.email}
                                    onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                                    className="px-3 py-2 border border-gray-300 rounded text-sm"
                                />
                                <input
                                    type="text"
                                    placeholder="Role/Position"
                                    value={newMember.role}
                                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                                    className="px-3 py-2 border border-gray-300 rounded text-sm"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() => setShowAddForm(false)}
                                    className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-200 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={addTeamMember}
                                    className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    Add Member
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="divide-y divide-gray-100">
                        {teamMembers.map(member => (
                            <div key={member.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group">
                                <div className="flex items-center gap-4 flex-1 min-w-0">
                                    <div className="relative">
                                        <div className={`w-10 h-10 rounded-full ${member.avatarColor} flex items-center justify-center text-white`}>
                                            {member.name.charAt(0)}
                                        </div>
                                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${member.status === 'active' ? 'bg-green-500' :
                                                member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                                            }`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="font-medium text-gray-900">{member.name}</p>
                                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                                                {member.role}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm text-gray-600 flex items-center gap-1">
                                                <Mail className="w-3 h-3" />
                                                {member.email}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {member.lastActive}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => sendEmail(member.email)}
                                        className="p-1.5 hover:bg-blue-100 rounded"
                                        title="Send Email"
                                    >
                                        <Send className="w-4 h-4 text-blue-600" />
                                    </button>
                                    <button className="p-1.5 hover:bg-gray-200 rounded">
                                        <Shield className="w-4 h-4 text-gray-600" />
                                    </button>
                                    <button className="p-1.5 hover:bg-gray-200 rounded">
                                        <Edit2 className="w-4 h-4 text-gray-600" />
                                    </button>
                                    <button
                                        onClick={() => removeMember(member.id)}
                                        className="p-1.5 hover:bg-red-100 rounded"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                            {teamMembers.filter(m => m.status === 'active').length} active •
                            {teamMembers.filter(m => m.status === 'away').length} away •
                            {teamMembers.filter(m => m.status === 'offline').length} offline
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                            Invite All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Team