import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTest, startTest, submitTest } from '../api/tests';

const TakeTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  const [test, setTest] = useState(null);
  const [resultId, setResultId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    loadTest();
  }, [testId]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && test) {
      handleSubmit();
    }
  }, [timeLeft]);

  const loadTest = async () => {
    try {
      setLoading(true);
      const testData = await getTest(testId);
      
      if (testData.attempted) {
        if (window.confirm('You have already attempted this test. View results?')) {
          navigate(`/tests/${testId}/results/${testData.attemptId}`);
          return;
        }
      }

      const startData = await startTest(testId);
      setTest(startData.data.test);
      setResultId(startData.data.resultId);
      setStartTime(new Date(startData.data.startTime));
      setTimeLeft(startData.data.test.duration * 60);
    } catch (error) {
      alert('Error starting test: ' + (error.response?.data?.message || error.message));
      navigate('/tests');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (optionIndex) => {
    const questionId = test.questions[currentQuestion]._id;
    const currentTime = new Date();
    const timeTaken = Math.floor((currentTime - startTime) / 1000);
    
    setAnswers({
      ...answers,
      [questionId]: {
        questionId,
        selectedAnswer: optionIndex,
        timeTaken: timeTaken - Object.values(answers).reduce((sum, a) => sum + (a.timeTaken || 0), 0)
      }
    });
  };

  const handleSubmit = async () => {
    if (!window.confirm('Are you sure you want to submit the test?')) {
      return;
    }

    try {
      setSubmitting(true);
      const answerArray = Object.values(answers);
      const result = await submitTest(testId, resultId, answerArray);
      navigate(`/tests/${testId}/results/${result.data.resultId}`);
    } catch (error) {
      alert('Error submitting test: ' + (error.response?.data?.message || error.message));
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-3 text-sm text-gray-600">Loading test...</p>
        </div>
      </div>
    );
  }

  if (!test) return null;

  const question = test.questions[currentQuestion];
  const isAnswered = answers[question._id] !== undefined;

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Compact Fixed Header */}
      <div className="bg-white shadow-sm border-b fixed top-16 left-0 right-0 z-40">
        <div className="max-w-6xl mx-auto px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-sm font-bold text-gray-900 truncate">{test.title}</h1>
              <p className="text-xs text-gray-500">{test.exam}</p>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <div className="text-center">
                <div className={`text-lg font-bold ${timeLeft < 300 ? 'text-red-600' : 'text-indigo-600'}`}>
                  {formatTime(timeLeft)}
                </div>
                <div className="text-xs text-gray-500">Time</div>
              </div>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-4 py-1.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Compact Spacing */}
      <div className="max-w-6xl mx-auto px-3 py-4 mt-16">
        <div className="grid lg:grid-cols-4 gap-3">
          {/* Question Panel - Compact */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              {/* Question Header - Smaller */}
              <div className="flex items-center justify-between mb-3 pb-2 border-b">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-600">
                    Q {currentQuestion + 1}/{test.questions.length}
                  </span>
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs font-semibold">
                    {question.subject}
                  </span>
                  {question.difficulty && (
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      question.difficulty === 'easy' ? 'bg-green-50 text-green-600' :
                      question.difficulty === 'hard' ? 'bg-red-50 text-red-600' :
                      'bg-yellow-50 text-yellow-600'
                    }`}>
                      {question.difficulty}
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-600">
                  Marks: <span className="font-bold text-gray-900">{question.marks || 2}</span>
                </div>
              </div>

              {/* Question - Normal Size */}
              <div className="mb-4">
                <p className="text-base text-gray-900 leading-relaxed">{question.question}</p>
              </div>

              {/* Options - Compact */}
              <div className="space-y-2 mb-4">
                {question.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full p-3 rounded-lg text-left text-sm transition-all ${
                      answers[question._id]?.selectedAnswer === idx
                        ? 'bg-indigo-600 text-white border-2 border-indigo-600 shadow-md'
                        : 'bg-white border-2 border-gray-200 text-gray-900 hover:border-indigo-400 hover:bg-indigo-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        answers[question._id]?.selectedAnswer === idx
                          ? 'bg-white text-indigo-600'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="flex-1">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation - Compact */}
              <div className="flex items-center justify-between pt-3 border-t">
                <button
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>
                
                <span className="text-xs text-gray-500">
                  {Object.keys(answers).length} of {test.questions.length} answered
                </span>
                
                <button
                  onClick={() => setCurrentQuestion(Math.min(test.questions.length - 1, currentQuestion + 1))}
                  disabled={currentQuestion === test.questions.length - 1}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>

          {/* Question Grid - Compact */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-3 border border-gray-200 sticky top-32">
              <h3 className="text-sm font-bold text-gray-900 mb-3">Questions</h3>
              <div className="grid grid-cols-5 gap-1.5 max-h-96 overflow-y-auto">
                {test.questions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`aspect-square rounded text-xs font-bold transition-all ${
                      currentQuestion === idx
                        ? 'bg-indigo-600 text-white ring-2 ring-indigo-300'
                        : answers[q._id] !== undefined
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
              
              {/* Legend - Smaller */}
              <div className="mt-3 pt-3 border-t space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-green-100 rounded"></div>
                  <span className="text-gray-600">Answered</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-gray-100 rounded"></div>
                  <span className="text-gray-600">Not Answered</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-indigo-600 rounded"></div>
                  <span className="text-gray-600">Current</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TakeTest;
