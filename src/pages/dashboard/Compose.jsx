//  web_app/src/pages/dashboard/Compose.jsx
import React, { useState } from 'react'
import {
  Send,
  Save,
  Bot,
  FileText,
  Paperclip,
  Image,
  Smile,
  Bold,
  Italic,
  List,
  ListOrdered,
  Link,
  Clock,
  X,
  Sparkles,
  AlertCircle,
  CheckCircle,
  Trash2,
  ArrowRight,
  Minimize2,
  Maximize2
} from 'lucide-react'

const Compose = ({ onClose }) => {
  const [email, setEmail] = useState({
    to: '',
    subject: '',
    body: '',
    cc: '',
    bcc: ''
  })
  const [isSending, setIsSending] = useState(false)
  const [showCc, setShowCc] = useState(false)
  const [showBcc, setShowBcc] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [showAIPanel, setShowAIPanel] = useState(false)

  const handleSend = async () => {
    if (!email.to || !email.subject || !email.body) {
      alert('Please fill in all required fields')
      return
    }
    setIsSending(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    alert('Email sent successfully!')
    setEmail({ to: '', subject: '', body: '', cc: '', bcc: '' })
    setWordCount(0)
    setIsSending(false)
    onClose?.()
  }

  const handleBodyChange = (e) => {
    const text = e.target.value
    setEmail({ ...email, body: text })
    const words = text.trim().split(/\s+/).filter(word => word.length > 0)
    setWordCount(words.length)
  }

  const formattingTools = [
    { icon: Bold, label: 'Bold' },
    { icon: Italic, label: 'Italic' },
    { icon: List, label: 'Bullet List' },
    { icon: ListOrdered, label: 'Numbered List' },
    { icon: Link, label: 'Insert Link' }
  ]

  const aiSuggestions = [
    { label: 'Make it professional', type: 'tone' },
    { label: 'Make it friendly', type: 'tone' },
    { label: 'Make it concise', type: 'length' },
    { label: 'Expand content', type: 'length' }
  ]

  // Fullscreen mode
  if (isFullscreen) {
    return (
      <div className="fixed inset-0 bg-white z-50">
        <div className="max-w-4xl mx-auto h-screen flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <Send className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">New Message</h1>
            </div>
            <button
              onClick={() => setIsFullscreen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Minimize2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6 space-y-5">
                {/* To Field */}
                <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-700 w-16">To</span>
                  <input
                    type="email"
                    value={email.to}
                    onChange={(e) => setEmail({ ...email, to: e.target.value })}
                    className="flex-1 text-sm text-gray-900 focus:outline-none"
                    placeholder="Recipients"
                  />
                  <button onClick={() => setShowCc(!showCc)} className="text-xs text-gray-600 hover:bg-gray-100 px-2 py-1 rounded">Cc</button>
                  <button onClick={() => setShowBcc(!showBcc)} className="text-xs text-gray-600 hover:bg-gray-100 px-2 py-1 rounded">Bcc</button>
                </div>

                {showCc && (
                  <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-700 w-16">Cc</span>
                    <input
                      type="email"
                      value={email.cc}
                      onChange={(e) => setEmail({ ...email, cc: e.target.value })}
                      className="flex-1 text-sm text-gray-900 focus:outline-none"
                      placeholder="Carbon copy"
                    />
                  </div>
                )}

                {showBcc && (
                  <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-700 w-16">Bcc</span>
                    <input
                      type="email"
                      value={email.bcc}
                      onChange={(e) => setEmail({ ...email, bcc: e.target.value })}
                      className="flex-1 text-sm text-gray-900 focus:outline-none"
                      placeholder="Blind carbon copy"
                    />
                  </div>
                )}

                {/* Subject */}
                <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-700 w-16">Subject</span>
                  <input
                    type="text"
                    value={email.subject}
                    onChange={(e) => setEmail({ ...email, subject: e.target.value })}
                    className="flex-1 text-sm text-gray-900 focus:outline-none"
                    placeholder="Subject"
                  />
                </div>

                {/* Toolbar */}
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <div className="flex items-center gap-1">
                    {formattingTools.map((tool, i) => {
                      const Icon = tool.icon
                      return <button key={i} className="p-2 hover:bg-gray-100 rounded"><Icon className="w-4 h-4 text-gray-600" /></button>
                    })}
                    <div className="w-px h-5 bg-gray-300 mx-2" />
                    <button className="p-2 hover:bg-gray-100 rounded"><Paperclip className="w-4 h-4 text-gray-600" /></button>
                    <button className="p-2 hover:bg-gray-100 rounded"><Image className="w-4 h-4 text-gray-600" /></button>
                    <button className="p-2 hover:bg-gray-100 rounded"><Smile className="w-4 h-4 text-gray-600" /></button>
                  </div>
                  <button onClick={() => setShowAIPanel(!showAIPanel)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${showAIPanel ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                    <Sparkles className="w-4 h-4" />
                    AI
                  </button>
                </div>

                {/* Body */}
                <textarea
                  rows={20}
                  value={email.body}
                  onChange={handleBodyChange}
                  className="w-full text-sm text-gray-900 focus:outline-none resize-none"
                  placeholder="Type your message here..."
                />

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSend}
                      disabled={isSending || !email.to || !email.subject || !email.body}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                      <Save className="w-4 h-4" />
                      Draft
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">{wordCount} words</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Modal mode (default)
  return (
    <div className="fixed inset-0 bg-black/20 z-50 flex items-end justify-end p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Send className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">New Message</h1>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsFullscreen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Maximize2 className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {/* To Field */}
            <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
              <span className="text-xs font-medium text-gray-700 w-12">To</span>
              <input
                type="email"
                value={email.to}
                onChange={(e) => setEmail({ ...email, to: e.target.value })}
                className="flex-1 text-sm text-gray-900 focus:outline-none placeholder-gray-400"
                placeholder="Recipients"
              />
              <button onClick={() => setShowCc(!showCc)} className="text-xs text-gray-600 hover:bg-gray-100 px-2 py-1 rounded">Cc</button>
              <button onClick={() => setShowBcc(!showBcc)} className="text-xs text-gray-600 hover:bg-gray-100 px-2 py-1 rounded">Bcc</button>
            </div>

            {showCc && (
              <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                <span className="text-xs font-medium text-gray-700 w-12">Cc</span>
                <input
                  type="email"
                  value={email.cc}
                  onChange={(e) => setEmail({ ...email, cc: e.target.value })}
                  className="flex-1 text-sm text-gray-900 focus:outline-none"
                  placeholder="Carbon copy"
                />
              </div>
            )}

            {showBcc && (
              <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                <span className="text-xs font-medium text-gray-700 w-12">Bcc</span>
                <input
                  type="email"
                  value={email.bcc}
                  onChange={(e) => setEmail({ ...email, bcc: e.target.value })}
                  className="flex-1 text-sm text-gray-900 focus:outline-none"
                  placeholder="Blind carbon copy"
                />
              </div>
            )}

            {/* Subject */}
            <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
              <span className="text-xs font-medium text-gray-700 w-12">Subject</span>
              <input
                type="text"
                value={email.subject}
                onChange={(e) => setEmail({ ...email, subject: e.target.value })}
                className="flex-1 text-sm text-gray-900 focus:outline-none"
                placeholder="Subject"
              />
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between py-2 border-b border-gray-200 flex-wrap gap-1">
              <div className="flex items-center gap-1">
                {formattingTools.map((tool, i) => {
                  const Icon = tool.icon
                  return <button key={i} className="p-1.5 hover:bg-gray-100 rounded"><Icon className="w-3.5 h-3.5 text-gray-600" /></button>
                })}
                <div className="w-px h-4 bg-gray-300 mx-1" />
                <button className="p-1.5 hover:bg-gray-100 rounded"><Paperclip className="w-3.5 h-3.5 text-gray-600" /></button>
                <button className="p-1.5 hover:bg-gray-100 rounded"><Image className="w-3.5 h-3.5 text-gray-600" /></button>
                <button className="p-1.5 hover:bg-gray-100 rounded"><Smile className="w-3.5 h-3.5 text-gray-600" /></button>
              </div>
              <button onClick={() => setShowAIPanel(!showAIPanel)} className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium ${showAIPanel ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                <Sparkles className="w-3.5 h-3.5" />
                AI
              </button>
            </div>

            {/* Body */}
            <textarea
              rows={4}
              value={email.body}
              onChange={handleBodyChange}
              className="w-full text-sm text-gray-900 focus:outline-none resize-none placeholder-gray-400"
              placeholder="Type your message..."
            />

            {/* AI Panel */}
            {showAIPanel && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-3">
                <h4 className="text-xs font-semibold text-gray-700 mb-2">Quick Actions</h4>
                <div className="space-y-1">
                  {aiSuggestions.map((s, i) => (
                    <button key={i} className="w-full flex items-center justify-between p-2 bg-white hover:bg-gray-50 rounded text-left">
                      <span className="text-xs text-gray-700">{s.label}</span>
                      <ArrowRight className="w-3 h-3 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={handleSend}
              disabled={isSending || !email.to || !email.subject || !email.body}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {isSending ? (
                <>
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send
                </>
              )}
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
              <Save className="w-4 h-4" />
              Draft
            </button>
          </div>
          <span className="text-xs text-gray-500">{wordCount} words</span>
        </div>
      </div>
    </div>
  )
}

export default Compose