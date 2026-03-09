import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import { getTests } from '../api/tests';

const Dashboard = () => {
  const { user } = useAuth();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTests();
  }, []);

  const loadTests = async () => {
    try {
      const data = await getTests({ exam: user?.targetExam });
      setTests(data.data?.slice(0, 3) || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const quickActions = [
    { title: 'Quick Practice', desc: '10 questions, mixed topics', icon: '⚡', color: 'indigo', link: '/practice' },
    { title: 'Continue Learning', desc: 'Pick up where you left', icon: '📖', color: 'green', link: '/tests' },
    { title: 'View Progress', desc: 'Check your analytics', icon: '📈', color: 'purple', link: '/analytics' },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Welcome Hero */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-2xl p-6 lg:p-8 text-white shadow-xl">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl lg:text-3xl font-bold">
              {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-indigo-100">Ready to ace your {user?.targetExam} exam?</p>
            {user?.streak > 0 && (
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mt-3">
                <span className="text-2xl">🔥</span>
                <span className="font-semibold">{user.streak} Day Streak!</span>
              </div>
            )}
          </div>
          <div className="hidden lg:block">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <span className="text-5xl">🎯</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">📝</span>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">Tests</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{user?.totalTestsTaken || 0}</div>
          <div className="text-xs text-gray-500">Completed</div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">📊</span>
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">Score</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{user?.averageScore?.toFixed(0) || 0}%</div>
          <div className="text-xs text-gray-500">Average</div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🔥</span>
            <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">Streak</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{user?.streak || 0}</div>
          <div className="text-xs text-gray-500">Days</div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🏆</span>
            <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">Rank</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">--</div>
          <div className="text-xs text-gray-500">Coming soon</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid lg:grid-cols-3 gap-4">
          {quickActions.map((action, idx) => (
            <Link
              key={idx}
              to={action.link}
              className={`bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-${action.color}-200 transition-all group`}
            >
              <div className="flex items-start space-x-4">
                <div className={`text-4xl transform group-hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                  <p className="text-xs text-gray-500">{action.desc}</p>
                </div>
                <svg className={`w-5 h-5 text-${action.color}-600 opacity-0 group-hover:opacity-100 transition-opacity`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recommended Tests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Recommended for You</h2>
          <Link to="/tests" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
          </div>
        ) : tests.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-4">
            {tests.map((test) => (
              <div key={test._id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="inline-block px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold">
                    {test.exam}
                  </span>
                  {test.difficulty && (
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      test.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                      test.difficulty === 'hard' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {test.difficulty}
                    </span>
                  )}
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{test.title}</h3>
                
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center text-xs text-gray-600">
                    <span className="mr-1.5">📝</span>
                    <span>{test.totalQuestions} Questions</span>
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <span className="mr-1.5">⏱️</span>
                    <span>{test.duration} Minutes</span>
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <span className="mr-1.5">🎯</span>
                    <span>{test.totalMarks} Marks</span>
                  </div>
                </div>

                <Link
                  to={`/tests/${test._id}`}
                  className="block w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold rounded-lg text-center hover:shadow-lg transition-all"
                >
                  Start Test →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <div className="text-5xl mb-3">📝</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Tests Available</h3>
            <p className="text-sm text-gray-600 mb-4">Check back later for new tests</p>
          </div>
        )}
      </div>

      {/* Study Tip */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
        <div className="flex items-start space-x-3">
          <span className="text-2xl">💡</span>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Daily Study Tip</h3>
            <p className="text-sm text-gray-600">
              Practice consistently for 30-45 minutes daily rather than long sessions once a week. 
              Regular practice helps with better retention and understanding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
