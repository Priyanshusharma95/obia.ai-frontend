import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Get auth token
const getAuthToken = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Get student analytics
export const getStudentAnalytics = async () => {
  try {
    const response = await axios.get(`${API_URL}/analytics/student`, {
      headers: getAuthToken()
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching analytics:', error);
    throw error;
  }
};

export default {
  getStudentAnalytics
};
