import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const UserProfile = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    targetExam: user?.targetExam || 'SSC-CGL'
  });

  const exams = ['SSC-CGL', 'SSC-CHSL', 'UPSC', 'GATE', 'CAT', 'NDA', 'CDS', 'Banking', 'Railways', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    // API call to update profile
    alert('Profile updated! (API integration needed)');
    setEditing(false);
  };

  const stats = [
    { label: 'Tests Taken', value: user?.totalTestsTaken || 0, icon: '📝', color: 'indigo' },
    { label: 'Average Score', value: `${user?.averageScore?.toFixed(1) || 0}%`, icon: '📊', color: 'green' },
    { label: 'Study Streak', value: `${user?.streak || 0} days`, icon: '🔥', color: 'orange' },
    { label: 'Total Time', value: '0 hrs', icon: '⏱️', color: 'blue' },
  ];

  const achievements = [
    { title: 'First Test', desc: 'Completed your first test', icon: '🎯', earned: user?.totalTestsTaken > 0 },
    { title: '7-Day Streak', desc: 'Maintained 7-day study streak', icon: '🔥', earned: user?.streak >= 7 },
    { title: 'High Scorer', desc: 'Scored 90% or above', icon: '🌟', earned: user?.averageScore >= 90 },
    { title: '50 Tests', desc: 'Completed 50 tests', icon: '💯', earned: user?.totalTestsTaken >= 50 },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">My Profile</h1>
        <p className="text-sm text-gray-600">Manage your account and view your progress</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-xl">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <span className="text-4xl font-bold text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-indigo-100">{user?.email}</p>
              <div className="mt-2 inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                🎯 Target: {user?.targetExam}
              </div>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            {editing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Edit Form */}
      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Edit Profile</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Target Exam</label>
              <select
                value={formData.targetExam}
                onChange={(e) => setFormData({ ...formData, targetExam: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                {exams.map(exam => (
                  <option key={exam} value={exam}>{exam}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              Save Changes
            </button>
          </form>
        </div>
      )}

      {/* Stats Grid */}
      <div>
        <h3 className="font-bold text-gray-900 mb-4">Your Statistics</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="font-bold text-gray-900 mb-4">Achievements</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-5 border-2 transition-all ${
                achievement.earned
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'
                  : 'bg-gray-50 border-gray-200 opacity-50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 mb-1">{achievement.title}</h4>
                  <p className="text-sm text-gray-600">{achievement.desc}</p>
                  {achievement.earned && (
                    <span className="inline-block mt-2 text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                      ✓ Earned
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Account Settings</h3>
        <div className="space-y-3">
          <button className="w-full px-4 py-3 text-left text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
            Change Password
          </button>
          <button className="w-full px-4 py-3 text-left text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
            Notification Preferences
          </button>
          <button className="w-full px-4 py-3 text-left text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
            Privacy Settings
          </button>
          <button className="w-full px-4 py-3 text-left text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
