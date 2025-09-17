'use client';

import { useEffect, useRef, useState } from 'react';

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger animations with staggered delays
            [0, 1, 2].forEach((index) => {
              setTimeout(() => {
                setVisibleItems(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const problems = [
    "Drowning in Slack, Jira, Gmail, and meetings?",
    "No single view of your company or product health?",
    "Priorities scattered, decisions reactive?"
  ];

  return (
    <section id="problem" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-16">The Problem</h2>
        
        <div className="space-y-8 max-w-3xl mx-auto">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className={`problem-bullet transition-all duration-700 ${
                visibleItems[index] 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex-shrink-0 w-4 h-4 bg-primary-red rounded-full"></div>
              <p>{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}