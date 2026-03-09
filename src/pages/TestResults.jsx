import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTestResults } from '../api/tests';

const TestResults = () => {
  const { testId, resultId } = useParams();
  const [result, setResult] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSolutions, setShowSolutions] = useState(false);

  useEffect(() => {
    loadResults();
  }, [testId, resultId]);

  const loadResults = async () => {
    try {
      setLoading(true);
      const data = await getTestResults(testId, resultId);
      setResult(data.data.result);
      setAnalysis(data.data.analysis);
    } catch (error) {
      alert('Error loading results: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!result || !analysis) return null;

  const isPassed = result.percentage >= 40;

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4">
      <div className="max-w-7xl mx-auto py-8">
        {/* Score Card */}
        <div className={`rounded-3xl p-8 mb-8 text-white ${
          isPassed 
            ? 'bg-gradient-to-r from-green-500 to-green-600' 
            : 'bg-gradient-to-r from-red-500 to-red-600'
        }`}>
          <div className="text-center">
            <div className="text-6xl mb-4">{isPassed ? '🎉' : '📚'}</div>
            <h1 className="text-4xl font-black mb-2">
              {isPassed ? 'Congratulations!' : 'Keep Practicing!'}
            </h1>
            <p className="text-xl opacity-90 mb-6">
              {result.test.title}
            </p>

            <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-black">{result.score}</div>
                <div className="text-sm opacity-90">Score</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-black">{result.percentage.toFixed(1)}%</div>
                <div className="text-sm opacity-90">Percentage</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-black">#{result.rank}</div>
                <div className="text-sm opacity-90">Rank</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-black">{isPassed ? 'PASS' : 'FAIL'}</div>
                <div className="text-sm opacity-90">Status</div>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Correct</h3>
              <div className="text-3xl">✅</div>
            </div>
            <div className="text-4xl font-black text-green-600">{analysis.correctAnswers}</div>
            <div className="text-sm text-gray-600">out of {result.totalQuestions}</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Wrong</h3>
              <div className="text-3xl">❌</div>
            </div>
            <div className="text-4xl font-black text-red-600">{analysis.wrongAnswers}</div>
            <div className="text-sm text-gray-600">negative marks applied</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Unattempted</h3>
              <div className="text-3xl">⏭️</div>
            </div>
            <div className="text-4xl font-black text-gray-600">{analysis.unattempted}</div>
            <div className="text-sm text-gray-600">not answered</div>
          </div>
        </div>

        {/* Subject-wise Analysis */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">📊 Subject-wise Performance</h2>
          <div className="space-y-4">
            {Object.entries(analysis.subjectAnalysis).map(([subject, stats]) => (
              <div key={subject} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-gray-900">{subject}</h3>
                  <div className="text-2xl font-black text-indigo-600">
                    {stats.accuracy.toFixed(1)}%
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{stats.total}</div>
                    <div className="text-xs text-gray-600">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-600">{stats.correct}</div>
                    <div className="text-xs text-gray-600">Correct</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-red-600">{stats.wrong}</div>
                    <div className="text-xs text-gray-600">Wrong</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-600">{stats.unattempted}</div>
                    <div className="text-xs text-gray-600">Skipped</div>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all"
                    style={{ width: `${stats.accuracy}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Solutions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">📝 Question-wise Analysis</h2>
            <button
              onClick={() => setShowSolutions(!showSolutions)}
              className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {showSolutions ? 'Hide Solutions' : 'Show Solutions'}
            </button>
          </div>

          {showSolutions && (
            <div className="space-y-6">
              {result.answers.map((answer, idx) => {
                const question = answer.question;
                const userAnswer = answer.selectedAnswer;
                const correctAnswer = question.correctAnswer;
                const isCorrect = answer.isCorrect;

                return (
                  <div key={idx} className={`border-2 rounded-xl p-6 ${
                    isCorrect ? 'border-green-200 bg-green-50' : 
                    userAnswer !== undefined ? 'border-red-200 bg-red-50' : 
                    'border-gray-200 bg-gray-50'
                  }`}>
                    {/* Question */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                        isCorrect ? 'bg-green-500' : 
                        userAnswer !== undefined ? 'bg-red-500' : 
                        'bg-gray-400'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-white rounded text-xs font-semibold">
                            {question.subject}
                          </span>
                          <span className="text-xs text-gray-600">{question.topic}</span>
                        </div>
                        <p className="text-gray-900 font-medium">{question.question}</p>
                      </div>
                    </div>

                    {/* Options */}
                    <div className="space-y-2 mb-4">
                      {question.options.map((option, optIdx) => (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-lg ${
                            optIdx === correctAnswer
                              ? 'bg-green-100 border-2 border-green-500'
                              : optIdx === userAnswer && !isCorrect
                              ? 'bg-red-100 border-2 border-red-500'
                              : 'bg-white border border-gray-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-700">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{option}</span>
                            {optIdx === correctAnswer && <span className="ml-auto text-green-600">✓ Correct</span>}
                            {optIdx === userAnswer && !isCorrect && <span className="ml-auto text-red-600">✗ Your Answer</span>}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Explanation */}
                    {question.explanation && (
                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="font-bold text-gray-900 mb-2">💡 Explanation:</div>
                        <p className="text-gray-700">{question.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Link
            to="/tests"
            className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            Take Another Test
          </Link>
          <Link
            to="/dashboard"
            className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-900 font-bold rounded-xl hover:border-indigo-500 transition-all"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TestResults;
