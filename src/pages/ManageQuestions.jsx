import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getQuestions } from '../api/tests';

const ManageQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    exam: '',
    subject: '',
    difficulty: ''
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadQuestions();
  }, [filters, page]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const queryParams = { ...filters, page, limit: 20 };
      Object.keys(queryParams).forEach(key => !queryParams[key] && delete queryParams[key]);
      
      const data = await getQuestions(queryParams);
      setQuestions(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4">
      <div className="max-w-7xl mx-auto py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">📚 Manage Questions</h1>
            <p className="text-gray-600">View and manage your question bank</p>
          </div>
          <Link
            to="/admin/questions/add"
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold rounded-xl hover:shadow-lg transition-all"
          >
            ➕ Add Question
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Exam</label>
              <select
                value={filters.exam}
                onChange={(e) => handleFilterChange('exam', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
              >
                <option value="">All Exams</option>
                <option value="SSC-CGL">SSC CGL</option>
                <option value="SSC-CHSL">SSC CHSL</option>
                <option value="NDA">NDA</option>
                <option value="CDS">CDS</option>
                <option value="Banking">Banking</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
              <select
                value={filters.subject}
                onChange={(e) => handleFilterChange('subject', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
              >
                <option value="">All Subjects</option>
                <option value="Quantitative Aptitude">Quantitative Aptitude</option>
                <option value="Reasoning">Reasoning</option>
                <option value="English">English</option>
                <option value="General Knowledge">General Knowledge</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Difficulty</label>
              <select
                value={filters.difficulty}
                onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
              >
                <option value="">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setFilters({ exam: '', subject: '', difficulty: '' });
                  setPage(1);
                }}
                className="w-full px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Questions List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading questions...</p>
          </div>
        ) : questions.length > 0 ? (
          <div className="space-y-4">
            {questions.map((question, idx) => (
              <div key={question._id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0">
                    {(page - 1) * 20 + idx + 1}
                  </div>
                  
                  <div className="flex-1">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                        {question.exam}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                        {question.subject}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">
                        {question.topic}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                        question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {question.difficulty?.toUpperCase()}
                      </span>
                    </div>

                    {/* Question */}
                    <p className="text-gray-900 font-medium mb-3">{question.question}</p>

                    {/* Options */}
                    <div className="grid md:grid-cols-2 gap-2 mb-3">
                      {question.options.map((option, optIdx) => (
                        <div
                          key={optIdx}
                          className={`p-2 rounded-lg text-sm ${
                            optIdx === question.correctAnswer
                              ? 'bg-green-50 border-2 border-green-500 font-semibold'
                              : 'bg-gray-50 border border-gray-200'
                          }`}
                        >
                          <span className="font-bold mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                          {option}
                          {optIdx === question.correctAnswer && (
                            <span className="ml-2 text-green-600">✓ Correct</span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Marks: <strong>{question.marks || 2}</strong></span>
                      <span>Negative: <strong>{question.negativeMarks || 0.5}</strong></span>
                      <span>Attempted: <strong>{question.timesAttempted || 0}</strong></span>
                      {question.timesAttempted > 0 && (
                        <span>Success Rate: <strong>{question.successRate?.toFixed(1)}%</strong></span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg font-semibold disabled:opacity-50 hover:border-indigo-500 transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg font-semibold disabled:opacity-50 hover:border-indigo-500 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Questions Found</h3>
            <p className="text-gray-600 mb-6">Add questions to get started!</p>
            <Link
              to="/admin/questions/add"
              className="inline-block px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Add Your First Question
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageQuestions;
