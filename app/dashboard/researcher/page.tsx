'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Search, Users, BookOpen, MessageSquare, Star, 
  Plus, LogOut, ClipboardList 
} from 'lucide-react'
import axios from 'axios'

export default function ResearcherDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'collaborators' | 'trials' | 'forums' | 'favorites'>('dashboard')
  const [trials, setTrials] = useState<any[]>([])
  const [collaborators, setCollaborators] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Search and filter states
  const [collaboratorSearch, setCollaboratorSearch] = useState('')
  const [forumPosts, setForumPosts] = useState<any[]>([])
  
  // Functional states
  const [favorites, setFavorites] = useState<any[]>([])
  const [connectedCollaborators, setConnectedCollaborators] = useState<number[]>([])
  const [showTrialModal, setShowTrialModal] = useState(false)
  const [showForumModal, setShowForumModal] = useState(false)
  const [newTrial, setNewTrial] = useState({
    title: '',
    description: '',
    phase: 'Phase 1',
    status: 'Recruiting',
    location: '',
    eligibility: '',
    targetParticipants: 100
  })
  const [newForumPost, setNewForumPost] = useState({ title: '', content: '', category: 'Cancer Research' })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    const userType = localStorage.getItem('userType')
    
    if (!userData || userType !== 'researcher') {
      router.push('/')
      return
    }

    setUser(JSON.parse(userData))
    loadDashboardData()
    loadFavorites()
    loadConnectedCollaborators()
    loadForumPosts()
  }, [])
  
  const loadFavorites = () => {
    const saved = localStorage.getItem('researcherFavorites')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }
  
  const loadConnectedCollaborators = () => {
    const saved = localStorage.getItem('connectedCollaborators')
    if (saved) {
      setConnectedCollaborators(JSON.parse(saved))
    }
  }
  
  const loadForumPosts = () => {
    // Load patient forum posts from localStorage
    const saved = localStorage.getItem('forumPosts')
    if (saved) {
      setForumPosts(JSON.parse(saved))
    }
  }
  
  const toggleFavorite = (itemType: string, itemId: number) => {
    const favKey = `${itemType}_${itemId}`
    const newFavorites = favorites.includes(favKey)
      ? favorites.filter(f => f !== favKey)
      : [...favorites, favKey]
    setFavorites(newFavorites)
    localStorage.setItem('researcherFavorites', JSON.stringify(newFavorites))
  }
  
  const handleConnectCollaborator = (collabId: number, collabName: string) => {
    if (connectedCollaborators.includes(collabId)) {
      alert(`Already connected to ${collabName}`)
      return
    }
    const updated = [...connectedCollaborators, collabId]
    setConnectedCollaborators(updated)
    localStorage.setItem('connectedCollaborators', JSON.stringify(updated))
    alert(`Connection request sent to ${collabName}. They will be notified.`)
  }
  
  const handleAddTrial = () => {
    if (!newTrial.title || !newTrial.description) {
      alert('Please fill in title and description')
      return
    }
    const trial = {
      id: Date.now(),
      ...newTrial,
      participants: 0,
      created_at: new Date().toISOString()
    }
    const updated = [trial, ...trials]
    setTrials(updated)
    localStorage.setItem('researcherTrials', JSON.stringify(updated))
    setNewTrial({
      title: '',
      description: '',
      phase: 'Phase 1',
      status: 'Recruiting',
      location: '',
      eligibility: '',
      targetParticipants: 100
    })
    setShowTrialModal(false)
    alert('Clinical trial added successfully!')
  }
  
  const handleReplyToForum = (postId: number) => {
    alert('Reply functionality: As a researcher, you can reply to patient questions. In a full implementation, this would open a reply form.')
  }
  
  const handleCreateForumPost = () => {
    if (!newForumPost.title || !newForumPost.content) {
      alert('Please fill in both title and content')
      return
    }
    const post = {
      id: Date.now(),
      ...newForumPost,
      author: 'Researcher',
      replies: 0,
      createdAt: new Date().toISOString()
    }
    const updated = [post, ...forumPosts]
    setForumPosts(updated)
    localStorage.setItem('forumPosts', JSON.stringify(updated))
    setNewForumPost({ title: '', content: '', category: 'Cancer Research' })
    setShowForumModal(false)
    alert('Your question has been posted!')
  }
  
  const filteredCollaborators = collaborators.filter(collab => {
    if (collaboratorSearch === '') return true
    const searchLower = collaboratorSearch.toLowerCase()
    return collab.name.toLowerCase().includes(searchLower) ||
      collab.specialty.toLowerCase().includes(searchLower) ||
      collab.researchInterests.some((i: string) => i.toLowerCase().includes(searchLower))
  })
  
  const favoriteItems = {
    collaborators: collaborators.filter(c => favorites.includes(`collaborator_${c.id}`)),
    trials: trials.filter(t => favorites.includes(`trial_${t.id}`)),
    publications: [
      { id: 1, title: 'Advances in Immunotherapy', journal: 'Nature Medicine', year: 2024 },
      { id: 2, title: 'Clinical Trial Design', journal: 'The Lancet', year: 2024 },
    ].filter(p => favorites.includes(`publication_${p.id}`))
  }

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Load saved trials from localStorage
      const savedTrials = localStorage.getItem('researcherTrials')
      if (savedTrials) {
        setTrials(JSON.parse(savedTrials))
      } else {
        // Initial mock data
        const initialTrials = [
          {
            id: 1,
            title: 'Immunotherapy Study for Brain Cancer',
            phase: 'Phase 2',
            status: 'Recruiting',
            participants: 45,
            target: 100,
            description: 'Investigating novel immunotherapy approaches',
            location: 'New York, USA',
            eligibility: 'Adults 18+ with glioblastoma'
          },
          {
            id: 2,
            title: 'Gene Therapy Trial',
            phase: 'Phase 1',
            status: 'Recruiting',
            participants: 12,
            target: 30,
            description: 'Early phase gene therapy investigation',
            location: 'Boston, USA',
            eligibility: 'Patients with specific genetic markers'
          }
        ]
        setTrials(initialTrials)
        localStorage.setItem('researcherTrials', JSON.stringify(initialTrials))
      }
      
      setCollaborators([
        {
          id: 1,
          name: 'Dr. Emily Watson',
          specialty: 'Immunology',
          institution: 'Stanford University',
          researchInterests: ['Immunotherapy', 'Cancer Research'],
          recentPublications: 3
        },
        {
          id: 2,
          name: 'Dr. James Lee',
          specialty: 'Oncology',
          institution: 'Mayo Clinic',
          researchInterests: ['Clinical Trials', 'Personalized Medicine'],
          recentPublications: 5
        },
        {
          id: 3,
          name: 'Dr. Maria Rodriguez',
          specialty: 'Neurology',
          institution: 'Johns Hopkins',
          researchInterests: ['Brain Cancer', 'Clinical Trials'],
          recentPublications: 4
        }
      ])
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('userType')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-indigo-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">CuraLink</h1>
          <div className="flex items-center gap-6">
            <span className="text-gray-700 font-medium">Welcome, Researcher</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200 font-medium"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: ClipboardList },
            { id: 'collaborators', label: 'Collaborators', icon: Users },
            { id: 'trials', label: 'My Trials', icon: Search },
            { id: 'forums', label: 'Forums', icon: MessageSquare },
            { id: 'favorites', label: 'Favorites', icon: Star },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === id
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg scale-105'
                  : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-md border border-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </div>

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Clinical Trials</h2>
              <button 
                onClick={() => setShowTrialModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
              >
                <Plus className="w-5 h-5" />
                Add New Trial
              </button>
            </div>
            
            {showTrialModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                  <h3 className="text-2xl font-bold mb-6">Add New Clinical Trial</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Trial Title *</label>
                      <input
                        type="text"
                        value={newTrial.title}
                        onChange={(e) => setNewTrial({...newTrial, title: e.target.value})}
                        placeholder="Enter trial title..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Description *</label>
                      <textarea
                        value={newTrial.description}
                        onChange={(e) => setNewTrial({...newTrial, description: e.target.value})}
                        placeholder="Enter trial description..."
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Phase</label>
                        <select
                          value={newTrial.phase}
                          onChange={(e) => setNewTrial({...newTrial, phase: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        >
                          <option>Phase 1</option>
                          <option>Phase 2</option>
                          <option>Phase 3</option>
                          <option>Phase 4</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <select
                          value={newTrial.status}
                          onChange={(e) => setNewTrial({...newTrial, status: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        >
                          <option>Recruiting</option>
                          <option>Not Yet Recruiting</option>
                          <option>Completed</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Location</label>
                      <input
                        type="text"
                        value={newTrial.location}
                        onChange={(e) => setNewTrial({...newTrial, location: e.target.value})}
                        placeholder="e.g., New York, USA"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Eligibility Criteria</label>
                      <textarea
                        value={newTrial.eligibility}
                        onChange={(e) => setNewTrial({...newTrial, eligibility: e.target.value})}
                        placeholder="Enter eligibility criteria..."
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Target Participants</label>
                      <input
                        type="number"
                        value={newTrial.targetParticipants}
                        onChange={(e) => setNewTrial({...newTrial, targetParticipants: parseInt(e.target.value)})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleAddTrial}
                        className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                      >
                        Add Trial
                      </button>
                      <button
                        onClick={() => {
                          setShowTrialModal(false)
                          setNewTrial({
                            title: '',
                            description: '',
                            phase: 'Phase 1',
                            status: 'Recruiting',
                            location: '',
                            eligibility: '',
                            targetParticipants: 100
                          })
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="grid md:grid-cols-2 gap-4">
              {trials.map((trial) => (
                <div key={trial.id} className="bg-white rounded-lg shadow p-6">
                  <h3 className="font-semibold text-lg mb-2">{trial.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{trial.description}</p>
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="text-gray-600">{trial.participants} / {trial.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${(trial.participants / trial.target) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span>{trial.phase}</span>
                    <span className={`px-2 py-1 rounded ${trial.status === 'Recruiting' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                      {trial.status}
                    </span>
                  </div>
                  <button 
                    onClick={() => {
                      const updated = prompt(`Update participants for "${trial.title}":\n\nCurrent: ${trial.participants}/${trial.target}\n\nEnter new participant count:`, trial.participants.toString())
                      if (updated && !isNaN(parseInt(updated))) {
                        const updatedTrials = trials.map(t => 
                          t.id === trial.id ? {...t, participants: parseInt(updated)} : t
                        )
                        setTrials(updatedTrials)
                        localStorage.setItem('researcherTrials', JSON.stringify(updatedTrials))
                        alert('Trial updated successfully!')
                      }
                    }}
                    className="w-full px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 text-sm"
                  >
                    Manage Trial
                  </button>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Potential Collaborators</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {collaborators.slice(0, 4).map((collab) => (
                  <div key={collab.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-1">{collab.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{collab.specialty} • {collab.institution}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {collab.researchInterests.map((interest: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{collab.recentPublications} recent publications</p>
                    <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                      Send Connection Request
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Forum Activity</h2>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Patient Questions Awaiting Response</h3>
                  <span className="text-sm text-gray-500">3 new</span>
                </div>
                <div className="space-y-3">
                  {[
                    { id: 1, question: 'What are the latest treatments for glioblastoma?', category: 'Cancer Research' },
                    { id: 2, question: 'What to expect in Phase 2 trials?', category: 'Clinical Trials' },
                  ].map((item) => (
                    <div key={item.id} className="border-l-4 border-purple-600 pl-4 py-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{item.category}</span>
                      <p className="mt-2 text-gray-700">{item.question}</p>
                      <button className="mt-2 text-purple-600 hover:text-purple-700 text-sm">
                        Reply →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'collaborators' && (
          <div>
            <div className="mb-6 flex gap-4">
              <input
                type="text"
                value={collaboratorSearch}
                onChange={(e) => setCollaboratorSearch(e.target.value)}
                placeholder="Search collaborators by name, specialty, or keywords..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {filteredCollaborators.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-gray-500">
                  No collaborators found matching your search.
                </div>
              ) : (
                filteredCollaborators.map((collab) => (
                  <div key={collab.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-1">{collab.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{collab.specialty} • {collab.institution}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {collab.researchInterests.map((interest: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mb-4">{collab.recentPublications} recent publications</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleConnectCollaborator(collab.id, collab.name)}
                        className={`flex-1 px-4 py-2 rounded-lg text-sm transition-all ${
                          connectedCollaborators.includes(collab.id)
                            ? 'bg-purple-700 text-white'
                            : 'bg-purple-600 text-white hover:bg-purple-700'
                        }`}
                      >
                        {connectedCollaborators.includes(collab.id) ? 'Connected' : 'Connect'}
                      </button>
                      <button 
                        onClick={() => alert(`Profile:\n\n${collab.name}\n${collab.specialty}\n${collab.institution}\n\nResearch Interests: ${collab.researchInterests.join(', ')}\n\nRecent Publications: ${collab.recentPublications}`)}
                        className="flex-1 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 text-sm"
                      >
                        View Profile
                      </button>
                      <button 
                        onClick={() => toggleFavorite('collaborator', collab.id)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all ${
                          favorites.includes(`collaborator_${collab.id}`)
                            ? 'bg-yellow-50 border border-yellow-500 text-yellow-700'
                            : 'border border-gray-300 hover:bg-gray-50'
                        }`}
                        title="Add to favorites"
                      >
                        <Star className={`w-4 h-4 ${favorites.includes(`collaborator_${collab.id}`) ? 'fill-current text-yellow-500' : ''}`} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'trials' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Manage Clinical Trials</h2>
              <button 
                onClick={() => setShowTrialModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
              >
                <Plus className="w-5 h-5" />
                Add New Trial
              </button>
            </div>
            
            {showTrialModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                  <h3 className="text-2xl font-bold mb-6">Add New Clinical Trial</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Trial Title *</label>
                      <input
                        type="text"
                        value={newTrial.title}
                        onChange={(e) => setNewTrial({...newTrial, title: e.target.value})}
                        placeholder="Enter trial title..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Description *</label>
                      <textarea
                        value={newTrial.description}
                        onChange={(e) => setNewTrial({...newTrial, description: e.target.value})}
                        placeholder="Enter trial description..."
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Phase</label>
                        <select
                          value={newTrial.phase}
                          onChange={(e) => setNewTrial({...newTrial, phase: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        >
                          <option>Phase 1</option>
                          <option>Phase 2</option>
                          <option>Phase 3</option>
                          <option>Phase 4</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <select
                          value={newTrial.status}
                          onChange={(e) => setNewTrial({...newTrial, status: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        >
                          <option>Recruiting</option>
                          <option>Not Yet Recruiting</option>
                          <option>Completed</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Location</label>
                      <input
                        type="text"
                        value={newTrial.location}
                        onChange={(e) => setNewTrial({...newTrial, location: e.target.value})}
                        placeholder="e.g., New York, USA"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Eligibility Criteria</label>
                      <textarea
                        value={newTrial.eligibility}
                        onChange={(e) => setNewTrial({...newTrial, eligibility: e.target.value})}
                        placeholder="Enter eligibility criteria..."
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Target Participants</label>
                      <input
                        type="number"
                        value={newTrial.targetParticipants}
                        onChange={(e) => setNewTrial({...newTrial, targetParticipants: parseInt(e.target.value)})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleAddTrial}
                        className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                      >
                        Add Trial
                      </button>
                      <button
                        onClick={() => {
                          setShowTrialModal(false)
                          setNewTrial({
                            title: '',
                            description: '',
                            phase: 'Phase 1',
                            status: 'Recruiting',
                            location: '',
                            eligibility: '',
                            targetParticipants: 100
                          })
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              {trials.length === 0 ? (
                <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow">
                  No trials yet. Click "Add New Trial" to create your first clinical trial.
                </div>
              ) : (
                trials.map((trial) => (
                  <div key={trial.id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{trial.title}</h3>
                        <p className="text-gray-600 mb-4">{trial.description}</p>
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-gray-600">Recruitment Progress</span>
                            <span className="text-gray-600">{trial.participants} / {trial.target}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-purple-600 h-2 rounded-full"
                              style={{ width: `${(trial.participants / trial.target) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{trial.phase}</span>
                          <span className={`px-2 py-1 rounded ${trial.status === 'Recruiting' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                            {trial.status}
                          </span>
                          {trial.location && <span>{trial.location}</span>}
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleFavorite('trial', trial.id)}
                        className={`ml-4 transition-colors ${
                          favorites.includes(`trial_${trial.id}`) 
                            ? 'text-yellow-500' 
                            : 'text-gray-400 hover:text-purple-600'
                        }`}
                      >
                        <Star className={`w-6 h-6 ${favorites.includes(`trial_${trial.id}`) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const updated = prompt(`Update participants for "${trial.title}":\n\nCurrent: ${trial.participants}/${trial.target}\n\nEnter new participant count:`, trial.participants.toString())
                          if (updated && !isNaN(parseInt(updated))) {
                            const updatedTrials = trials.map(t => 
                              t.id === trial.id ? {...t, participants: parseInt(updated)} : t
                            )
                            setTrials(updatedTrials)
                            localStorage.setItem('researcherTrials', JSON.stringify(updatedTrials))
                            alert('Trial updated successfully!')
                          }
                        }}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
                      >
                        Edit Trial
                      </button>
                      <button 
                        onClick={() => alert(`Trial Details:\n\n${trial.title}\n\n${trial.description}\n\nPhase: ${trial.phase}\nStatus: ${trial.status}\nParticipants: ${trial.participants}/${trial.target}\nLocation: ${trial.location || 'N/A'}\nEligibility: ${trial.eligibility || 'N/A'}`)}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                      >
                        View Details
                      </button>
                      <button 
                        onClick={() => alert(`AI-Generated Summary:\n\n${trial.title}\n\nThis ${trial.phase} trial focuses on ${trial.description.toLowerCase()}. Currently ${trial.status.toLowerCase()} with ${trial.participants} of ${trial.target} target participants enrolled.`)}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                      >
                        Generate Summary
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'forums' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Forum Management</h2>
              <div className="flex gap-2">
                <button 
                  onClick={() => alert('Create Community: Researchers can create discussion communities. In a full implementation, this would open a community creation form.')}
                  className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-all"
                >
                  Create Community
                </button>
                <button 
                  onClick={() => setShowForumModal(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
                >
                  Ask Question
                </button>
              </div>
            </div>
            
            {showForumModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <h3 className="text-2xl font-bold mb-4">Ask a Question</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <select
                        value={newForumPost.category}
                        onChange={(e) => setNewForumPost({...newForumPost, category: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      >
                        <option>Cancer Research</option>
                        <option>Clinical Trials</option>
                        <option>Treatment Options</option>
                        <option>General Questions</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Title</label>
                      <input
                        type="text"
                        value={newForumPost.title}
                        onChange={(e) => setNewForumPost({...newForumPost, title: e.target.value})}
                        placeholder="Enter your question title..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Question</label>
                      <textarea
                        value={newForumPost.content}
                        onChange={(e) => setNewForumPost({...newForumPost, content: e.target.value})}
                        placeholder="Enter your question details..."
                        rows={6}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleCreateForumPost}
                        className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                      >
                        Post Question
                      </button>
                      <button
                        onClick={() => {
                          setShowForumModal(false)
                          setNewForumPost({ title: '', content: '', category: 'Cancer Research' })
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-3">Patient Questions Awaiting Response</h3>
                {forumPosts.filter(p => p.author === 'Patient').length === 0 ? (
                  <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow">
                    No patient questions yet.
                  </div>
                ) : (
                  forumPosts.filter(p => p.author === 'Patient').map((post) => (
                    <div key={post.id} className="bg-white rounded-lg shadow p-6 mb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{post.category}</span>
                          </div>
                          <h3 className="font-semibold text-lg mb-1">{post.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">By {post.author} • {post.replies} replies</p>
                          {post.content && (
                            <p className="text-sm text-gray-700 mt-2">{post.content}</p>
                          )}
                        </div>
                        <button 
                          onClick={() => handleReplyToForum(post.id)}
                          className="ml-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm whitespace-nowrap"
                        >
                          Reply
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">All Forum Posts</h3>
                {forumPosts.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow">
                    No forum posts yet.
                  </div>
                ) : (
                  forumPosts.map((post) => (
                    <div key={post.id} className="bg-white rounded-lg shadow p-6 mb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{post.category}</span>
                            {post.author === 'Researcher' && (
                              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">Researcher</span>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg mb-1">{post.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">By {post.author} • {post.replies} replies</p>
                          {post.content && (
                            <p className="text-sm text-gray-700 mt-2">{post.content.substring(0, 150)}...</p>
                          )}
                        </div>
                        <button 
                          onClick={() => alert(`Forum Post:\n\n${post.title}\n\n${post.content}\n\nCategory: ${post.category}\nAuthor: ${post.author}\nReplies: ${post.replies}`)}
                          className="ml-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm whitespace-nowrap"
                        >
                          View Discussion
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Favorites</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Saved Collaborators ({favoriteItems.collaborators.length})</h3>
                {favoriteItems.collaborators.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow">
                    No saved collaborators yet. Click the star icon on collaborators to save them.
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {favoriteItems.collaborators.map((collab) => (
                      <div key={collab.id} className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{collab.name}</h4>
                            <p className="text-gray-600 text-sm">{collab.specialty} • {collab.institution}</p>
                          </div>
                          <button 
                            onClick={() => toggleFavorite('collaborator', collab.id)}
                            className="text-yellow-500 hover:text-yellow-600"
                          >
                            <Star className="w-5 h-5 fill-current" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Saved Clinical Trials ({favoriteItems.trials.length})</h3>
                {favoriteItems.trials.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow">
                    No saved trials yet. Click the star icon on trials to save them.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {favoriteItems.trials.map((trial) => (
                      <div key={trial.id} className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-2">{trial.title}</h4>
                            <p className="text-gray-600 text-sm">{trial.description}</p>
                          </div>
                          <button 
                            onClick={() => toggleFavorite('trial', trial.id)}
                            className="text-yellow-500 hover:text-yellow-600"
                          >
                            <Star className="w-5 h-5 fill-current" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Saved Publications ({favoriteItems.publications.length})</h3>
                {favoriteItems.publications.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow">
                    No saved publications yet.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {favoriteItems.publications.map((pub) => (
                      <div key={pub.id} className="bg-white rounded-lg shadow p-6">
                        <h4 className="font-semibold mb-2">{pub.title}</h4>
                        <p className="text-gray-600 text-sm">{pub.journal} ({pub.year})</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

