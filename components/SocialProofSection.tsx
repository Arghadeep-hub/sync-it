"use client";

import { useEffect, useRef, useState } from "react";

export default function IntegrationsSection() {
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

  const integrations = [
    { name: "Gmail", icon: "📧", color: "from-red-500 to-red-600" },
    { name: "Slack", icon: "💬", color: "from-purple-500 to-purple-600" },
    { name: "Notion", icon: "📝", color: "from-gray-700 to-gray-800" },
    { name: "Google Calendar", icon: "📅", color: "from-blue-500 to-blue-600" },
    { name: "Jira", icon: "🎯", color: "from-blue-600 to-blue-700" },
    { name: "Mixpanel", icon: "📊", color: "from-indigo-500 to-indigo-600" },
  ];

  return (
    <section
      id="integrations"
      ref={sectionRef}
      className={`py-20 bg-primary-gray transition-all duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Integration Visualization */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            One Platform, All Your Tools
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ORB seamlessly connects with your existing workflow, bringing all
            your data into one intelligent dashboard.
          </p>
        </div>

        {/* Interactive Node Diagram */}
        <div className="relative max-w-4xl mx-auto mb-16">
          <div className="relative h-96 md:h-[500px] flex items-center justify-center">
            {/* Central ORB Hub */}
            <div className="absolute z-10 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-r from-primary-red to-primary-coral rounded-full flex items-center justify-center shadow-2xl animate-pulse-glow">
              <span className="text-white font-bold text-2xl md:text-4xl">
                O
              </span>
            </div>

            {/* Integration Nodes */}
            {integrations.map((integration, index) => {
              const angle = index * 60 * (Math.PI / 180); // 60 degrees apart
              const radius = 120; // Distance from center
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div key={integration.name} className="absolute">
                  {/* Connection Line */}
                  <div
                    className="absolute w-px bg-gradient-to-r from-primary-red/30 to-transparent origin-left"
                    style={{
                      height: `${radius}px`,
                      transform: `rotate(${angle}rad)`,
                      left: "50%",
                      top: "50%",
                      transformOrigin: "0 0",
                    }}
                  />

                  {/* Integration Node */}
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r ${integration.color} rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer group`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      left: "50%",
                      top: "50%",
                      marginLeft: "-32px",
                      marginTop: "-32px",
                    }}
                  >
                    <span className="text-2xl md:text-3xl">
                      {integration.icon}
                    </span>

                    {/* Tooltip */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                      {integration.name}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Animated Connection Pulses */}
            {integrations.map((_, index) => {
              const angle = index * 60 * (Math.PI / 180);
              return (
                <div
                  key={`pulse-${index}`}
                  className="absolute w-2 h-2 bg-primary-red rounded-full animate-ping"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: `translate(${Math.cos(angle) * 60}px, ${
                      Math.sin(angle) * 60
                    }px)`,
                    animationDelay: `${index * 0.5}s`,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Integration Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Unified Data Intelligence
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Stop switching between dozens of tools. ORB automatically syncs
              data from all your platforms, giving you a single source of truth
              for your entire startup operation.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our AI analyzes patterns across all your tools to surface insights
              {"you'd"} never find manually, helping you make faster, smarter
              decisions.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary-red rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">
                  Real-time data synchronization
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary-red rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">
                  AI-powered insights across platforms
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary-red rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">
                  Secure, enterprise-grade connections
                </span>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-2xl">
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-gray-900">
                Integration Stats
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">50+</div>
                  <div className="text-sm text-gray-600">Integrations</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">24/7</div>
                  <div className="text-sm text-gray-600">Sync</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">5min</div>
                  <div className="text-sm text-gray-600">Setup</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
