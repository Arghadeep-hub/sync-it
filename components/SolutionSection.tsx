'use client';

import { useEffect, useRef, useState } from 'react';

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false, false, false, false]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            [0, 1, 2, 3, 4, 5].forEach((index) => {
              setTimeout(() => {
                setVisibleCards(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 150);
            });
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

  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Insights",
      description: "Get intelligent recommendations and predictions based on your startup's data patterns and industry benchmarks."
    },
    {
      icon: "⚡",
      title: "Automated Workflows",
      description: "Streamline repetitive tasks with smart automation that learns from your team's behavior and preferences."
    },
    {
      icon: "📊",
      title: "Real-time Analytics",
      description: "Monitor key metrics, track performance, and make data-driven decisions with comprehensive dashboards."
    },
    {
      icon: "🔗",
      title: "Seamless Integrations",
      description: "Connect all your favorite tools and platforms in one unified workspace for maximum efficiency."
    },
    {
      icon: "🎯",
      title: "Smart Prioritization",
      description: "AI algorithms help you focus on what matters most by automatically ranking tasks and opportunities."
    },
    {
      icon: "🛡️",
      title: "Enterprise Security",
      description: "Bank-level security with end-to-end encryption, SOC 2 compliance, and advanced access controls."
    }
  ];

  return (
    <section id="features" ref={sectionRef} className="py-20 bg-primary-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Modern Startups
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ORB combines cutting-edge AI with intuitive design to give you everything you need to scale your startup efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`feature-card transition-all duration-700 ${
                visibleCards[index] 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Feature Highlight */}
        <div className="mt-16">
          <div className="glass-card p-8 rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Trusted by Growing Startups
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  ORB is designed for the unique challenges of startup life. From pre-seed to Series A, 
                  our platform scales with your team and adapts to your changing needs.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-red to-primary-coral rounded-full border-2 border-white"></div>
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white"></div>
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full border-2 border-white"></div>
                  </div>
                  <span className="text-sm text-gray-600">Trusted by 500+ founders</span>
                </div>
              </div>
              <div className="relative">
                <div className="glass-card p-6 rounded-xl">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Startup Health Score</span>
                      <span className="text-2xl font-bold text-green-600">94%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{width: '94%'}}></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Revenue Growth</span>
                        <div className="font-semibold text-green-600">+127%</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Team Efficiency</span>
                        <div className="font-semibold text-blue-600">89%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}