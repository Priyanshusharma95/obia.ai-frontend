import React, { useState, useEffect } from 'react';
import { getLeaderboard } from '../api/tests';
import { useAuth } from '../context/AuthContext';

const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('all');
  const [exam, setExam] = useState('all');

  useEffect(() => {
    loadLeaderboard();
  }, [timeRange, exam]);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const data = await getLeaderboard({ timeRange, exam });
      setLeaderboard(data.data || []);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const currentUserRank = leaderboard.findIndex(u => u._id === user?._id) + 1;
  const exams = ['All Exams', 'SSC-CGL', 'SSC-CHSL', 'UPSC', 'GATE', 'CAT'];

  const getMedalEmoji = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">🏆 Leaderboard</h1>
          <p className="text-sm text-gray-600">See how you rank against others</p>
        </div>
      </div>

      {/* Your Rank Banner */}
      {currentUserRank > 0 && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-1">Your Rank</h3>
              <p className="text-indigo-100 text-sm">Keep climbing! 🚀</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{getMedalEmoji(currentUserRank)}</div>
              <p className="text-sm text-indigo-100 mt-1">
                {user?.averageScore?.toFixed(1) || 0}% avg
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="grid md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Time Range</label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Time</option>
              <option value="month">This Month</option>
              <option value="week">This Week</option>
              <option value="today">Today</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Exam Category</label>
            <select
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              {exams.map(e => (
                <option key={e} value={e === 'All Exams' ? 'all' : e}>{e}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-3 text-sm text-gray-600">Loading leaderboard...</p>
        </div>
      ) : leaderboard.length > 0 ? (
        <div className="space-y-3">
          {/* Top 3 Podium */}
          {leaderboard.slice(0, 3).length === 3 && (
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 text-center">🎉 Top Performers</h3>
              <div className="grid grid-cols-3 gap-4">
                {/* 2nd Place */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-2 flex items-center justify-center text-3xl">
                    🥈
                  </div>
                  <div className="font-bold text-gray-900">{leaderboard[1].name}</div>
                  <div className="text-sm text-gray-600">{leaderboard[1].averageScore?.toFixed(1)}%</div>
                  <div className="text-xs text-gray-500 mt-1">{leaderboard[1].totalTestsTaken} tests</div>
                </div>
                
                {/* 1st Place */}
                <div className="text-center -mt-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full mx-auto mb-2 flex items-center justify-center text-4xl shadow-lg">
                    🥇
                  </div>
                  <div className="font-bold text-gray-900 text-lg">{leaderboard[0].name}</div>
                  <div className="text-sm font-bold text-yellow-600">{leaderboard[0].averageScore?.toFixed(1)}%</div>
                  <div className="text-xs text-gray-500 mt-1">{leaderboard[0].totalTestsTaken} tests</div>
                </div>

                {/* 3rd Place */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-orange-300 rounded-full mx-auto mb-2 flex items-center justify-center text-3xl">
                    🥉
                  </div>
                  <div className="font-bold text-gray-900">{leaderboard[2].name}</div>
                  <div className="text-sm text-gray-600">{leaderboard[2].averageScore?.toFixed(1)}%</div>
                  <div className="text-xs text-gray-500 mt-1">{leaderboard[2].totalTestsTaken} tests</div>
                </div>
              </div>
            </div>
          )}

          {/* Full Leaderboard */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Rank</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Name</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">Tests</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">Avg Score</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {leaderboard.map((item, index) => (
                    <tr
                      key={item._id}
                      className={`hover:bg-gray-50 transition-colors ${
                        item._id === user?._id ? 'bg-indigo-50' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <span className={`font-bold ${
                            index < 3 ? 'text-lg' : 'text-sm text-gray-600'
                          }`}>
                            {getMedalEmoji(index + 1)}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">
                              {item.name?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-gray-900">
                              {item.name}
                              {item._id === user?._id && (
                                <span className="ml-2 text-xs text-indigo-600 font-bold">(You)</span>
                              )}
                            </div>
                            <div className="text-xs text-gray-500">{item.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm font-semibold text-gray-900">
                          {item.totalTestsTaken || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-block px-2 py-1 rounded-full text-sm font-bold ${
                          (item.averageScore || 0) >= 80 ? 'bg-green-100 text-green-700' :
                          (item.averageScore || 0) >= 60 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.averageScore?.toFixed(1) || 0}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                          {item.targetExam || 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
          <div className="text-5xl mb-3">🏆</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No Rankings Yet</h3>
          <p className="text-sm text-gray-600">Be the first to take tests and top the leaderboard!</p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
