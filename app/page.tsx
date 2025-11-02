'use client'

import { useRouter } from 'next/navigation'
import { ArrowRight, Heart, Search, Users, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react'

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Platform
          </div>
          <h1 className="text-7xl md:text-8xl font-extrabold text-gray-900 mb-6 leading-tight">
            Welcome to <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-primary-600 bg-clip-text text-transparent animate-gradient">CuraLink</span>
          </h1>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
            Connecting <span className="font-semibold text-primary-600">patients</span> and <span className="font-semibold text-purple-600">researchers</span> to discover relevant clinical trials, 
            medical publications, and health experts
          </p>
          <div className="flex items-center justify-center gap-8 text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Free Access</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Trusted Platform</span>
            </div>
          </div>
        </div>

        {/* Main CTAs */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mb-20">
          {/* Patient Card */}
          <div 
            onClick={() => router.push('/onboarding/patient')}
            className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 cursor-pointer hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 border-2 border-transparent hover:border-primary-500/50 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-6 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-center mb-4 text-gray-900 group-hover:text-primary-600 transition-colors">
                I am a Patient or Caregiver
              </h2>
              <p className="text-gray-600 text-center mb-8 text-lg leading-relaxed">
                Find clinical trials, health experts, and medical publications tailored to your condition
              </p>
              <div className="flex items-center justify-center text-primary-600 font-bold text-lg group-hover:gap-3 transition-all">
                Get Started <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </div>

          {/* Researcher Card */}
          <div 
            onClick={() => router.push('/onboarding/researcher')}
            className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 cursor-pointer hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 border-2 border-transparent hover:border-purple-500/50 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mb-6 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <Search className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-center mb-4 text-gray-900 group-hover:text-purple-600 transition-colors">
                I am a Researcher
              </h2>
              <p className="text-gray-600 text-center mb-8 text-lg leading-relaxed">
                Connect with collaborators, manage clinical trials, and engage with the research community
              </p>
              <div className="flex items-center justify-center text-purple-600 font-bold text-lg group-hover:gap-3 transition-all">
                Get Started <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900">Clinical Trials</h3>
            <p className="text-gray-600 leading-relaxed">Discover relevant trials based on your condition with AI-powered matching</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900">Health Experts</h3>
            <p className="text-gray-600 leading-relaxed">Connect with world-class specialists in your field of interest</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 shadow-md">
              <Search className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900">Publications</h3>
            <p className="text-gray-600 leading-relaxed">Access latest research with AI-generated summaries and insights</p>
          </div>
        </div>
      </div>
    </div>
  )
}

