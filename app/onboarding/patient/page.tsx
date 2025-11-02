'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import axios from 'axios'

export default function PatientOnboarding() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [conditions, setConditions] = useState<string[]>([])
  const [currentCondition, setCurrentCondition] = useState('')
  const [location, setLocation] = useState({ city: '', country: '' })
  const [loading, setLoading] = useState(false)

  const handleAddCondition = () => {
    if (currentCondition.trim()) {
      setConditions([...conditions, currentCondition.trim()])
      setCurrentCondition('')
    }
  }

  const handleRemoveCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/users/patient`, {
        conditions,
        location,
        userType: 'patient'
      })
      
      // Store user data
      localStorage.setItem('user', JSON.stringify(response.data))
      localStorage.setItem('userType', 'patient')
      
      router.push('/dashboard/patient')
    } catch (error) {
      console.error('Error creating profile:', error)
      // For MVP, continue anyway
      localStorage.setItem('user', JSON.stringify({ conditions, location, userType: 'patient' }))
      localStorage.setItem('userType', 'patient')
      router.push('/dashboard/patient')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-700 mb-8 hover:text-primary-600 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-gray-100">
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-4xl font-extrabold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">Patient Profile Setup</h1>
              <span className="text-sm font-semibold text-gray-600 bg-gray-100 px-4 py-2 rounded-full">Step {step} of 2</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div 
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500 shadow-lg"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>

          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Tell us about your condition</h2>
              <p className="text-gray-600 mb-6">
                Enter your medical conditions or symptoms in natural language. 
                For example: "I have Brain Cancer" or "Lung Cancer"
              </p>
              
              <div className="mb-6">
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={currentCondition}
                    onChange={(e) => setCurrentCondition(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCondition()}
                    placeholder="e.g., I have Brain Cancer"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    onClick={handleAddCondition}
                    className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Add
                  </button>
                </div>

                {conditions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {conditions.map((condition, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm"
                      >
                        {condition}
                        <button
                          onClick={() => handleRemoveCondition(index)}
                          className="ml-2 text-primary-600 hover:text-primary-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={conditions.length === 0}
                className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                Continue <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Location (Optional)</h2>
              <p className="text-gray-600 mb-6">
                Enter your location to find nearby experts and trials. 
                You can always view all results regardless of location.
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={location.city}
                    onChange={(e) => setLocation({ ...location, city: e.target.value })}
                    placeholder="Enter your city"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    value={location.country}
                    onChange={(e) => setLocation({ ...location, country: e.target.value })}
                    placeholder="Enter your country"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                >
                  <ArrowLeft className="mr-2 w-5 h-5" />
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? 'Creating Profile...' : 'Complete Setup'}
                  {!loading && <ArrowRight className="ml-2 w-5 h-5" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

