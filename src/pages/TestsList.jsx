import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTests } from '../api/tests';

const TestsList = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTests();
  }, [filter]);

  const loadTests = async () => {
    try {
      setLoading(true);
      const filters = filter !== 'all' ? { exam: filter } : {};
      const data = await getTests(filters);
      setTests(data.data || []);
    } catch (error) {
      console.error('Error loading tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const examFilters = [
    { value: 'all', label: 'All Exams' },
    { value: 'SSC-CGL', label: 'SSC CGL' },
    { value: 'SSC-CHSL', label: 'SSC CHSL' },
    { value: 'NDA', label: 'NDA' },
    { value: 'CDS', label: 'CDS' },
    { value: 'Banking', label: 'Banking' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4">
      <div className="max-w-7xl mx-auto py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-2">📝 Mock Tests</h1>
          <p className="text-gray-600 text-lg">Choose a test and start practicing!</p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          {examFilters.map((examFilter) => (
            <button
              key={examFilter.value}
              onClick={() => setFilter(examFilter.value)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                filter === examFilter.value
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-500'
              }`}
            >
              {examFilter.label}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading tests...</p>
          </div>
        )}

        {/* Tests Grid */}
        {!loading && tests.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tests.map((test) => (
              <div
                key={test._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-bold">
                      {test.exam}
                    </span>
                    <span className="text-white text-xs font-semibold">
                      {test.difficulty?.toUpperCase() || 'MIXED'}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{test.title}</h3>
                </div>

                {/* Body */}
                <div className="p-6">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-black text-indigo-600">{test.totalQuestions}</div>
                      <div className="text-xs text-gray-600">Questions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-black text-purple-600">{test.duration}</div>
                      <div className="text-xs text-gray-600">Minutes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-black text-green-600">{test.totalMarks}</div>
                      <div className="text-xs text-gray-600">Marks</div>
                    </div>
                  </div>

                  {/* Subjects */}
                  {test.subjects && test.subjects.length > 0 && (
                    <div className="mb-6">
                      <div className="text-xs font-semibold text-gray-500 mb-2">Subjects:</div>
                      <div className="flex flex-wrap gap-2">
                        {test.subjects.slice(0, 3).map((subject, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                          >
                            {subject}
                          </span>
                        ))}
                        {test.subjects.length > 3 && (
                          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            +{test.subjects.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Additional Info */}
                  <div className="mb-6 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Attempts:</span>
                      <span className="font-bold text-gray-900">{test.totalAttempts || 0}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Avg Score:</span>
                      <span className="font-bold text-gray-900">
                        {test.averageScore ? `${test.averageScore.toFixed(1)}%` : 'N/A'}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Link
                    to={`/tests/${test._id}`}
                    className="block w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    Start Test →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && tests.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Tests Available</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? 'No tests have been created yet.' 
                : `No tests found for ${filter}.`}
            </p>
            {filter !== 'all' && (
              <button
                onClick={() => setFilter('all')}
                className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
              >
                View All Tests
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestsList;
