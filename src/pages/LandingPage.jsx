import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import {
  Bot,
  Zap,
  Folder,
  MessageSquare,
  Shield,
  Smartphone,
  Sparkles,
  Users,
  Star,
  Clock,
  Mail,
  ShieldCheck,
  Download,
  Brain,
  BarChart3,
  Eye,
  ArrowRight,
  Play,
  Calendar,
  CheckCircle,
  Globe,
  Twitter,
  Facebook,
  Linkedin,
  Instagram
} from 'lucide-react'

const LandingPage = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: Bot,
      title: 'AI Email Summarization',
      desc: 'Get concise summaries of lengthy emails instantly.'
    },
    {
      icon: Zap,
      title: 'Urgency & Priority Detection',
      desc: 'Never miss important emails with AI-powered prioritization.'
    },
    {
      icon: Folder,
      title: 'Intelligent Email Categorization',
      desc: 'Automatically sort emails into relevant categories.'
    },
    {
      icon: MessageSquare,
      title: 'Smart Reply Suggestions',
      desc: 'AI-generated context-aware responses.'
    },
    {
      icon: Shield,
      title: 'Secure Email Integration',
      desc: 'Enterprise-grade encryption and privacy.'
    },
    {
      icon: Smartphone,
      title: 'Cross-Platform Experience',
      desc: 'Access anywhere, on any device.'
    }
  ]

  const workflowSteps = [
    {
      title: 'Secure Login',
      icon: ShieldCheck
    },
    {
      title: 'Email Fetching',
      icon: Download
    },
    {
      title: 'AI Processing',
      icon: Brain
    },
    {
      title: 'Analysis',
      icon: BarChart3
    },
    {
      title: 'Smart Replies',
      icon: MessageSquare
    },
    {
      title: 'Results Display',
      icon: Eye
    }
  ]

  const stats = [
    { value: '10,000+', label: 'Active Users', icon: Users },
    { value: '70%', label: 'Time Saved', icon: Clock },
    { value: '4.9/5', label: 'User Rating', icon: Star },
    { value: '24/7', label: 'Support', icon: Shield }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6">
        <div className="container mx-auto text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-8">
            <Sparkles className="w-4 h-4 mr-2 text-blue-600" />
            <span className="text-sm text-blue-700 font-medium">
              Trusted by 10,000+ professionals worldwide
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-blue-600">Reclaim Your Time</span>
            <br />
            <span className="text-gray-900">From Email Overload</span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            EmailGenie uses advanced AI to prioritize, summarize, and reply to your emails automatically.
            Focus on what matters while we handle your inbox.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <button 
              onClick={() => navigate('/signup')}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 text-lg font-medium flex items-center justify-center group shadow-lg shadow-blue-600/20"
            >
              Start Free Trial - 14 Days
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 text-lg font-medium flex items-center justify-center group">
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Watch Demo Video
            </button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.slice(0, 3).map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-600 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C0C0C0] flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Powerful AI Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to master your inbox
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-xl text-center"
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#C0C0C0] flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              )
            })}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-[#C0C0C0] flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple workflow, powerful results
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={index}
                  className="flex flex-col items-center group"
                >
                  <div className="w-20 h-20 rounded-full bg-[#C0C0C0] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 text-center">
                    {step.title}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto p-12 rounded-3xl bg-white border border-gray-200 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Ready to Transform Your Email Experience?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Join 10,000+ professionals who saved an average of 10 hours per week
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/signup')}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 text-lg font-medium flex items-center justify-center group shadow-lg shadow-blue-600/20"
              >
                Start 14-Day Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 text-lg font-medium flex items-center justify-center group">
                <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Schedule a Demo
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-6 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              No credit card required · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-gray-200 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Email<span className="text-blue-600">Genie</span>
                </h3>
              </div>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                AI-powered email management that saves you time and boosts productivity.
              </p>
              <div className="flex space-x-3">
                {[Twitter, Facebook, Linkedin, Instagram].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-base font-semibold text-gray-900 mb-4">
                Product
              </h4>
              <ul className="space-y-3">
                <li><a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Features</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">API</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-gray-900 mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Blog</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Careers</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Press</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-semibold text-gray-900 mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">Cookie Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">GDPR</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                © {new Date().getFullYear()} EmailGenie. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm">
                AI-powered email management for modern professionals
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage