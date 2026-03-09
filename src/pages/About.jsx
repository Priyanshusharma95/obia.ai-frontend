import React, { useEffect } from 'react';

const About = () => {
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

  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 scroll-animate">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-50 to-accent-50 rounded-full border border-primary-200 mb-4">
            <span className="text-sm font-bold text-primary-600 uppercase tracking-wide">About Us</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black mb-6">
            Empowering <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">Every Student</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to democratize quality education and help every student achieve their dreams
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="scroll-animate bg-gradient-to-br from-primary-500 to-primary-600 p-10 rounded-3xl text-white shadow-xl">
            <div className="text-5xl mb-4">🎯</div>
            <h2 className="text-3xl font-display font-black mb-4">Our Mission</h2>
            <p className="text-lg leading-relaxed opacity-90">
              To provide every competitive exam aspirant with world-class AI-powered learning tools, regardless of their background or location. We believe quality education should be accessible to all.
            </p>
          </div>

          <div className="scroll-animate bg-gradient-to-br from-accent-500 to-accent-600 p-10 rounded-3xl text-white shadow-xl">
            <div className="text-5xl mb-4">🔮</div>
            <h2 className="text-3xl font-display font-black mb-4">Our Vision</h2>
            <p className="text-lg leading-relaxed opacity-90">
              To become India's most trusted AI learning platform, helping millions of students achieve their career goals through personalized, effective, and engaging education.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="scroll-animate bg-gray-50 p-12 rounded-3xl mb-20">
          <h2 className="text-3xl font-display font-black text-center mb-12">Our Impact</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Active Students' },
              { number: '1M+', label: 'Tests Taken' },
              { number: '50K+', label: 'Questions' },
              { number: '95%', label: 'Satisfaction' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="scroll-animate mb-20">
          <h2 className="text-3xl font-display font-black text-center mb-12">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎓', title: 'Student First', desc: 'Every decision we make puts student success at the center' },
              { icon: '💡', title: 'Innovation', desc: 'Constantly improving with latest AI and educational technology' },
              { icon: '🤝', title: 'Accessibility', desc: 'Making quality education available to everyone, everywhere' },
              { icon: '📊', title: 'Data-Driven', desc: 'Using analytics and AI to provide best learning outcomes' },
              { icon: '🌟', title: 'Excellence', desc: 'Maintaining highest standards in content and user experience' },
              { icon: '💚', title: 'Integrity', desc: 'Building trust through transparency and ethical practices' },
            ].map((value, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="text-5xl mb-3">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
