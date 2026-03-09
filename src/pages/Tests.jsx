import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTests } from '../api/tests';
import { useAuth } from '../context/AuthContext';

const Tests = () => {
  const { user } = useAuth();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ exam: '', subject: '', difficulty: '' });
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadTests();
  }, [filters]);

  const loadTests = async () => {
    try {
      setLoading(true);
      const data = await getTests(filters);
      setTests(data.data || []);
    } catch (error) {
      console.error('Error loading tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const exams = ['SSC-CGL', 'SSC-CHSL', 'UPSC', 'GATE', 'CAT', 'NDA', 'CDS', 'Banking', 'Railways'];
  const subjects = ['Mathematics', 'Reasoning', 'English', 'General Knowledge', 'Science', 'History'];

  const filteredTests = tests.filter(test =>
    test.title.toLowerCase().includes(search.toLowerCase())
  );

  const recommendedTests = tests.filter(t => t.exam === user?.targetExam).slice(0, 3);
  const allTests = filteredTests;

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Browse Tests</h1>
        <p className="text-sm text-gray-600">Choose a test and start practicing</p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="grid lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="lg:col-span-1">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tests..."
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Exam Filter */}
          <div>
            <select
              value={filters.exam}
              onChange={(e) => setFilters({ ...filters, exam: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Exams</option>
              {exams.map(exam => (
                <option key={exam} value={exam}>{exam}</option>
              ))}
            </select>
          </div>

          {/* Subject Filter */}
          <div>
            <select
              value={filters.subject}
              onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <select
              value={filters.difficulty}
              onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Levels</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(filters.exam || filters.subject || filters.difficulty) && (
          <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-600">Active Filters:</span>
            {filters.exam && (
              <span className="inline-flex items-center px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-medium">
                {filters.exam}
                <button onClick={() => setFilters({ ...filters, exam: '' })} className="ml-1 hover:text-indigo-900">×</button>
              </span>
            )}
            {filters.subject && (
              <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                {filters.subject}
                <button onClick={() => setFilters({ ...filters, subject: '' })} className="ml-1 hover:text-green-900">×</button>
              </span>
            )}
            {filters.difficulty && (
              <span className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                {filters.difficulty}
                <button onClick={() => setFilters({ ...filters, difficulty: '' })} className="ml-1 hover:text-purple-900">×</button>
              </span>
            )}
            <button onClick={() => setFilters({ exam: '', subject: '', difficulty: '' })} className="text-xs font-semibold text-gray-600 hover:text-gray-900">
              Clear All
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-3 text-sm text-gray-600">Loading tests...</p>
        </div>
      ) : (
        <>
          {/* Recommended Tests */}
          {recommendedTests.length > 0 && !filters.exam && !filters.subject && !search && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">📌 Recommended for You</h2>
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                  Based on your target: {user?.targetExam}
                </span>
              </div>
              <div className="grid lg:grid-cols-3 gap-4">
                {recommendedTests.map((test) => (
                  <TestCard key={test._id} test={test} recommended />
                ))}
              </div>
            </div>
          )}

          {/* All Tests */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">All Tests</h2>
              <span className="text-sm text-gray-600">{allTests.length} tests found</span>
            </div>
            
            {allTests.length > 0 ? (
              <div className="grid lg:grid-cols-3 gap-4">
                {allTests.map((test) => (
                  <TestCard key={test._id} test={test} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
                <div className="text-5xl mb-3">🔍</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No Tests Found</h3>
                <p className="text-sm text-gray-600 mb-4">Try adjusting your filters or search</p>
                <button
                  onClick={() => {
                    setFilters({ exam: '', subject: '', difficulty: '' });
                    setSearch('');
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const TestCard = ({ test, recommended }) => (
  <div className={`bg-white rounded-xl p-5 shadow-sm border hover:shadow-lg transition-all ${
    recommended ? 'border-indigo-200 bg-gradient-to-br from-white to-indigo-50' : 'border-gray-100'
  }`}>
    <div className="flex items-start justify-between mb-3">
      <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${
        recommended ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-700'
      }`}>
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
    
    <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 min-h-[2.5rem]">{test.title}</h3>
    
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

    {test.subjects && test.subjects.length > 0 && (
      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {test.subjects.slice(0, 3).map((subject, idx) => (
            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">
              {subject}
            </span>
          ))}
          {test.subjects.length > 3 && (
            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">
              +{test.subjects.length - 3}
            </span>
          )}
        </div>
      </div>
    )}

    <Link
      to={`/tests/${test._id}`}
      className="block w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold rounded-lg text-center hover:shadow-lg transition-all"
    >
      Start Test →
    </Link>
  </div>
);

export default Tests;
