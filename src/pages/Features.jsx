import React, { useEffect } from 'react';

const Features = () => {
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

  const features = [
    {
      icon: '🎯',
      title: 'Adaptive Mock Tests',
      desc: 'Tests automatically adjust to your skill level. Too easy? We increase difficulty. Struggling? We provide easier questions to build confidence.',
      points: ['Real exam simulation', 'Timed tests', 'Instant results', 'Performance analysis']
    },
    {
      icon: '📊',
      title: 'Interactive Dashboard',
      desc: 'Beautiful, easy-to-understand dashboard showing your progress at a glance. Track strengths, weaknesses, and improvement over time.',
      points: ['Visual charts', 'Progress tracking', 'Achievement badges', 'Study streaks']
    },
    {
      icon: '🔍',
      title: 'Weakness Detection',
      desc: 'AI identifies your weak topics and creates personalized practice sessions to strengthen them systematically.',
      points: ['Topic analysis', 'Custom practice', 'Targeted improvement', 'Progress monitoring']
    },
    {
      icon: '📚',
      title: 'Massive Question Bank',
      desc: '50,000+ questions across all competitive exams. Questions are regularly updated to match current exam patterns.',
      points: ['SSC exams', 'NDA preparation', 'Previous years', 'Topic-wise practice']
    },
    {
      icon: '💬',
      title: 'Instant Feedback',
      desc: 'Get detailed explanations for every question immediately after answering. Understand not just what, but why!',
      points: ['Step-by-step solutions', 'Video explanations', 'Tips & tricks', 'Common mistakes']
    },
    {
      icon: '📖',
      title: 'Study Materials',
      desc: 'Access comprehensive study materials, notes, and revision guides for all subjects and topics.',
      points: ['Topic summaries', 'Formula sheets', 'Quick revisions', 'Important concepts']
    },
    {
      icon: '📱',
      title: 'Multi-Device Sync',
      desc: 'Study on phone, tablet, or computer. Your progress syncs automatically across all devices instantly.',
      points: ['Cloud sync', 'Offline mode', 'Mobile apps', 'Desktop support']
    },
    {
      icon: '🏆',
      title: 'Leaderboards',
      desc: 'Compete with students nationwide! Join challenges, climb rankings, and win badges and rewards.',
      points: ['Weekly challenges', 'National rankings', 'Friend competitions', 'Rewards system']
    },
  ];

  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 scroll-animate">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-50 to-accent-50 rounded-full border border-primary-200 mb-4">
            <span className="text-sm font-bold text-primary-600 uppercase tracking-wide">Features</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black mb-6">
            Everything You Need to <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">Excel</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful tools and features designed specifically for competitive exam success
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, i) => (
            <div key={i} className="scroll-animate bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{feature.desc}</p>
              <ul className="space-y-2">
                {feature.points.map((point, j) => (
                  <li key={j} className="flex items-center gap-2 text-gray-700">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
