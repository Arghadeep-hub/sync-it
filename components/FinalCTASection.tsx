'use client';

import { useEffect, useRef, useState } from 'react';

export default function FinalCTASection() {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`py-20 bg-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
          <span className="inline-block">👉</span> Stop drowning in tools.<br />
          Start leading with clarity.
        </h2>
        
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Join forward-thinking founders who are already using AI ControlTower to stay focused and make better decisions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="cta-button animate-pulse-glow">
            🚀 Get Early Access
          </button>
          <p className="text-sm text-gray-500">
            Free during beta • No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}