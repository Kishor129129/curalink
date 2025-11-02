'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import axios from 'axios'

export default function ResearcherOnboarding() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    specialties: [] as string[],
    researchInterests: [] as string[],
    orcid: '',
    researchGate: '',
    availableForMeetings: false,
  })
  const [currentSpecialty, setCurrentSpecialty] = useState('')
  const [currentInterest, setCurrentInterest] = useState('')
  const [loading, setLoading] = useState(false)

  const specialtiesOptions = [
    'Oncology', 'Neurology', 'Immunology', 'Cardiology', 
    'Endocrinology', 'Gastroenterology', 'Pulmonology', 'Rheumatology'
  ]

  const handleAddSpecialty = (specialty: string) => {
    if (!formData.specialties.includes(specialty)) {
      setFormData({
        ...formData,
        specialties: [...formData.specialties, specialty]
      })
    }
  }

  const handleAddInterest = () => {
    if (currentInterest.trim() && !formData.researchInterests.includes(currentInterest.trim())) {
      setFormData({
        ...formData,
        researchInterests: [...formData.researchInterests, currentInterest.trim()]
      })
      setCurrentInterest('')
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/users/researcher`, {
        ...formData,
        userType: 'researcher'
      })
      
      localStorage.setItem('user', JSON.stringify(response.data))
      localStorage.setItem('userType', 'researcher')
      
      router.push('/dashboard/researcher')
    } catch (error) {
      console.error('Error creating profile:', error)
      // For MVP, continue anyway
      localStorage.setItem('user', JSON.stringify({ ...formData, userType: 'researcher' }))
      localStorage.setItem('userType', 'researcher')
      router.push('/dashboard/researcher')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-600 mb-8 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900">Researcher Profile Setup</h1>
              <span className="text-sm text-gray-500">Step {step} of 2</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>

          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Your Expertise</h2>
              <p className="text-gray-600 mb-6">
                Select your specialties and research interests to connect with relevant opportunities
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Specialties
                </label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {specialtiesOptions.map((spec) => (
                    <button
                      key={spec}
                      onClick={() => handleAddSpecialty(spec)}
                      disabled={formData.specialties.includes(spec)}
                      className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                        formData.specialties.includes(spec)
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
                {formData.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                      >
                        {spec}
                        <button
                          onClick={() => setFormData({
                            ...formData,
                            specialties: formData.specialties.filter(s => s !== spec)
                          })}
                          className="ml-2 text-purple-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Research Interests
                </label>
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={currentInterest}
                    onChange={(e) => setCurrentInterest(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddInterest()}
                    placeholder="e.g., Immunotherapy, Clinical AI, Gene Therapy"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    onClick={handleAddInterest}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                {formData.researchInterests.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.researchInterests.map((interest, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                      >
                        {interest}
                        <button
                          onClick={() => setFormData({
                            ...formData,
                            researchInterests: formData.researchInterests.filter((_, i) => i !== idx)
                          })}
                          className="ml-2 text-purple-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={formData.specialties.length === 0}
                className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                Continue <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Additional Information (Optional)</h2>
              <p className="text-gray-600 mb-6">
                Link your profiles to auto-import publications and credentials
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ORCID ID
                  </label>
                  <input
                    type="text"
                    value={formData.orcid}
                    onChange={(e) => setFormData({ ...formData, orcid: e.target.value })}
                    placeholder="0000-0000-0000-0000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ResearchGate Profile URL
                  </label>
                  <input
                    type="text"
                    value={formData.researchGate}
                    onChange={(e) => setFormData({ ...formData, researchGate: e.target.value })}
                    placeholder="https://www.researchgate.net/profile/..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="available"
                    checked={formData.availableForMeetings}
                    onChange={(e) => setFormData({ ...formData, availableForMeetings: e.target.checked })}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <label htmlFor="available" className="ml-2 text-sm text-gray-700">
                    Available for patient meetings
                  </label>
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
                  className="flex-1 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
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

