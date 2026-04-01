import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/landing.css'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      {/* Navigation */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>
                account_balance
              </span>
            </div>
            <span className="text-lg font-bold tracking-tighter text-primary">Civic Luminary</span>
          </div>
          <div className="flex gap-4">
            <Link to="/login" className="btn px-6 py-2 bg-white border border-outline-variant/50 rounded-lg text-sm font-bold hover:bg-surface-container transition-colors">
              Sign In
            </Link>
            <Link to="/login" className="btn px-6 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold hover:shadow-lg transition-all">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
        {/* Background Decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-on-surface mb-6">
              Submit. Track. <span className="text-primary">Resolve.</span>
            </h1>
            <p className="text-xl text-on-surface-variant mb-8 leading-relaxed">
              Empower your voice through our comprehensive grievance redressal system. Submit, track, and resolve citizen petitions with transparency and efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login" className="btn btn-primary px-8 py-4 rounded-full font-black text-lg flex items-center justify-center gap-2">
                <span>Submit Your Petition</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <button className="btn btn-outlined px-8 py-4 rounded-full font-black text-lg flex items-center justify-center gap-2">
                <span>Watch Demo</span>
                <span className="material-symbols-outlined">play_circle</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-primary mb-2">1.2M+</div>
              <p className="text-on-surface-variant">Petitions Submitted</p>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">45</div>
              <p className="text-on-surface-variant">Departments</p>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">4 days</div>
              <p className="text-on-surface-variant">Average Resolution Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tighter text-on-surface mb-4">How it works</h2>
          <p className="text-on-surface-variant text-lg">Simple, transparent, and effective grievance management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Step 1 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-container font-black text-2xl mx-auto mb-4">
              01
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Submit</h3>
            <p className="text-on-surface-variant">File a comprehensive petition with details, documents, and media to support your grievance.</p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-container font-black text-2xl mx-auto mb-4">
              02
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Analyze</h3>
            <p className="text-on-surface-variant">Our AI system categorizes and routes your petition to the appropriate department automatically.</p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-container font-black text-2xl mx-auto mb-4">
              03
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Resolve</h3>
            <p className="text-on-surface-variant">Track real-time updates and official statements as your grievance progresses toward resolution.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Features List */}
            <div>
              <h2 className="text-4xl font-black tracking-tighter text-on-surface mb-8">
                Why choose Civic <span className="text-primary">Luminary?</span>
              </h2>

              <div className="space-y-6">
                {/* Feature 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>
                        verified
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface mb-1">Transparent</h3>
                    <p className="text-on-surface-variant">Complete visibility into petition status and departmental actions at every stage.</p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>
                        lightning_bolt
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface mb-1">Fast Processing</h3>
                    <p className="text-on-surface-variant">AI-powered categorization ensures your petition reaches the right department instantly.</p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>
                        security
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface mb-1">Secure & Private</h3>
                    <p className="text-on-surface-variant">Your data is protected with enterprise-grade encryption and security protocols.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Image */}
            <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 h-96 flex items-center justify-center">
              <div className="text-center">
                <span className="material-symbols-outlined text-9xl text-primary/20" style={{fontVariationSettings: "'FILL' 1"}}>
                  emoji_events
                </span>
                <p className="text-on-surface-variant mt-4">Real-time petition tracking visualization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-on-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black tracking-tighter mb-4">Ready to make your voice heard?</h2>
          <p className="text-on-primary/90 text-lg mb-8">Join thousands of citizens already using Civic Luminary to drive positive change in their communities.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="btn bg-white text-primary px-8 py-4 rounded-full font-black text-lg hover:shadow-lg transition-all">
              Submit Your Petition
            </Link>
            <button className="btn border-2 border-white text-white px-8 py-4 rounded-full font-black text-lg hover:bg-white/10 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/20 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-on-surface mb-4">About</h4>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">About Civic Luminary</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-on-surface mb-4">Support</h4>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-on-surface mb-4">Legal</h4>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-on-surface mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-all" title="Language">
                  <span className="material-symbols-outlined">language</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-all" title="Forum">
                  <span className="material-symbols-outlined">forum</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-all" title="Mail">
                  <span className="material-symbols-outlined">mail</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-outline-variant/20 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-on-surface-variant text-sm">
              © 2024 Civic Luminary. Official Citizen Engagement Portal.
            </p>
            <p className="text-on-surface-variant text-sm mt-4 md:mt-0">
              Built with ❤️ for citizen empowerment
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
