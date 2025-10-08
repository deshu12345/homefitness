import React, { useState, useEffect } from 'react';
import { Trophy, Target, Users, Award, Calendar, CheckCircle, TrendingUp, Star, Lock, CreditCard, Facebook, Instagram, Twitter } from 'lucide-react';

// Mock data and state management
const CHALLENGES = [
  { id: 1, name: 'Morning Yoga Flow', duration: 30, difficulty: 'Beginner', category: 'Yoga', description: 'Start your day with energizing yoga', participants: 1240 },
  { id: 2, name: 'HIIT Cardio Blast', duration: 30, difficulty: 'Advanced', category: 'HIIT', description: 'High-intensity fat burning', participants: 856 },
  { id: 3, name: 'Core Strength Builder', duration: 30, difficulty: 'Intermediate', category: 'Strength', description: 'Build a strong core foundation', participants: 1502 },
  { id: 4, name: 'Meditation & Mindfulness', duration: 30, difficulty: 'Beginner', category: 'Meditation', description: 'Daily calm and focus practice', participants: 2103 },
  { id: 5, name: 'Full Body Strength', duration: 30, difficulty: 'Intermediate', category: 'Strength', description: 'Complete body transformation', participants: 987 },
  { id: 6, name: 'Flexibility & Stretch', duration: 30, difficulty: 'Beginner', category: 'Flexibility', description: 'Improve mobility and reduce tension', participants: 745 }
];

const BADGES = [
  { id: 'streak7', name: 'Week Warrior', days: 7, icon: '🔥' },
  { id: 'streak15', name: 'Halfway Hero', days: 15, icon: '⭐' },
  { id: 'streak30', name: 'Challenge Champion', days: 30, icon: '🏆' }
];

const MOCK_LEADERBOARD = [
  { id: 1, username: 'FitWarrior23', streak: 28, completion: 93, avatar: '💪' },
  { id: 2, username: 'YogaMaster', streak: 30, completion: 100, avatar: '🧘' },
  { id: 3, username: 'CardioQueen', streak: 25, completion: 83, avatar: '🏃' },
  { id: 4, username: 'StrengthKing', streak: 22, completion: 73, avatar: '🏋️' },
  { id: 5, username: 'ZenSeeker', streak: 20, completion: 67, avatar: '🌟' }
];

const POSTS = [
  { id: 1, user: 'YogaMaster', content: 'Day 30! Completed my first challenge! Feeling amazing! 🎉', likes: 45, time: '2h ago' },
  { id: 2, user: 'FitWarrior23', content: 'Just hit a 28-day streak! Never felt stronger 💪', likes: 32, time: '5h ago' },
  { id: 3, user: 'CardioQueen', content: 'HIIT is tough but worth it! Anyone else loving the burn? 🔥', likes: 28, time: '1d ago' }
];

export default function FitnessChallengeHub() {
  const [currentView, setCurrentView] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [progress, setProgress] = useState(Array(30).fill(false));
  const [showCongrats, setShowCongrats] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [posts, setPosts] = useState(POSTS);

  const currentStreak = progress.filter(Boolean).length;
  const completionPercentage = Math.round((currentStreak / 30) * 100);

  useEffect(() => {
    BADGES.forEach(badge => {
      if (currentStreak >= badge.days && !earnedBadges.find(b => b.id === badge.id)) {
        setEarnedBadges([...earnedBadges, badge]);
        setShowCongrats(true);
        setTimeout(() => setShowCongrats(false), 3000);
      }
    });
  }, [currentStreak]);

  const handleSignUp = (email, name, goal, level) => {
    setUser({ email, name, goal, fitnessLevel: level });
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleJoinChallenge = (challenge) => {
    setActiveChallenge(challenge);
    setProgress(Array(30).fill(false));
    setCurrentView('tracker');
  };

  const toggleDayComplete = (dayIndex) => {
    const newProgress = [...progress];
    newProgress[dayIndex] = !newProgress[dayIndex];
    setProgress(newProgress);
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  // Landing Page
  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Join 30-Day Fitness Challenges That Keep You Moving</h1>
          <p className="text-xl mb-8 opacity-90">Transform your fitness journey with daily challenges, community support, and real results</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => setCurrentView('signup')}
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-lg"
            >
              Join Free Challenge
            </button>
            <button 
              onClick={() => setCurrentView('challenges-preview')}
              className="bg-transparent border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition"
            >
              View Challenges
            </button>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="text-blue-600" size={32} />
            </div>
            <h3 className="font-bold text-xl mb-2">Choose Your Challenge</h3>
            <p className="text-gray-600">Pick from yoga, HIIT, strength training, or meditation</p>
          </div>
          <div className="text-center p-6">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-green-600" size={32} />
            </div>
            <h3 className="font-bold text-xl mb-2">Track Daily Progress</h3>
            <p className="text-gray-600">Mark your workouts complete and build your streak</p>
          </div>
          <div className="text-center p-6">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="text-orange-600" size={32} />
            </div>
            <h3 className="font-bold text-xl mb-2">Earn Rewards</h3>
            <p className="text-gray-600">Unlock badges and climb the leaderboard</p>
          </div>
        </div>
      </div>

      {/* Why It Motivates */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why It Keeps You Motivated</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <Users className="text-blue-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-xl mb-2">Community Support</h3>
                <p className="text-gray-600">Join thousands of others on the same journey. Share progress, give encouragement, and stay accountable together.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <TrendingUp className="text-green-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-xl mb-2">Visual Progress</h3>
                <p className="text-gray-600">See your streak grow daily. Watch your completion percentage rise. Track improvements in real-time.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Award className="text-orange-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-xl mb-2">Achievement Badges</h3>
                <p className="text-gray-600">Unlock exclusive badges at 7, 15, and 30 days. Celebrate milestones and build momentum.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Trophy className="text-purple-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-xl mb-2">Competitive Leaderboards</h3>
                <p className="text-gray-600">Compare your progress with others. Compete for top spots and push yourself further.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">💪</div>
              <div>
                <h4 className="font-bold">Sarah M.</h4>
                <p className="text-sm text-gray-500">30-day streak</p>
              </div>
            </div>
            <p className="text-gray-600 italic">"Lost 12 pounds and gained so much confidence! The daily accountability kept me going even on tough days."</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">🧘</div>
              <div>
                <h4 className="font-bold">Michael R.</h4>
                <p className="text-sm text-gray-500">30-day streak</p>
              </div>
            </div>
            <p className="text-gray-600 italic">"Meditation challenge changed my life. I'm calmer, more focused, and sleeping better than ever."</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-2xl">🏃</div>
              <div>
                <h4 className="font-bold">Jessica L.</h4>
                <p className="text-sm text-gray-500">30-day streak</p>
              </div>
            </div>
            <p className="text-gray-600 italic">"HIIT challenge pushed me beyond my limits. I'm stronger and faster than I thought possible!"</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center gap-6 mb-4">
            <Facebook size={24} className="cursor-pointer hover:text-blue-400" />
            <Instagram size={24} className="cursor-pointer hover:text-pink-400" />
            <Twitter size={24} className="cursor-pointer hover:text-blue-300" />
          </div>
          <p className="text-gray-400">© 2025 Home Fitness Challenge Hub. Start your transformation today.</p>
        </div>
      </div>
    </div>
  );

  // Sign Up Page
  const SignUpPage = () => {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [goal, setGoal] = useState('');
    const [level, setLevel] = useState('');

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12 px-6">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Join the Challenge</h2>
          
          <button className="w-full bg-white border-2 border-gray-300 rounded-lg py-3 mb-4 font-semibold hover:bg-gray-50 flex items-center justify-center gap-2">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Or sign up with email</span>
            </div>
          </div>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select your goal</option>
              <option value="weight-loss">Weight Loss</option>
              <option value="muscle-gain">Build Muscle</option>
              <option value="flexibility">Improve Flexibility</option>
              <option value="endurance">Build Endurance</option>
              <option value="wellness">Overall Wellness</option>
            </select>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Fitness level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <button
            onClick={() => email && name && goal && level && handleSignUp(email, name, goal, level)}
            disabled={!email || !name || !goal || !level}
            className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-lg font-bold mt-6 hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start My Journey
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account? <button onClick={() => handleSignUp('demo@email.com', 'Demo User', 'wellness', 'intermediate')} className="text-blue-600 font-semibold">Sign in</button>
          </p>
        </div>
      </div>
    );
  };

  // Challenges Dashboard
  const ChallengesDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Fitness Hub</h1>
          <div className="flex gap-4">
            <button onClick={() => setCurrentView('dashboard')} className="px-4 py-2 text-gray-700 font-semibold">Challenges</button>
            {activeChallenge && <button onClick={() => setCurrentView('tracker')} className="px-4 py-2 text-gray-700 font-semibold">My Progress</button>}
            <button onClick={() => setCurrentView('leaderboard')} className="px-4 py-2 text-gray-700 font-semibold">Leaderboard</button>
            <button onClick={() => setCurrentView('community')} className="px-4 py-2 text-gray-700 font-semibold">Community</button>
            <button onClick={() => setCurrentView('premium')} className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold">Premium</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-8 px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Available Challenges</h2>
          <p className="text-gray-600">Choose a 30-day challenge and start your transformation today</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHALLENGES.map(challenge => (
            <div key={challenge.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className={`h-32 ${
                challenge.category === 'Yoga' ? 'bg-gradient-to-br from-purple-400 to-pink-400' :
                challenge.category === 'HIIT' ? 'bg-gradient-to-br from-red-400 to-orange-400' :
                challenge.category === 'Strength' ? 'bg-gradient-to-br from-blue-400 to-cyan-400' :
                challenge.category === 'Meditation' ? 'bg-gradient-to-br from-green-400 to-teal-400' :
                'bg-gradient-to-br from-indigo-400 to-purple-400'
              } flex items-center justify-center`}>
                <span className="text-6xl">{
                  challenge.category === 'Yoga' ? '🧘' :
                  challenge.category === 'HIIT' ? '🔥' :
                  challenge.category === 'Strength' ? '💪' :
                  challenge.category === 'Meditation' ? '🌟' :
                  '🤸'
                }</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{challenge.name}</h3>
                <p className="text-gray-600 mb-4">{challenge.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-500">
                    <Calendar size={16} className="inline mr-1" />
                    {challenge.duration} days
                  </span>
                  <span className={`text-sm px-3 py-1 rounded-full ${
                    challenge.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    challenge.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {challenge.difficulty}
                  </span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Users size={16} className="mr-1" />
                  {challenge.participants.toLocaleString()} participants
                </div>
                <button
                  onClick={() => handleJoinChallenge(challenge)}
                  className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-lg font-bold hover:shadow-lg transition"
                >
                  Join Challenge
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Progress Tracker
  const ProgressTracker = () => {
    const today = progress.findIndex(day => !day);
    
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">Fitness Hub</h1>
            <div className="flex gap-4">
              <button onClick={() => setCurrentView('dashboard')} className="px-4 py-2 text-gray-700 font-semibold">Challenges</button>
              <button onClick={() => setCurrentView('tracker')} className="px-4 py-2 text-blue-600 font-semibold border-b-2 border-blue-600">My Progress</button>
              <button onClick={() => setCurrentView('leaderboard')} className="px-4 py-2 text-gray-700 font-semibold">Leaderboard</button>
              <button onClick={() => setCurrentView('community')} className="px-4 py-2 text-gray-700 font-semibold">Community</button>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto py-8 px-6">
          <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-2xl p-8 mb-6">
            <h2 className="text-3xl font-bold mb-2">{activeChallenge?.name}</h2>
            <p className="opacity-90">{activeChallenge?.description}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Current Streak</p>
                  <p className="text-4xl font-bold text-orange-500">{currentStreak}</p>
                  <p className="text-gray-500 text-sm">days</p>
                </div>
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                  🔥
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Completion</p>
                  <p className="text-4xl font-bold text-blue-500">{completionPercentage}%</p>
                  <p className="text-gray-500 text-sm">of 30 days</p>
                </div>
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                  📊
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Badges Earned</p>
                  <p className="text-4xl font-bold text-green-500">{earnedBadges.length}</p>
                  <p className="text-gray-500 text-sm">of 3 total</p>
                </div>
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                  🏆
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-bold mb-4">Overall Progress</h3>
            <div className="bg-gray-200 h-4 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-green-500 h-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{currentStreak} of 30 days completed</p>
          </div>

          {/* Today's Task */}
          {today !== -1 && (
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 border-2 border-orange-200 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                  {today + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold">Today's Challenge</h3>
                  <p className="text-gray-600">Day {today + 1} of 30</p>
                </div>
              </div>
              <button
                onClick={() => toggleDayComplete(today)}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                <CheckCircle size={24} />
                Mark Today as Complete
              </button>
            </div>
          )}

          {/* 30-Day Calendar */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">30-Day Timeline</h3>
            <div className="grid grid-cols-6 md:grid-cols-10 gap-3">
              {progress.map((completed, index) => (
                <button
                  key={index}
                  onClick={() => toggleDayComplete(index)}
                  className={`aspect-square rounded-lg font-bold text-sm transition ${
                    completed 
                      ? 'bg-gradient-to-br from-green-400 to-green-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  } ${index === today ? 'ring-2 ring-orange-500' : ''}`}
                >
                  {completed ? '✓' : index + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Badges Section */}
          {earnedBadges.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
              <h3 className="text-xl font-bold mb-4">Your Badges</h3>
              <div className="flex gap-4">
                {earnedBadges.map(badge => (
                  <div key={badge.id} className="text-center">
                    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-lg mb-2">
                      {badge.icon}
                    </div>
                    <p className="font-bold text-sm">{badge.name}</p>
                    <p className="text-xs text-gray-500">{badge.days} days</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Leaderboard
  const Leaderboard = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Fitness Hub</h1>
          <div className="flex gap-4">
            <button onClick={() => setCurrentView('dashboard')} className="px-4 py-2 text-gray-700 font-semibold">Challenges</button>
            {activeChallenge && <button onClick={() => setCurrentView('tracker')} className="px-4 py-2 text-gray-700 font-semibold">My Progress</button>}
            <button onClick={() => setCurrentView('leaderboard')} className="px-4 py-2 text-blue-600 font-semibold border-b-2 border-blue-600">Leaderboard</button>
            <button onClick={() => setCurrentView('community')} className="px-4 py-2 text-gray-700 font-semibold">Community</button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-8 px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Challenge Leaderboard</h2>
          <p className="text-gray-600">Top performers this month</p>
        </div>

        {/* Top 3 Podium */}
        <div className="flex justify-center items-end gap-4 mb-12">
          {/* 2nd Place */}
          <div className="text-center">
            <div className="bg-gray-300 w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-2 mx-auto">
              {MOCK_LEADERBOARD[1].avatar}
            </div>
            <div className="bg-gradient-to-br from-gray-300 to-gray-400 text-white rounded-t-2xl p-4 w-32">
              <div className="text-3xl mb-2">🥈</div>
              <p className="font-bold text-sm">{MOCK_LEADERBOARD[1].username}</p>
              <p className="text-xs opacity-90">{MOCK_LEADERBOARD[1].streak} day streak</p>
            </div>
            <div className="bg-gray-400 h-24 rounded-b-2xl"></div>
          </div>

          {/* 1st Place */}
          <div className="text-center">
            <div className="bg-yellow-400 w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-2 mx-auto ring-4 ring-yellow-300">
              {MOCK_LEADERBOARD[0].avatar}
            </div>
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-white rounded-t-2xl p-4 w-32">
              <div className="text-4xl mb-2">🏆</div>
              <p className="font-bold">{MOCK_LEADERBOARD[0].username}</p>
              <p className="text-xs opacity-90">{MOCK_LEADERBOARD[0].streak} day streak</p>
            </div>
            <div className="bg-yellow-600 h-32 rounded-b-2xl"></div>
          </div>

          {/* 3rd Place */}
          <div className="text-center">
            <div className="bg-orange-300 w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-2 mx-auto">
              {MOCK_LEADERBOARD[2].avatar}
            </div>
            <div className="bg-gradient-to-br from-orange-300 to-orange-500 text-white rounded-t-2xl p-4 w-32">
              <div className="text-3xl mb-2">🥉</div>
              <p className="font-bold text-sm">{MOCK_LEADERBOARD[2].username}</p>
              <p className="text-xs opacity-90">{MOCK_LEADERBOARD[2].streak} day streak</p>
            </div>
            <div className="bg-orange-500 h-16 rounded-b-2xl"></div>
          </div>
        </div>

        {/* Full Leaderboard */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-4">
            <h3 className="text-xl font-bold">All Rankings</h3>
          </div>
          <div className="divide-y">
            {MOCK_LEADERBOARD.map((user, index) => (
              <div key={user.id} className={`px-6 py-4 flex items-center justify-between ${index < 3 ? 'bg-yellow-50' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    index === 0 ? 'bg-yellow-400 text-white' :
                    index === 1 ? 'bg-gray-300 text-white' :
                    index === 2 ? 'bg-orange-400 text-white' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="text-2xl">{user.avatar}</div>
                  <div>
                    <p className="font-bold">{user.username}</p>
                    <p className="text-sm text-gray-500">Streak: {user.streak} days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{user.completion}%</p>
                  <p className="text-xs text-gray-500">completion</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Community Feed
  const CommunityFeed = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Fitness Hub</h1>
          <div className="flex gap-4">
            <button onClick={() => setCurrentView('dashboard')} className="px-4 py-2 text-gray-700 font-semibold">Challenges</button>
            {activeChallenge && <button onClick={() => setCurrentView('tracker')} className="px-4 py-2 text-gray-700 font-semibold">My Progress</button>}
            <button onClick={() => setCurrentView('leaderboard')} className="px-4 py-2 text-gray-700 font-semibold">Leaderboard</button>
            <button onClick={() => setCurrentView('community')} className="px-4 py-2 text-blue-600 font-semibold border-b-2 border-blue-600">Community</button>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto py-8 px-6">
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-2">Community Feed</h2>
          <p className="text-gray-600">Share your progress and motivate others</p>
        </div>

        {/* Post Creation */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <textarea
            placeholder="Share your progress, tips, or motivation..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows="3"
          ></textarea>
          <div className="flex justify-end mt-3">
            <button className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition">
              Post Update
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                  {post.user[0]}
                </div>
                <div>
                  <p className="font-bold">{post.user}</p>
                  <p className="text-sm text-gray-500">{post.time}</p>
                </div>
              </div>
              <p className="text-gray-800 mb-4">{post.content}</p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition"
                >
                  <span className="text-xl">❤️</span>
                  <span className="font-semibold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition">
                  <span className="text-xl">💬</span>
                  <span className="font-semibold">Comment</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Premium Page
  const PremiumPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50">
      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Fitness Hub</h1>
          <button onClick={() => setCurrentView('dashboard')} className="px-4 py-2 text-gray-700 font-semibold">Back to Challenges</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto py-12 px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Unlock Premium Coach-Led Challenges</h2>
          <p className="text-xl text-gray-600">Get personalized guidance, advanced workouts, and exclusive content</p>
        </div>

        {/* Premium Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              👨‍🏫
            </div>
            <h3 className="font-bold text-lg mb-2">Expert Coaches</h3>
            <p className="text-gray-600">Personal guidance from certified fitness professionals</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              📹
            </div>
            <h3 className="font-bold text-lg mb-2">HD Video Workouts</h3>
            <p className="text-gray-600">Professional workout videos with detailed instructions</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              📊
            </div>
            <h3 className="font-bold text-lg mb-2">Advanced Analytics</h3>
            <p className="text-gray-600">Detailed progress reports and performance insights</p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Monthly Plan</h3>
            <div className="mb-6">
              <span className="text-5xl font-bold">₹299</span>
              <span className="text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>All premium challenges</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Coach-led video workouts</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Personalized meal plans</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Advanced progress analytics</span>
              </li>
            </ul>
            <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition flex items-center justify-center gap-2">
              <CreditCard size={20} />
              Subscribe Monthly
            </button>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-pink-500 text-white rounded-2xl p-8 shadow-xl relative">
            <div className="absolute -top-4 right-8 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
              BEST VALUE
            </div>
            <h3 className="text-2xl font-bold mb-2">Yearly Plan</h3>
            <div className="mb-6">
              <span className="text-5xl font-bold">₹2,499</span>
              <span className="opacity-90">/year</span>
              <p className="text-sm opacity-90 mt-1">Save ₹1,089 (30% off)</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <CheckCircle className="text-white" size={20} />
                <span>Everything in Monthly</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="text-white" size={20} />
                <span>Priority coach support</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="text-white" size={20} />
                <span>Exclusive challenges</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="text-white" size={20} />
                <span>Lifetime community access</span>
              </li>
            </ul>
            <button className="w-full bg-white text-orange-600 py-4 rounded-lg font-bold text-lg hover:shadow-lg transition flex items-center justify-center gap-2">
              <CreditCard size={20} />
              Subscribe Yearly
            </button>
          </div>
        </div>

        <p className="text-center text-gray-600 mt-8">
          <Lock size={16} className="inline mr-1" />
          Secure payment via Stripe & Razorpay
        </p>
      </div>
    </div>
  );

  // Congrats Modal
  const CongratsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
      <div className="bg-white rounded-2xl p-8 max-w-md text-center animate-bounce">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-3xl font-bold mb-4">Congratulations!</h3>
        <p className="text-xl mb-6">You've earned a new badge!</p>
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-5xl mb-4 shadow-lg">
          {earnedBadges[earnedBadges.length - 1]?.icon}
        </div>
        <p className="font-bold text-xl">{earnedBadges[earnedBadges.length - 1]?.name}</p>
      </div>
    </div>
  );

  // Render current view
  return (
    <>
      {currentView === 'landing' && <LandingPage />}
      {currentView === 'signup' && <SignUpPage />}
      {currentView === 'challenges-preview' && !isLoggedIn && (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Available Challenges</h2>
              <p className="text-gray-600 mb-6">Join thousands on their fitness journey</p>
              <button onClick={() => setCurrentView('signup')} className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition">
                Sign Up to Join
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {CHALLENGES.slice(0, 6).map(challenge => (
                <div key={challenge.id} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="text-5xl mb-4 text-center">
                    {challenge.category === 'Yoga' ? '🧘' : challenge.category === 'HIIT' ? '🔥' : challenge.category === 'Strength' ? '💪' : challenge.category === 'Meditation' ? '🌟' : '🤸'}
                  </div>
                  <h3 className="font-bold text-xl mb-2">{challenge.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{challenge.description}</p>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{challenge.duration} days</span>
                    <span className="font-semibold">{challenge.difficulty}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {currentView === 'dashboard' && isLoggedIn && <ChallengesDashboard />}
      {currentView === 'tracker' && isLoggedIn && activeChallenge && <ProgressTracker />}
      {currentView === 'leaderboard' && isLoggedIn && <Leaderboard />}
      {currentView === 'community' && isLoggedIn && <CommunityFeed />}
      {currentView === 'premium' && isLoggedIn && <PremiumPage />}
      {showCongrats && <CongratsModal />}
    </>
  );
}