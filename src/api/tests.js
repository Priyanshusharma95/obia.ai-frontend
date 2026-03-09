import api from './axios';

// Get all tests
export const getTests = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await api.get(`/tests?${params}`);
  return response.data;
};

// Get single test
export const getTest = async (testId) => {
  const response = await api.get(`/tests/${testId}`);
  return response.data;
};

// Start test
export const startTest = async (testId) => {
  const response = await api.post(`/tests/${testId}/start`);
  return response.data;
};

// Submit test
export const submitTest = async (testId, resultId, answers) => {
  const response = await api.post(`/tests/${testId}/submit`, {
    resultId,
    answers
  });
  return response.data;
};

// Get test results
export const getTestResults = async (testId, resultId) => {
  const response = await api.get(`/tests/${testId}/results/${resultId}`);
  return response.data;
};

// Get test history
export const getTestHistory = async () => {
  const response = await api.get('/tests/history');
  return response.data;
};

// Create test (Admin only)
export const createTest = async (testData) => {
  const response = await api.post('/tests', testData);
  return response.data;
};

// Question APIs (Admin)
export const getQuestions = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await api.get(`/questions?${params}`);
  return response.data;
};

export const createQuestion = async (questionData) => {
  const response = await api.post('/questions', questionData);
  return response.data;
};

export const bulkCreateQuestions = async (questions) => {
  const response = await api.post('/questions/bulk', { questions });
  return response.data;
};

// Get leaderboard
export const getLeaderboard = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await api.get(`/leaderboard?${params}`);
  return response.data;
};
