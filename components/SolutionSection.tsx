'use client';

import { useEffect, useRef, useState } from 'react';

export default function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            [0, 1, 2].forEach((index) => {
              setTimeout(() => {
                setVisibleCards(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 200);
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
      icon: "📌",
      title: "Top 3 things that matter today",
      description: "AI-prioritized from all your tools. No more context switching or missed priorities."
    },
    {
      icon: "📊",
      title: "Health dashboard",
      description: "Finance burn, sprint velocity, blockers — all your key metrics in one view."
    },
    {
      icon: "📝",
      title: "Smart notes",
      description: "Auto meeting recaps with action items. Never miss important decisions again."
    }
  ];

  return (
    <section id="solution" ref={sectionRef} className="py-20 bg-primary-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Start your day with clarity
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to lead your startup, powered by AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
      </div>
    </section>
  );
}