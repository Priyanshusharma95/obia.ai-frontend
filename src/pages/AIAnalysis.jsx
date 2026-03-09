import React, { useEffect } from 'react';

const AIAnalysis = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('animate-in');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const capabilities = [
    { icon: '📊', title: 'Performance Analysis', desc: 'AI examines every answer, tracking accuracy, time, and patterns to understand your capabilities.' },
    { icon: '🔮', title: 'Predictive Modeling', desc: 'Predict exam readiness and identify problem areas before they become critical.' },
    { icon: '🎯', title: 'Adaptive Paths', desc: 'AI continuously adjusts your learning path based on real-time performance data.' },
    { icon: '🧩', title: 'Pattern Recognition', desc: 'Identify patterns in mistakes - conceptual gaps or challenging question types.' },
    { icon: '💡', title: 'Smart Recommendations', desc: 'Get personalized suggestions for tests and materials that maximize improvement.' },
    { icon: '⚡', title: 'Cognitive Optimization', desc: 'AI understands when you are learning optimally and when you need breaks.' },
  ];

  const benefits = [
    { icon: '⚡', title: 'Faster Progress', desc: 'Focus only on what matters' },
    { icon: '🎯', title: 'Precision Targeting', desc: 'Address specific weaknesses' },
    { icon: '📈', title: 'Measurable Results', desc: 'Track concrete improvements' },
    { icon: '🧠', title: 'Smart Learning', desc: 'Match your cognitive patterns' },
    { icon: '⏱️', title: 'Time Optimization', desc: 'AI-optimized study plans' },
    { icon: '🎓', title: 'Confidence Building', desc: 'See progress visualized' },
  ];

  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 scroll-animate">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-50 to-accent-50 rounded-full border border-primary-200 mb-4">
            <span className="text-sm font-bold text-primary-600 uppercase tracking-wide">AI Technology</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black mb-6">
            Powered by <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">Advanced AI</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI engine doesn't just evaluate answers—it understands your learning journey and guides you to success
          </p>
        </div>

        {/* AI Core Visual */}
        <div className="scroll-animate mb-20 text-center">
          <div className="inline-block relative">
            <div className="w-48 h-48 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse-slow">
              <div className="text-6xl">🤖</div>
            </div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 border-2 border-primary-300 rounded-full -translate-x-1/2 -translate-y-1/2 animate-spin" style={{ animationDuration: '10s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 border-2 border-accent-300 rounded-full -translate-x-1/2 -translate-y-1/2 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {capabilities.map((cap, i) => (
            <div key={i} className="scroll-animate bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="text-5xl mb-3">{cap.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">{cap.title}</h3>
              <p className="text-gray-600 text-sm">{cap.desc}</p>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="scroll-animate bg-gradient-to-r from-primary-50 to-accent-50 p-12 rounded-3xl border border-primary-200">
          <h2 className="text-3xl font-display font-black text-center mb-12">Why AI-Powered Learning Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-2">{benefit.icon}</div>
                <h4 className="font-bold text-lg mb-1 text-gray-900">{benefit.title}</h4>
                <p className="text-sm text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;
