// web_app/src/pages/dashboard/components/Analytics.jsx
import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, Mail, Clock, Download, Filter, Calendar } from 'lucide-react'

const Analytics = ({ onClose }) => {
  const [timeRange, setTimeRange] = useState('week')

  const stats = {
    totalEmails: 1842,
    sentToday: 36,
    receivedToday: 42,
    responseRate: '87%',
    avgResponseTime: '2.4 hours'
  }

  const emailData = {
    week: [
      { day: 'Mon', sent: 32, received: 45 },
      { day: 'Tue', sent: 28, received: 38 },
      { day: 'Wed', sent: 36, received: 42 },
      { day: 'Thu', sent: 40, received: 48 },
      { day: 'Fri', sent: 22, received: 35 },
      { day: 'Sat', sent: 12, received: 18 },
      { day: 'Sun', sent: 8, received: 12 }
    ],
    month: [
      { week: 'Week 1', sent: 150, received: 180 },
      { week: 'Week 2', sent: 165, received: 195 },
      { week: 'Week 3', sent: 142, received: 175 },
      { week: 'Week 4', sent: 158, received: 190 }
    ]
  }

  const categoryDistribution = [
    { category: 'Work', count: 842, percentage: 45 },
    { category: 'Personal', count: 428, percentage: 23 },
    { category: 'Social', count: 285, percentage: 15 },
    { category: 'News', count: 187, percentage: 10 },
    { category: 'Promotions', count: 100, percentage: 5 }
  ]

  const currentData = timeRange === 'week' ? emailData.week : emailData.month
  const maxValue = Math.max(...currentData.map(d => Math.max(d.sent, d.received)))

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Email Analytics</h1>
              <p className="text-sm text-gray-600 mt-1">Track your email performance and insights</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setTimeRange('week')}
                className={`px-3 py-1.5 rounded text-sm font-medium ${timeRange === 'week' ? 'bg-white shadow' : 'text-gray-600'}`}
              >
                Week
              </button>
              <button
                onClick={() => setTimeRange('month')}
                className={`px-3 py-1.5 rounded text-sm font-medium ${timeRange === 'month' ? 'bg-white shadow' : 'text-gray-600'}`}
              >
                Month
              </button>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">Total Emails</span>
              </div>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalEmails.toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Sent Today</span>
              </div>
              <p className="text-2xl font-semibold text-gray-900">{stats.sentToday}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-600">Received Today</span>
              </div>
              <p className="text-2xl font-semibold text-gray-900">{stats.receivedToday}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-amber-600" />
                <span className="text-sm text-gray-600">Response Rate</span>
              </div>
              <p className="text-2xl font-semibold text-gray-900">{stats.responseRate}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-red-600" />
                <span className="text-sm text-gray-600">Avg Response Time</span>
              </div>
              <p className="text-2xl font-semibold text-gray-900">{stats.avgResponseTime}</p>
            </div>
          </div>

          {/* Email Activity Chart */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Email Activity</h2>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded">
                <Download className="w-4 h-4" />
                Export Data
              </button>
            </div>
            <div className="h-64 flex items-end gap-2 md:gap-4">
              {currentData.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="flex items-end justify-center gap-1 md:gap-2 w-full mb-2">
                    <div
                      className="w-3/4 md:w-1/2 bg-blue-500 rounded-t"
                      style={{ height: `${(item.sent / maxValue) * 80}%` }}
                      title={`Sent: ${item.sent}`}
                    />
                    <div
                      className="w-3/4 md:w-1/2 bg-purple-500 rounded-t"
                      style={{ height: `${(item.received / maxValue) * 80}%` }}
                      title={`Received: ${item.received}`}
                    />
                  </div>
                  <span className="text-xs text-gray-600">{timeRange === 'week' ? item.day : item.week}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-sm text-gray-600">Sent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span className="text-sm text-gray-600">Received</span>
              </div>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Category Distribution</h2>
              <div className="space-y-4">
                {categoryDistribution.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">{item.category}</span>
                      <span className="text-sm text-gray-600">{item.count} emails ({item.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Productivity Insights</h2>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Best Time to Send</h3>
                  <p className="text-sm text-gray-600">10:00 AM - 12:00 PM has the highest open rates</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Response Efficiency</h3>
                  <p className="text-sm text-gray-600">Your average response time is 40% faster than average</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Busiest Day</h3>
                  <p className="text-sm text-gray-600">Thursdays have 25% more email activity</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Data updated: Today, 3:45 PM</span>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Full Report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics