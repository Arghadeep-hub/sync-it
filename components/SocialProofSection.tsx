'use client';

import { useEffect, useRef, useState } from 'react';

export default function SocialProofSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`py-20 bg-primary-gray transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Integration Logos */}
        <div className="text-center mb-16">
          <h3 className="text-lg font-medium text-gray-500 mb-8">
            Integrates with your existing tools
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="integration-logo">
              <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="font-bold text-gray-600">Slack</span>
              </div>
            </div>
            <div className="integration-logo">
              <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="font-bold text-gray-600">Jira</span>
              </div>
            </div>
            <div className="integration-logo">
              <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="font-bold text-gray-600">Google</span>
              </div>
            </div>
            <div className="integration-logo">
              <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="font-bold text-gray-600">Notion</span>
              </div>
            </div>
            <div className="integration-logo">
              <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="font-bold text-gray-600">Mixpanel</span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8 rounded-2xl text-center">
            <blockquote className="text-2xl font-medium text-gray-900 mb-6 leading-relaxed">
              "This feels like having a Chief of Staff in my pocket."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-red to-primary-coral rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Beta Founder</div>
                <div className="text-sm text-gray-500">Early Access User</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}