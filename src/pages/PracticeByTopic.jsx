import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTests } from '../api/tests';

const PracticeByTopic = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('');

  const subjects = [
    { name: 'Mathematics', icon: '🔢', color: 'indigo', topics: ['Algebra', 'Geometry', 'Arithmetic', 'Trigonometry'] },
    { name: 'Reasoning', icon: '🧠', color: 'purple', topics: ['Logical', 'Verbal', 'Non-Verbal', 'Analytical'] },
    { name: 'English', icon: '📖', color: 'blue', topics: ['Grammar', 'Vocabulary', 'Comprehension', 'Writing'] },
    { name: 'General Knowledge', icon: '🌍', color: 'green', topics: ['Current Affairs', 'History', 'Geography', 'Science'] },
    { name: 'Science', icon: '🔬', color: 'pink', topics: ['Physics', 'Chemistry', 'Biology', 'Environment'] },
    { name: 'Computer', icon: '💻', color: 'cyan', topics: ['Programming', 'Networks', 'Database', 'OS'] },
  ];

  const quickPractice = [
    { title: '⚡ Quick Practice', desc: '10 random questions', time: '10 min', questions: 10, color: 'indigo' },
    { title: '🎯 Daily Challenge', desc: '15 mixed questions', time: '15 min', questions: 15, color: 'purple' },
    { title: '💪 Power Practice', desc: '25 challenging questions', time: '25 min', questions: 25, color: 'pink' },
  ];

  const handleQuickPractice = async (mode) => {
    setLoading(true);
    // In real app, create a practice session
    setTimeout(() => {
      setLoading(false);
      alert(`Starting ${mode.title}!`);
    }, 1000);
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Practice Mode</h1>
        <p className="text-sm text-gray-600">Choose a subject or start quick practice</p>
      </div>

      {/* Quick Practice Options */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Start</h2>
        <div className="grid lg:grid-cols-3 gap-4">
          {quickPractice.map((mode, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickPractice(mode)}
              disabled={loading}
              className={`bg-gradient-to-br from-${mode.color}-500 to-${mode.color}-600 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all disabled:opacity-50 text-left group`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold mb-1">{mode.title}</h3>
                  <p className="text-sm text-white/80">{mode.desc}</p>
                </div>
                <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center">
                  <span className="mr-1">📝</span>
                  {mode.questions} Q
                </span>
                <span className="flex items-center">
                  <span className="mr-1">⏱️</span>
                  {mode.time}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Practice by Subject */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Practice by Subject</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all cursor-pointer group"
              onClick={() => setSelectedSubject(subject.name)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-3xl mb-2">{subject.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-1">{subject.name}</h3>
                  <p className="text-xs text-gray-500">{subject.topics.length} topics available</p>
                </div>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <div className="flex flex-wrap gap-1">
                {subject.topics.slice(0, 3).map((topic, i) => (
                  <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">
                    {topic}
                  </span>
                ))}
                {subject.topics.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">
                    +{subject.topics.length - 3}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Detail Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedSubject('')}>
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  {subjects.find(s => s.name === selectedSubject)?.icon} {selectedSubject}
                </h2>
                <p className="text-sm text-gray-600">Choose a topic to practice</p>
              </div>
              <button
                onClick={() => setSelectedSubject('')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              {subjects.find(s => s.name === selectedSubject)?.topics.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedSubject('');
                    alert(`Starting practice for ${topic}!`);
                  }}
                  className="p-4 bg-gray-50 hover:bg-indigo-50 border-2 border-gray-200 hover:border-indigo-300 rounded-xl text-left transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{topic}</h3>
                      <p className="text-xs text-gray-500">10-15 questions</p>
                    </div>
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={() => {
                  setSelectedSubject('');
                  alert(`Starting full ${selectedSubject} practice!`);
                }}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
              >
                Practice All Topics
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Study Tips */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-5 border border-yellow-100">
        <h3 className="font-bold text-gray-900 mb-3 flex items-center">
          <span className="text-xl mr-2">💡</span>
          Practice Tips
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Start with quick practice to warm up before longer sessions</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Focus on one topic at a time for better understanding</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Review your mistakes after each practice session</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>Practice regularly - consistency is key to improvement</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PracticeByTopic;
