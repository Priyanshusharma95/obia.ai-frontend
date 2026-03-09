import React, { useState, useEffect } from 'react';
import { Line, Bar, Radar, Doughnut } from 'react-chartjs-2';
import { getStudentAnalytics } from '../api/analytics';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const data = await getStudentAnalytics();
      setAnalytics(data.data);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading your analytics...</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-xl p-12 text-center">
          <div className="text-5xl mb-3">📊</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No Data Yet</h3>
          <p className="text-sm text-gray-600">Take some tests to see your analytics</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'trends', label: 'Trends', icon: '📈' },
    { id: 'subjects', label: 'Subjects', icon: '📚' },
    { id: 'insights', label: 'Insights', icon: '💡' },
  ];

  // Chart data
  const trendData = {
    labels: analytics.performanceTrend?.map((_, i) => `Test ${i + 1}`) || [],
    datasets: [{
      label: 'Score %',
      data: analytics.performanceTrend?.map(t => t.score) || [],
      borderColor: '#4F46E5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      tension: 0.4,
      fill: true,
    }]
  };

  const subjectData = {
    labels: analytics.subjectPerformance?.map(s => s.subject) || [],
    datasets: [{
      label: 'Average Score %',
      data: analytics.subjectPerformance?.map(s => s.averageScore) || [],
      backgroundColor: [
        '#4F46E5', '#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'
      ],
    }]
  };

  const difficultyData = {
    labels: ['Easy', 'Medium', 'Hard'],
    datasets: [{
      label: 'Accuracy %',
      data: [
        analytics.difficultyPerformance?.easy || 0,
        analytics.difficultyPerformance?.medium || 0,
        analytics.difficultyPerformance?.hard || 0
      ],
      backgroundColor: 'rgba(79, 70, 229, 0.2)',
      borderColor: '#4F46E5',
      borderWidth: 2,
    }]
  };

  const passFailData = {
    labels: ['Passed', 'Failed'],
    datasets: [{
      data: [
        analytics.overview?.passRate || 0,
        100 - (analytics.overview?.passRate || 0)
      ],
      backgroundColor: ['#10B981', '#EF4444'],
    }]
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Analytics Dashboard</h1>
          <p className="text-sm text-gray-600">Track your performance and progress</p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All Time</option>
          <option value="30">Last 30 Days</option>
          <option value="7">Last 7 Days</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[120px] px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon="📝"
              label="Total Tests"
              value={analytics.overview?.totalTests || 0}
              color="indigo"
            />
            <StatCard
              icon="📊"
              label="Average Score"
              value={`${analytics.overview?.averageScore?.toFixed(1) || 0}%`}
              color="green"
              trend={analytics.overview?.averageScore > 60 ? '+' : '-'}
            />
            <StatCard
              icon="🎯"
              label="Highest Score"
              value={`${analytics.overview?.highestScore || 0}%`}
              color="purple"
            />
            <StatCard
              icon="✅"
              label="Pass Rate"
              value={`${analytics.overview?.passRate?.toFixed(0) || 0}%`}
              color="blue"
            />
          </div>

          {/* Streak Banner */}
          {analytics.streak?.current > 0 && (
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-3xl">🔥</span>
                    <h3 className="text-xl font-bold">You're on Fire!</h3>
                  </div>
                  <p className="text-orange-100">
                    {analytics.streak.current} day study streak • Keep it going!
                  </p>
                  {analytics.streak.longest > analytics.streak.current && (
                    <p className="text-sm text-orange-200 mt-1">
                      Your best streak: {analytics.streak.longest} days
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">{analytics.streak.current}</div>
                  <div className="text-sm text-orange-100">days</div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-4">
            <ChartCard title="Pass/Fail Distribution" icon="📊">
              <Doughnut data={passFailData} options={{ maintainAspectRatio: true }} />
            </ChartCard>
            <ChartCard title="Difficulty Analysis" icon="🎯">
              <Radar data={difficultyData} options={{ maintainAspectRatio: true }} />
            </ChartCard>
          </div>
        </div>
      )}

      {/* Trends Tab */}
      {activeTab === 'trends' && (
        <div className="space-y-6">
          <ChartCard title="Performance Trend" icon="📈" subtitle="Your last 10 tests">
            <Line data={trendData} options={{ maintainAspectRatio: true, responsive: true }} />
          </ChartCard>

          <div className="grid lg:grid-cols-3 gap-4">
            <StatCard
              icon="⏱️"
              label="Avg Time per Question"
              value={`${analytics.overview?.averageTimePerQuestion?.toFixed(1) || 0}s`}
              color="blue"
            />
            <StatCard
              icon="✅"
              label="Total Correct"
              value={analytics.overview?.totalCorrect || 0}
              color="green"
            />
            <StatCard
              icon="❌"
              label="Total Incorrect"
              value={analytics.overview?.totalIncorrect || 0}
              color="red"
            />
          </div>
        </div>
      )}

      {/* Subjects Tab */}
      {activeTab === 'subjects' && (
        <div className="space-y-6">
          <ChartCard title="Subject Performance" icon="📚" subtitle="Average scores by subject">
            <Bar data={subjectData} options={{ maintainAspectRatio: true, responsive: true }} />
          </ChartCard>

          {/* Strengths & Weaknesses */}
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                <span className="text-xl mr-2">💪</span>
                Your Strengths
              </h3>
              {analytics.strengths?.length > 0 ? (
                <div className="space-y-2">
                  {analytics.strengths.map((subject, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-sm font-semibold text-gray-900">{subject.subject}</span>
                      <span className="text-sm font-bold text-green-600">{subject.averageScore.toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Take more tests to identify strengths</p>
              )}
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                <span className="text-xl mr-2">🎯</span>
                Needs Improvement
              </h3>
              {analytics.weaknesses?.length > 0 ? (
                <div className="space-y-2">
                  {analytics.weaknesses.map((subject, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <span className="text-sm font-semibold text-gray-900">{subject.subject}</span>
                      <span className="text-sm font-bold text-red-600">{subject.averageScore.toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Keep up the good work!</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div className="space-y-6">
          {/* Recommendations */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              <span className="text-xl mr-2">💡</span>
              Personalized Recommendations
            </h3>
            {analytics.recommendations?.length > 0 ? (
              <div className="space-y-3">
                {analytics.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                    <span className="text-xl">✨</span>
                    <p className="text-sm text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">Take more tests to get recommendations</p>
            )}
          </div>

          {/* Recent Tests */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              <span className="text-xl mr-2">📝</span>
              Recent Tests
            </h3>
            {analytics.recentTests?.length > 0 ? (
              <div className="space-y-2">
                {analytics.recentTests.map((test, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{test.testTitle}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(test.completedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${test.passed ? 'text-green-600' : 'text-red-600'}`}>
                        {test.score.toFixed(0)}%
                      </div>
                      <div className="text-xs text-gray-500">
                        {test.passed ? '✅ Passed' : '❌ Failed'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No recent tests</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon, label, value, color, trend }) => (
  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-2">
      <span className="text-2xl">{icon}</span>
      {trend && (
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
          trend === '+' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {trend === '+' ? '↑' : '↓'}
        </span>
      )}
    </div>
    <div className={`text-2xl font-bold text-${color}-600`}>{value}</div>
    <div className="text-xs text-gray-500 mt-1">{label}</div>
  </div>
);

const ChartCard = ({ title, subtitle, icon, children }) => (
  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
    <div className="mb-4">
      <h3 className="font-bold text-gray-900 flex items-center">
        {icon && <span className="text-xl mr-2">{icon}</span>}
        {title}
      </h3>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
    <div className="h-64">
      {children}
    </div>
  </div>
);

export default Analytics;
