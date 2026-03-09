import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuestions: 0,
    totalTests: 0,
    totalAttempts: 0,
    recentUsers: [],
    recentTests: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      // Fetch all data
      const [usersRes, questionsRes, testsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/questions'),
        api.get('/tests')
      ]);

      setStats({
        totalUsers: usersRes.data.count || 0,
        totalQuestions: questionsRes.data.total || 0,
        totalTests: testsRes.data.count || 0,
        totalAttempts: testsRes.data.data?.reduce((sum, t) => sum + (t.totalAttempts || 0), 0) || 0,
        recentUsers: usersRes.data.data?.slice(0, 5) || [],
        recentTests: testsRes.data.data?.slice(0, 5) || []
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4">
      <div className="max-w-7xl mx-auto py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-2">👨‍💼 Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}! Manage your platform here.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">👥</div>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">
                Users
              </span>
            </div>
            <div className="text-3xl font-black text-blue-600">{stats.totalUsers}</div>
            <div className="text-sm text-gray-600">Total Students</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">❓</div>
              <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-bold">
                Questions
              </span>
            </div>
            <div className="text-3xl font-black text-purple-600">{stats.totalQuestions}</div>
            <div className="text-sm text-gray-600">Question Bank</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">📝</div>
              <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">
                Tests
              </span>
            </div>
            <div className="text-3xl font-black text-green-600">{stats.totalTests}</div>
            <div className="text-sm text-gray-600">Active Tests</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">📊</div>
              <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold">
                Attempts
              </span>
            </div>
            <div className="text-3xl font-black text-orange-600">{stats.totalAttempts}</div>
            <div className="text-sm text-gray-600">Total Attempts</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/admin/questions/add"
            className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="text-4xl mb-3">➕</div>
            <h3 className="text-xl font-bold mb-2">Add Questions</h3>
            <p className="text-indigo-100 text-sm">Add new questions to the question bank</p>
          </Link>

          <Link
            to="/admin/tests/create"
            className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="text-4xl mb-3">📝</div>
            <h3 className="text-xl font-bold mb-2">Create Test</h3>
            <p className="text-purple-100 text-sm">Generate a new test from question bank</p>
          </Link>

          <Link
            to="/admin/questions"
            className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="text-4xl mb-3">📚</div>
            <h3 className="text-xl font-bold mb-2">Manage Questions</h3>
            <p className="text-green-100 text-sm">View and edit existing questions</p>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">👥 Recent Users</h2>
              <Link to="/admin/users" className="text-indigo-600 text-sm font-semibold hover:underline">
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {stats.recentUsers.length > 0 ? (
                stats.recentUsers.map((user) => (
                  <div key={user._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-600">{user.email}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        user.role === 'admin' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">No users yet</div>
              )}
            </div>
          </div>

          {/* Recent Tests */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">📝 Recent Tests</h2>
              <Link to="/admin/tests" className="text-indigo-600 text-sm font-semibold hover:underline">
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {stats.recentTests.length > 0 ? (
                stats.recentTests.map((test) => (
                  <div key={test._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{test.title}</div>
                      <div className="text-sm text-gray-600">{test.exam}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-indigo-600">{test.totalQuestions}Q</div>
                      <div className="text-xs text-gray-500">{test.totalAttempts || 0} attempts</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">No tests yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
