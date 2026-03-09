import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    // Slight delay to ensure DOM is ready
    setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in');
            }
          });
        },
        { threshold: 0.1 }
      );

      document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
      });

      return () => observer.disconnect();
    }, 100);
  }, []);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto w-full py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content - Always Visible */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-50 to-pink-50 rounded-full border-2 border-indigo-200 mb-6">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse mr-2"></span>
                <span className="text-sm font-semibold text-indigo-600">AI-Powered Learning Platform</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight text-gray-900">
                Master Your <span className="bg-gradient-to-r from-indigo-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">Competitive Exams</span> with AI
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                Join 10,000+ successful students acing SSC, NDA, and competitive exams with personalized AI coaching! 🚀
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Link 
                  to="/register"
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Start Learning Free</span>
                  <span className="text-xl">→</span>
                </Link>
                <button className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-800 font-bold rounded-xl hover:border-indigo-500 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                  <span className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs">▶</span>
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <div className="text-sm font-bold text-gray-900">4.9/5 Rating</div>
                    <div className="text-xs text-gray-500">2,500+ Reviews</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-2xl">👥</span>
                  <div>
                    <div className="text-sm font-bold text-gray-900">10K+ Students</div>
                    <div className="text-xs text-gray-500">Active Learners</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <div className="text-sm font-bold text-gray-900">95% Pass Rate</div>
                    <div className="text-xs text-gray-500">Success Stories</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden lg:block relative">
              <div className="relative w-full h-[500px]">
                <div className="absolute top-0 left-0 w-48 h-32 bg-white rounded-2xl shadow-xl p-4 border border-gray-100" style={{animation: 'float 6s ease-in-out infinite'}}>
                  <div className="text-4xl mb-2">📊</div>
                  <div className="text-sm font-bold text-gray-800">Real-time Progress</div>
                </div>
                <div className="absolute top-32 right-0 w-48 h-32 bg-white rounded-2xl shadow-xl p-4 border border-gray-100" style={{animation: 'float 6s ease-in-out infinite 1s'}}>
                  <div className="text-4xl mb-2">🎯</div>
                  <div className="text-sm font-bold text-gray-800">Smart Practice</div>
                </div>
                <div className="absolute bottom-0 left-12 w-48 h-32 bg-white rounded-2xl shadow-xl p-4 border border-gray-100" style={{animation: 'float 6s ease-in-out infinite 2s'}}>
                  <div className="text-4xl mb-2">🤖</div>
                  <div className="text-sm font-bold text-gray-800">AI Analysis</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '📚', number: '50,000+', label: 'Practice Questions', desc: 'Updated regularly' },
              { icon: '📝', number: '15+', label: 'Exam Categories', desc: 'All major exams' },
              { icon: '🎯', number: '98.5%', label: 'Accuracy Rate', desc: 'AI predictions' },
              { icon: '⚡', number: '24/7', label: 'AI Support', desc: 'Always available' },
            ].map((stat, i) => (
              <div key={i} className="scroll-animate bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-2">{stat.number}</div>
                <div className="text-lg font-bold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-50 to-pink-50 rounded-full border-2 border-indigo-200 mb-4">
              <span className="text-sm font-bold text-indigo-600 uppercase tracking-wide">How It Works</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4 text-gray-900">Your Path to Success in 3 Steps</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">From beginner to expert - we guide you every step! 🎓</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '01', icon: '📝', title: 'Take Your First Test', desc: 'Start with our quick diagnostic test. No pressure, just honest feedback!', tags: ['10-min test', 'All exams'] },
              { num: '02', icon: '🤖', title: 'AI Analyzes You', desc: 'Our AI creates a personalized study plan just for YOU!', tags: ['Instant', 'Custom plan'] },
              { num: '03', icon: '📈', title: 'Watch Yourself Improve', desc: 'Track progress in real-time and celebrate wins!', tags: ['Smart practice', 'Live tracking'] },
            ].map((step, i) => (
              <div key={i} className="scroll-animate bg-white p-8 rounded-2xl border-2 border-gray-200 hover:border-indigo-500 hover:shadow-xl transition-all duration-300 relative">
                <div className="absolute top-6 right-6 w-14 h-14 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                  {step.num}
                </div>
                <div className="text-5xl mb-4">{step.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{step.desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {step.tags.map((tag, j) => (
                    <span key={j} className="px-3 py-1 bg-gray-100 text-indigo-600 rounded-full text-sm font-semibold">
                      ✓ {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4 text-gray-900">Why Students Love Us</h2>
            <p className="text-xl text-gray-600">Everything you need to excel 🎯</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '🎯', title: 'Adaptive Tests', desc: 'Tests that adjust to YOUR level in real-time!', link: '/features' },
              { icon: '🧠', title: 'AI Companion', desc: '24/7 assistant that never gets tired!', link: '/ai-analysis' },
              { icon: '📊', title: 'Dashboard', desc: 'Beautiful charts and badges!', link: '/features' },
              { icon: '⚡', title: 'Instant Feedback', desc: 'Learn from mistakes right away!', link: '/features' },
              { icon: '🏆', title: 'Leaderboards', desc: 'Compete and win badges!', link: '/features' },
              { icon: '📱', title: 'Study Anywhere', desc: 'Progress syncs everywhere!', link: '/features' },
            ].map((feature, i) => (
              <div key={i} className="scroll-animate bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{feature.desc}</p>
                <Link to={feature.link} className="text-indigo-600 font-semibold inline-flex items-center gap-2 hover:gap-4 transition-all">
                  Learn more <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-black mb-6">Ready to Start Your Success Story?</h2>
          <p className="text-xl mb-8 opacity-90">Join 10,000+ students crushing their exams!</p>
          
          <Link 
            to="/register"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-indigo-600 font-bold text-lg rounded-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            <span>Get Started Free!</span>
            <span>→</span>
          </Link>

          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>No credit card</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Start in 2 minutes</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
