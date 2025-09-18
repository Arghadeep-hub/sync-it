export default function EarlyAccessSection() {
  return (
    <section id="early-access" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Join the Future of Startup Management
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Be among the first founders to experience ORB's revolutionary AI-powered platform. 
            Get exclusive early access and help shape the future of startup operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Early Access Benefits */}
          <div className="space-y-8">
            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-red to-primary-coral rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">🎯</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Exclusive Beta Access
                  </h3>
                  <p className="text-gray-600">
                    Be the first to experience ORB's cutting-edge features before public launch.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-red to-primary-coral rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">💎</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Lifetime Founder Pricing
                  </h3>
                  <p className="text-gray-600">
                    Lock in special pricing that's 50% off regular rates, forever.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-red to-primary-coral rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">🤝</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Direct Founder Access
                  </h3>
                  <p className="text-gray-600">
                    Shape ORB's development with direct input to our founding team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sign Up Form */}
          <div className="glass-card p-8 rounded-2xl">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Reserve Your Spot
              </h3>
              <p className="text-gray-600">
                Join 500+ founders already on the waitlist
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Work Email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200"
                />
              </div>
              <div>
                <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-red focus:border-transparent transition-all duration-200">
                  <option>Company Stage</option>
                  <option>Pre-seed</option>
                  <option>Seed</option>
                  <option>Series A</option>
                  <option>Series B+</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full cta-button text-center"
              >
                🚀 Get Early Access
              </button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}