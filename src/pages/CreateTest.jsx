import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTest } from '../api/tests';

const CreateTest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    exam: 'SSC-CGL',
    subjects: [],
    duration: 60,
    questionCount: 50,
    difficulty: 'mixed'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const exams = ['SSC-CGL', 'SSC-CHSL', 'NDA', 'CDS', 'Banking', 'Other'];
  const allSubjects = [
    'Quantitative Aptitude',
    'Reasoning',
    'English',
    'General Knowledge',
    'General Awareness',
    'Mathematics',
    'Science',
    'History',
    'Geography',
    'Current Affairs',
    'Computer Awareness'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubjectToggle = (subject) => {
    const newSubjects = formData.subjects.includes(subject)
      ? formData.subjects.filter(s => s !== subject)
      : [...formData.subjects, subject];
    
    setFormData({
      ...formData,
      subjects: newSubjects
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setError('Please enter a test title');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const result = await createTest(formData);
      alert(`Test created successfully! ${result.data.totalQuestions} questions selected.`);
      navigate('/admin/tests');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create test');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4">
      <div className="max-w-4xl mx-auto py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-2">📝 Create New Test</h1>
          <p className="text-gray-600">Configure test settings and let the system select questions</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Test Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Test Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., SSC CGL Mock Test 1"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>

            {/* Exam */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Exam *
              </label>
              <select
                name="exam"
                value={formData.exam}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
                required
              >
                {exams.map(exam => (
                  <option key={exam} value={exam}>{exam}</option>
                ))}
              </select>
            </div>

            {/* Subjects */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Subjects (Leave empty for all subjects)
              </label>
              <div className="grid md:grid-cols-2 gap-3">
                {allSubjects.map((subject) => (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => handleSubjectToggle(subject)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      formData.subjects.includes(subject)
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        formData.subjects.includes(subject)
                          ? 'bg-indigo-600 border-indigo-600'
                          : 'border-gray-300'
                      }`}>
                        {formData.subjects.includes(subject) && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                          </svg>
                        )}
                      </div>
                      <span className="text-sm font-medium">{subject}</span>
                    </div>
                  </button>
                ))}
              </div>
              {formData.subjects.length > 0 && (
                <p className="mt-2 text-sm text-gray-600">
                  {formData.subjects.length} subject{formData.subjects.length !== 1 ? 's' : ''} selected
                </p>
              )}
            </div>

            {/* Test Settings */}
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Duration (minutes) *
                </label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="10"
                  max="240"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Questions *
                </label>
                <input
                  type="number"
                  name="questionCount"
                  value={formData.questionCount}
                  onChange={handleChange}
                  min="1"
                  max="200"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Difficulty *
                </label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none"
                  required
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                  <option value="mixed">Mixed</option>
                </select>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="text-2xl">ℹ️</div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900 mb-1">How it works</h4>
                  <p className="text-sm text-blue-700">
                    The system will automatically select <strong>{formData.questionCount} random questions</strong> from the question bank 
                    {formData.subjects.length > 0 ? ` in ${formData.subjects.join(', ')}` : ' across all subjects'} 
                    {' '}for {formData.exam} exam
                    {formData.difficulty !== 'mixed' ? ` with ${formData.difficulty} difficulty` : ''}.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold rounded-xl hover:shadow-xl transition-all disabled:opacity-50"
              >
                {loading ? 'Creating Test...' : 'Create Test'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/dashboard')}
                className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-indigo-500 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTest;
