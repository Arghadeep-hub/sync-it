'use client';

import { useEffect, useRef, useState } from 'react';

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            [0, 1, 2, 3].forEach((index) => {
              setTimeout(() => {
                setVisibleItems(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 300);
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

  const steps = [
    {
      icon: "🔗",
      title: "Connect Your Tools",
      description: "Seamlessly integrate with 50+ popular business tools including Slack, Gmail, Notion, and more"
    },
    {
      icon: "🤖",
      title: "AI Learns Your Business",
      description: "ORB's AI analyzes your data patterns and learns your unique business processes"
    },
    {
      icon: "🎯",
      title: "Get Intelligent Insights",
      description: "Receive personalized recommendations, automated workflows, and predictive analytics"
    },
    {
      icon: "🚀",
      title: "Scale with Confidence",
      description: "Make data-driven decisions and automate operations as you grow your startup"
    }
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600">
            Four simple steps to startup clarity
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary-red to-primary-coral opacity-30 hidden md:block"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`timeline-item transition-all duration-700 ${
                  visibleItems[index] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-white border-2 border-primary-red rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {step.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}