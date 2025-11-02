'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  BookOpen, Users, Search, MessageSquare, Star, 
  Heart, LogOut, MapPin
} from 'lucide-react'
import axios from 'axios'

export default function PatientDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'experts' | 'trials' | 'publications' | 'forums' | 'favorites'>('dashboard')
  const [trials, setTrials] = useState<any[]>([])
  const [experts, setExperts] = useState<any[]>([])
  const [publications, setPublications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Search and filter states
  const [trialSearch, setTrialSearch] = useState('')
  const [trialPhase, setTrialPhase] = useState('All Phases')
  const [trialStatus, setTrialStatus] = useState('All Status')
  const [expertSearch, setExpertSearch] = useState('')
  const [publicationSearch, setPublicationSearch] = useState('')
  
  // Favorites and follows
  const [favorites, setFavorites] = useState<any[]>([])
  const [followedExperts, setFollowedExperts] = useState<number[]>([])
  
  // Forum state
  const [forumPosts, setForumPosts] = useState<any[]>([])
  const [showPostModal, setShowPostModal] = useState(false)
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'Cancer Research' })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    const userType = localStorage.getItem('userType')
    
    if (!userData || userType !== 'patient') {
      router.push('/')
      return
    }

    setUser(JSON.parse(userData))
    loadDashboardData()
    loadFavorites()
    loadFollowedExperts()
    loadForumPosts()
  }, [])
  
  const loadFavorites = () => {
    const saved = localStorage.getItem('favorites')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }
  
  const loadFollowedExperts = () => {
    const saved = localStorage.getItem('followedExperts')
    if (saved) {
      setFollowedExperts(JSON.parse(saved))
    }
  }
  
  const loadForumPosts = () => {
    const saved = localStorage.getItem('forumPosts')
    if (saved) {
      setForumPosts(JSON.parse(saved))
    } else {
      // Initial mock posts
      const initialPosts = [
        { id: 1, category: 'Cancer Research', title: 'Latest treatments for glioblastoma?', author: 'Patient', replies: 3, content: 'I was recently diagnosed and looking for the latest treatment options.' },
        { id: 2, category: 'Clinical Trials', title: 'What to expect in Phase 2 trials?', author: 'Patient', replies: 5, content: 'Can someone explain what happens during Phase 2 clinical trials?' },
      ]
      setForumPosts(initialPosts)
      localStorage.setItem('forumPosts', JSON.stringify(initialPosts))
    }
  }
  
  const toggleFavorite = (itemType: string, itemId: number) => {
    const favKey = `${itemType}_${itemId}`
    const newFavorites = favorites.includes(favKey)
      ? favorites.filter(f => f !== favKey)
      : [...favorites, favKey]
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }
  
  const toggleFollowExpert = (expertId: number) => {
    const newFollowed = followedExperts.includes(expertId)
      ? followedExperts.filter(id => id !== expertId)
      : [...followedExperts, expertId]
    setFollowedExperts(newFollowed)
    localStorage.setItem('followedExperts', JSON.stringify(newFollowed))
  }
  
  const handleRequestMeeting = (expertName: string) => {
    alert(`Meeting request sent to ${expertName}. They will be notified and will respond soon.`)
  }
  
  const handleCreatePost = () => {
    if (!newPost.title || !newPost.content) {
      alert('Please fill in both title and content')
      return
    }
    const post = {
      id: Date.now(),
      ...newPost,
      author: 'Patient',
      replies: 0,
      createdAt: new Date().toISOString()
    }
    const updated = [post, ...forumPosts]
    setForumPosts(updated)
    localStorage.setItem('forumPosts', JSON.stringify(updated))
    setNewPost({ title: '', content: '', category: 'Cancer Research' })
    setShowPostModal(false)
    alert('Your question has been posted! Researchers will respond soon.')
  }
  
  // Filter functions
  const filteredTrials = trials.filter(trial => {
    const matchesSearch = trialSearch === '' || 
      trial.title.toLowerCase().includes(trialSearch.toLowerCase()) ||
      trial.summary.toLowerCase().includes(trialSearch.toLowerCase())
    const matchesPhase = trialPhase === 'All Phases' || trial.phase === trialPhase
    const matchesStatus = trialStatus === 'All Status' || trial.status === trialStatus
    return matchesSearch && matchesPhase && matchesStatus
  })
  
  const filteredExperts = experts.filter(expert => {
    if (expertSearch === '') return true
    const searchLower = expertSearch.toLowerCase()
    return expert.name.toLowerCase().includes(searchLower) ||
      expert.specialty.toLowerCase().includes(searchLower) ||
      expert.researchInterests.some((i: string) => i.toLowerCase().includes(searchLower))
  })
  
  const filteredPublications = publications.filter(pub => {
    if (publicationSearch === '') return true
    const searchLower = publicationSearch.toLowerCase()
    return pub.title.toLowerCase().includes(searchLower) ||
      pub.authors.toLowerCase().includes(searchLower) ||
      pub.journal.toLowerCase().includes(searchLower)
  })
  
  const favoriteItems = {
    trials: trials.filter(t => favorites.includes(`trial_${t.id}`)),
    experts: experts.filter(e => favorites.includes(`expert_${e.id}`)),
    publications: publications.filter(p => favorites.includes(`publication_${p.id}`))
  }

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Load personalized content based on user conditions
      const userData = JSON.parse(localStorage.getItem('user') || '{}')
      const conditions = userData.conditions || []
      
      // Fetch trials, experts, publications
      // For MVP, using mock data
      setTrials([
        {
          id: 1,
          title: 'Immunotherapy for Brain Cancer',
          phase: 'Phase 2',
          status: 'Recruiting',
          location: 'New York, USA',
          summary: 'Investigating novel immunotherapy approaches for glioblastoma patients',
          contactEmail: 'trials@nyuhospital.com'
        },
        {
          id: 2,
          title: 'Targeted Therapy for Lung Cancer',
          phase: 'Phase 3',
          status: 'Recruiting',
          location: 'Boston, USA',
          summary: 'Randomized trial comparing targeted therapy vs standard care',
          contactEmail: 'research@massgeneral.org'
        }
      ])
      
      setExperts([
        {
          id: 1,
          name: 'Dr. Sarah Johnson',
          specialty: 'Oncology',
          institution: 'Harvard Medical School',
          location: 'Boston, USA',
          researchInterests: ['Immunotherapy', 'Brain Cancer']
        },
        {
          id: 2,
          name: 'Dr. Michael Chen',
          specialty: 'Neurology',
          institution: 'Johns Hopkins',
          location: 'Baltimore, USA',
          researchInterests: ['Glioblastoma', 'Clinical Trials']
        }
      ])
      
      setPublications([
        {
          id: 1,
          title: 'Advances in Glioblastoma Treatment',
          authors: 'Johnson S, et al.',
          journal: 'Nature Medicine',
          year: 2024,
          summary: 'Recent breakthroughs in immunotherapy for brain cancer patients'
        },
        {
          id: 2,
          title: 'Personalized Medicine in Oncology',
          authors: 'Chen M, et al.',
          journal: 'The Lancet',
          year: 2024,
          summary: 'Review of personalized treatment approaches for cancer patients'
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">CuraLink</h1>
          <div className="flex items-center gap-6">
            <span className="text-gray-700 font-medium">Welcome, Patient</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200 font-medium"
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
            { id: 'dashboard', label: 'Dashboard', icon: Heart },
            { id: 'experts', label: 'Health Experts', icon: Users },
            { id: 'trials', label: 'Clinical Trials', icon: Search },
            { id: 'publications', label: 'Publications', icon: BookOpen },
            { id: 'forums', label: 'Forums', icon: MessageSquare },
            { id: 'favorites', label: 'Favorites', icon: Star },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === id
                  ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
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
            <div>
              <h2 className="text-2xl font-bold mb-4">Recommended Clinical Trials</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {trials.slice(0, 4).map((trial) => (
                  <div key={trial.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-2">{trial.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{trial.summary}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{trial.phase}</span>
                      <span className={`px-2 py-1 rounded ${trial.status === 'Recruiting' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                        {trial.status}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {trial.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Recommended Health Experts</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {experts.slice(0, 4).map((expert) => (
                  <div key={expert.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-1">{expert.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{expert.specialty} • {expert.institution}</p>
                    <p className="text-gray-500 text-xs mb-3">{expert.location}</p>
                    <div className="flex flex-wrap gap-2">
                      {expert.researchInterests.map((interest: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                    <button 
                      onClick={() => toggleFollowExpert(expert.id)}
                      className={`mt-4 text-sm font-medium transition-colors ${
                        followedExperts.includes(expert.id)
                          ? 'text-primary-700'
                          : 'text-primary-600 hover:text-primary-700'
                      }`}
                    >
                      {followedExperts.includes(expert.id) ? '✓ Following' : 'Follow Expert'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Latest Publications</h2>
              <div className="space-y-4">
                {publications.slice(0, 3).map((pub) => (
                  <div key={pub.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-2">{pub.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{pub.authors} • {pub.journal} ({pub.year})</p>
                    <p className="text-gray-700">{pub.summary}</p>
                    <button 
                      onClick={() => window.open(`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(pub.title)}`, '_blank')}
                      className="mt-3 text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      Read Full Paper →
                    </button>
                    <button 
                      onClick={() => toggleFavorite('publication', pub.id)}
                      className="mt-2 ml-3 text-yellow-500 hover:text-yellow-600 text-sm"
                    >
                      <Star className={`w-4 h-4 inline ${favorites.includes(`publication_${pub.id}`) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experts' && (
          <div>
            <div className="mb-6 flex gap-4">
              <input
                type="text"
                value={expertSearch}
                onChange={(e) => setExpertSearch(e.target.value)}
                placeholder="Search experts by name, specialty, or condition..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {filteredExperts.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-gray-500">
                  No experts found matching your search.
                </div>
              ) : (
                filteredExperts.map((expert) => (
                  <div key={expert.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-1">{expert.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{expert.specialty} • {expert.institution}</p>
                    <p className="text-gray-500 text-xs mb-3">{expert.location}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {expert.researchInterests.map((interest: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => toggleFollowExpert(expert.id)}
                        className={`flex-1 px-4 py-2 rounded-lg text-sm transition-all ${
                          followedExperts.includes(expert.id)
                            ? 'bg-primary-700 text-white'
                            : 'bg-primary-600 text-white hover:bg-primary-700'
                        }`}
                      >
                        {followedExperts.includes(expert.id) ? 'Following' : 'Follow'}
                      </button>
                      <button 
                        onClick={() => handleRequestMeeting(expert.name)}
                        className="flex-1 px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 text-sm"
                      >
                        Request Meeting
                      </button>
                      <button 
                        onClick={() => toggleFavorite('expert', expert.id)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all ${
                          favorites.includes(`expert_${expert.id}`)
                            ? 'bg-yellow-50 border border-yellow-500 text-yellow-700'
                            : 'border border-gray-300 hover:bg-gray-50'
                        }`}
                        title="Add to favorites"
                      >
                        <Star className={`w-4 h-4 ${favorites.includes(`expert_${expert.id}`) ? 'fill-current text-yellow-500' : ''}`} />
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
            <div className="mb-6 flex gap-4 flex-wrap">
              <input
                type="text"
                value={trialSearch}
                onChange={(e) => setTrialSearch(e.target.value)}
                placeholder="Search trials by keyword..."
                className="flex-1 min-w-[300px] px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <select 
                value={trialPhase}
                onChange={(e) => setTrialPhase(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>All Phases</option>
                <option>Phase 1</option>
                <option>Phase 2</option>
                <option>Phase 3</option>
                <option>Phase 4</option>
              </select>
              <select 
                value={trialStatus}
                onChange={(e) => setTrialStatus(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>All Status</option>
                <option>Recruiting</option>
                <option>Completed</option>
                <option>Not Yet Recruiting</option>
              </select>
            </div>
            <div className="space-y-4">
              {filteredTrials.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No trials found matching your filters.
                </div>
              ) : (
                filteredTrials.map((trial) => (
                  <div key={trial.id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{trial.title}</h3>
                        <p className="text-gray-600 mb-4">{trial.summary}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{trial.phase}</span>
                          <span className={`px-2 py-1 rounded ${trial.status === 'Recruiting' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                            {trial.status}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {trial.location}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleFavorite('trial', trial.id)}
                        className={`ml-4 transition-colors ${
                          favorites.includes(`trial_${trial.id}`) 
                            ? 'text-yellow-500' 
                            : 'text-gray-400 hover:text-primary-600'
                        }`}
                      >
                        <Star className={`w-6 h-6 ${favorites.includes(`trial_${trial.id}`) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => alert(`Trial Details:\n\n${trial.title}\n\n${trial.summary}\n\nPhase: ${trial.phase}\nStatus: ${trial.status}\nLocation: ${trial.location}`)}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm"
                      >
                        View Details
                      </button>
                      <a 
                        href={`mailto:${trial.contactEmail || 'trial-admin@curalink.com'}?subject=Inquiry about ${encodeURIComponent(trial.title)}`}
                        className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 text-sm inline-block text-center"
                      >
                        Contact Trial Administrator
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'publications' && (
          <div>
            <div className="mb-6">
              <input
                type="text"
                value={publicationSearch}
                onChange={(e) => setPublicationSearch(e.target.value)}
                placeholder="Search publications..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="space-y-4">
              {filteredPublications.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No publications found matching your search.
                </div>
              ) : (
                filteredPublications.map((pub) => (
                  <div key={pub.id} className="bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-lg mb-2">{pub.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{pub.authors} • {pub.journal} ({pub.year})</p>
                    <p className="text-gray-700 mb-4">{pub.summary}</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => window.open(`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(pub.title)}`, '_blank')}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm"
                      >
                        Read Full Paper →
                      </button>
                      <button 
                        onClick={() => toggleFavorite('publication', pub.id)}
                        className={`px-4 py-2 border rounded-lg text-sm transition-all ${
                          favorites.includes(`publication_${pub.id}`)
                            ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <Star className={`w-4 h-4 inline mr-1 ${favorites.includes(`publication_${pub.id}`) ? 'fill-current text-yellow-500' : ''}`} />
                        {favorites.includes(`publication_${pub.id}`) ? 'Saved' : 'Save to Favorites'}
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
              <h2 className="text-2xl font-bold">Forum Discussions</h2>
              <button 
                onClick={() => setShowPostModal(true)}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all"
              >
                Ask a Question
              </button>
            </div>
            
            {showPostModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <h3 className="text-2xl font-bold mb-4">Ask a Question</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <select
                        value={newPost.category}
                        onChange={(e) => setNewPost({...newPost, category: e.target.value})}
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
                        value={newPost.title}
                        onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                        placeholder="Enter your question title..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Question</label>
                      <textarea
                        value={newPost.content}
                        onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                        placeholder="Enter your question details..."
                        rows={6}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleCreatePost}
                        className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                      >
                        Post Question
                      </button>
                      <button
                        onClick={() => {
                          setShowPostModal(false)
                          setNewPost({ title: '', content: '', category: 'Cancer Research' })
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
              {forumPosts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No forum posts yet. Be the first to ask a question!
                </div>
              ) : (
                forumPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{post.category}</span>
                        <h3 className="font-semibold text-lg mt-2 mb-1">{post.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">By {post.author} • {post.replies} replies</p>
                        {post.content && (
                          <p className="text-sm text-gray-700 mt-2">{post.content.substring(0, 150)}...</p>
                        )}
                      </div>
                      <button 
                        onClick={() => alert(`Forum Post:\n\n${post.title}\n\n${post.content}\n\nCategory: ${post.category}\n\nNote: Only researchers can reply to forum posts.`)}
                        className="ml-4 text-primary-600 hover:text-primary-700 text-sm font-medium whitespace-nowrap"
                      >
                        View Discussion →
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Favorites</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Saved Clinical Trials</h3>
                <div className="space-y-4">
                  {trials.slice(0, 2).map((trial) => (
                    <div key={trial.id} className="bg-white rounded-lg shadow p-6">
                      <h4 className="font-semibold mb-2">{trial.title}</h4>
                      <p className="text-gray-600 text-sm">{trial.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Saved Experts</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {experts.slice(0, 2).map((expert) => (
                    <div key={expert.id} className="bg-white rounded-lg shadow p-6">
                      <h4 className="font-semibold mb-1">{expert.name}</h4>
                      <p className="text-gray-600 text-sm">{expert.specialty} • {expert.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

