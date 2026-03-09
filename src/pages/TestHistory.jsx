import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTestHistory } from '../api/tests';

const TestHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await getTestHistory();
      setHistory(data.data || []);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredHistory = history
    .filter(item => {
      if (filter === 'passed') return item.passed;
      if (filter === 'failed') return !item.passed;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.completedAt) - new Date(a.completedAt);
      if (sortBy === 'score') return b.score - a.score;
      return 0;
    });

  const stats = {
    total: history.length,
    passed: history.filter(h => h.passed).length,
    failed: history.filter(h => !h.passed).length,
    avgScore: history.length > 0 
      ? (history.reduce((sum, h) => sum + h.score, 0) / history.length).toFixed(1)
      : 0
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Test History</h1>
        <p className="text-sm text-gray-600">Review all your completed tests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="text-2xl mb-1">📝</div>
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-xs text-gray-500">Total Tests</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-2xl font-bold text-green-600">{stats.passed}</div>
          <div className="text-xs text-gray-500">Passed</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="text-2xl mb-1">❌</div>
          <div className="text-2xl font-bold text-red-600">{stats.failed}</div>
          <div className="text-xs text-gray-500">Failed</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="text-2xl mb-1">📊</div>
          <div className="text-2xl font-bold text-indigo-600">{stats.avgScore}%</div>
          <div className="text-xs text-gray-500">Avg Score</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-semibold text-gray-700">Filter:</label>
            <div className="flex space-x-1">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('passed')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'passed'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Passed
              </button>
              <button
                onClick={() => setFilter('failed')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'failed'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Failed
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-semibold text-gray-700">Sort:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="recent">Most Recent</option>
              <option value="score">Highest Score</option>
            </select>
          </div>
        </div>
      </div>

      {/* History List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-3 text-sm text-gray-600">Loading history...</p>
        </div>
      ) : filteredHistory.length > 0 ? (
        <div className="space-y-3">
          {filteredHistory.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{item.test?.title || 'Test'}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      item.passed
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.passed ? '✅ Passed' : '❌ Failed'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                    <div className="flex items-center text-xs text-gray-600">
                      <span className="mr-1">📊</span>
                      Score: <span className="font-semibold ml-1">{item.score.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <span className="mr-1">✅</span>
                      Correct: <span className="font-semibold ml-1">{item.correctAnswers}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <span className="mr-1">❌</span>
                      Wrong: <span className="font-semibold ml-1">{item.incorrectAnswers}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <span className="mr-1">⏱️</span>
                      Time: <span className="font-semibold ml-1">{item.timeTaken} min</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>📅 {new Date(item.completedAt).toLocaleDateString()}</span>
                    <span>🕐 {new Date(item.completedAt).toLocaleTimeString()}</span>
                    {item.test?.exam && (
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded font-medium">
                        {item.test.exam}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col space-y-2 ml-4">
                  <Link
                    to={`/tests/${item.test?._id}/results/${item._id}`}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors text-center whitespace-nowrap"
                  >
                    View Details
                  </Link>
                  {!item.passed && (
                    <Link
                      to={`/tests/${item.test?._id}`}
                      className="px-4 py-2 bg-white border-2 border-indigo-600 text-indigo-600 text-sm font-semibold rounded-lg hover:bg-indigo-50 transition-colors text-center whitespace-nowrap"
                    >
                      Retry
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
          <div className="text-5xl mb-3">📝</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {filter === 'all' ? 'No Tests Taken Yet' : `No ${filter} tests`}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {filter === 'all' 
              ? 'Start taking tests to build your history'
              : 'Try adjusting your filters'
            }
          </p>
          {filter === 'all' && (
            <Link
              to="/tests"
              className="inline-block px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700"
            >
              Browse Tests
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default TestHistory;
