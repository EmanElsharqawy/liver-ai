import { useEffect } from "react";

export default function TermsPage() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.title = "LiverCare AI | Next-Gen Medical Prediction";
  }, []);

  return (
    <div className="bg-grid-pattern">
      <div className="relative min-h-screen flex flex-col">
        {/* Ambient Background Lights */}
        <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
        {/* Flash Message Output */}
        {/* Navbar */}
        <header className="fixed top-0 w-full z-50 px-3 sm:px-6 py-3 sm:py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between glass-card px-4 sm:px-6 lg:px-8 py-3 rounded-2xl">
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a href="/" className="flex items-center gap-2 sm:gap-3">
                <img src="/images/Logo.png" alt="LiverCare AI Logo" className="h-8 sm:h-10 lg:h-12 w-auto object-contain" />
                <span className="text-base sm:text-lg lg:text-xl font-display font-bold text-white tracking-tight whitespace-nowrap">LiverCare <span className="text-accent-teal">AI</span></span>
              </a>
            </div>
            <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
              <a className="nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap" href="/#home">Home</a>
              <a className="nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap" href="/#engine">How it works</a>
              <a className="nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap" href="/#prediction">Prediction</a>
              <a className="nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap" href="/#about">About Project</a>
              <a className="nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap" href="/#contact">Contact</a>
            </nav>
            <div className="flex items-center gap-2 lg:gap-4 shrink-0">
              <a href="/login" className="hidden lg:inline-flex bg-accent-teal text-deep-navy font-bold px-5 py-2 rounded-full hover:bg-accent-teal/80 transition-colors text-sm neon-border no-underline">
                LOGIN
              </a>
              <button id="mobileMenuBtn" className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white">
                <span className="material-symbols-outlined">menu</span>
              </button>
            </div>
          </div>
          {/* Mobile Navbar Menu */}
          <div id="mobileMenu" className="lg:hidden hidden absolute top-full left-0 w-full px-3 sm:px-6 mt-2 pb-4">
            <div className="glass-card flex flex-col p-4 rounded-2xl gap-4">
              <a className="nav-link text-sm font-medium hover:text-accent-teal transition-colors" href="/#home">Home</a>
              <a className="nav-link text-sm font-medium hover:text-accent-teal transition-colors" href="/#engine">How it works</a>
              <a className="nav-link text-sm font-medium hover:text-accent-teal transition-colors" href="/#prediction">Prediction</a>
              <a className="nav-link text-sm font-medium hover:text-accent-teal transition-colors" href="/#about">About Project</a>
              <a className="nav-link text-sm font-medium hover:text-accent-teal transition-colors" href="/#contact">Contact</a>
              {/* Divider */}
              <div className="h-px bg-white/10 my-1" />
              {/* Auth buttons in mobile menu */}
              <a href="./profile.html" className="flex items-center gap-3 text-sm font-medium hover:text-accent-teal transition-colors">
                <span className="material-symbols-outlined text-base">account_circle</span>
                My Profile
              </a>
              <a href="./api/logout.html" className="flex items-center gap-3 text-sm font-medium text-red-400 hover:text-red-300 transition-colors">
                <span className="material-symbols-outlined text-base">logout</span>
                Logout
              </a>
              <a href="/login" className="flex items-center justify-center gap-2 bg-accent-teal text-deep-navy font-bold px-5 py-3 rounded-xl hover:bg-accent-teal/80 transition-colors text-sm neon-border no-underline">
                <span className="material-symbols-outlined text-base">login</span>
                LOGIN
              </a>
            </div>
          </div>
        </header>
        <main className="flex-grow">
          <main className="pt-32 pb-0 px-6">
            <div className="max-w-4xl mx-auto">
              {/* Page Header */}
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-3 bg-white/5 px-5 py-2 rounded-full mb-6 border border-white/10">
                  <span className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">gavel</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue text-sm font-bold uppercase tracking-wider">Legal Document</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-4">Terms &amp; Conditions</h1>
                <p className="text-slate-400 text-lg">Review our guidelines for a safe and professional medical experience.</p>
              </div>
              <div className="space-y-8">
                {/* Section 1 */}
                <div className="glass-card p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-teal">description</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">1. Acceptance of Terms</h2>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    By accessing and using LiverCare AI, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, you must not use our platform. These terms apply to all visitors, users, and others who access or use the service.
                  </p>
                </div>
                {/* Section 2 */}
                <div className="glass-card p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-blue">medical_services</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">2. Medical Disclaimer</h2>
                  </div>
                  <div className="p-5 bg-yellow-500/5 border border-yellow-500/20 rounded-xl mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-yellow-500">warning</span>
                      <span className="font-bold text-yellow-500 text-sm">Important Notice</span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      LiverCare AI is an artificial intelligence-assisted decision support tool. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions regarding a medical condition.
                    </p>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    The AI predictions provided by our platform are probabilistic assessments based on statistical models and should be validated through clinical examination by qualified medical professionals.
                  </p>
                </div>
                {/* Section 3 */}
                <div className="glass-card p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-teal">account_circle</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">3. User Accounts</h2>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> You must provide accurate and complete information when creating an account</li>
                    <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> You are responsible for maintaining the security of your account credentials</li>
                    <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> You must notify us immediately of any unauthorized access to your account</li>
                    <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> You must be a qualified medical professional to use clinical features</li>
                  </ul>
                </div>
                {/* Section 4 */}
                <div className="glass-card p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-blue">block</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">4. Prohibited Uses</h2>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">You agree not to use LiverCare AI for:</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span> Making final medical diagnoses without professional clinical validation</li>
                    <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span> Uploading false or misleading medical data</li>
                    <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span> Attempting to reverse-engineer the AI prediction algorithms</li>
                    <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-red-400 text-sm mt-1">close</span> Sharing or reselling predictions or reports without authorization</li>
                  </ul>
                </div>
                {/* Section 5 */}
                <div className="glass-card p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-teal">copyright</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">5. Intellectual Property</h2>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    All content, features, and functionality of LiverCare AI — including but not limited to AI models, algorithms, text, graphics, logos, and software — are the exclusive property of LiverCare AI and are protected by international copyright, trademark, and other intellectual property laws.
                  </p>
                </div>
                {/* Section 6 */}
                <div className="glass-card p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent-blue">shield</span>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white">6. Limitation of Liability</h2>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    To the maximum extent permitted by law, LiverCare AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. The platform is provided "as is" without warranties of any kind, either express or implied.
                  </p>
                </div>
                {/* Contact */}
                <div className="glass-card p-8 rounded-2xl neon-border text-center">
                  <span className="material-symbols-outlined text-accent-teal text-4xl mb-4">contact_support</span>
                  <h2 className="text-2xl font-display font-bold text-white mb-3">Questions About Terms?</h2>
                  <p className="text-slate-400 mb-6">If you have any questions about these Terms &amp; Conditions, please contact us.</p>
                  <a href="/#contact" className="inline-flex items-center gap-2 bg-accent-teal/20 text-accent-teal font-bold px-8 py-3 rounded-full hover:bg-accent-teal/30 transition-all">
                    <span className="material-symbols-outlined">mail</span> Contact Us
                  </a>
                </div>
              </div>
            </div>
          </main>
        </main>
        {/* Footer  */}
        <footer className="bg-deep-navy border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden mt-[135px]">
          {/* Background decorative elements */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-teal/5 blur-[120px] rounded-full -z-10" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-blue/5 blur-[100px] rounded-full -z-10" />
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
              {/* Branding Column */}
              <div className="lg:col-span-5 space-y-8">
                <div className="flex items-center gap-5">
                  <img src="/images/Logo.png" alt="LiverCare AI Logo" className="h-16 w-auto object-contain" />
                  <div className="h-10 w-px bg-white/10 hidden md:block" />
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white tracking-tight">LiverCare <span className="text-accent-teal">AI</span></h2>
                    <p className="text-accent-teal/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Next-Gen Medical AI</p>
                  </div>
                </div>
                <p className="text-slate-400 text-base leading-relaxed font-medium">
                  We lead the future in the intersection of artificial intelligence and hepatology, creating a world where liver disease is detected and managed with absolute precision and efficiency.
                </p>
              </div>
              {/* Navigation Pillars */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
                {/* Column: Ecosystem */}
                <div className="space-y-6">
                  <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">Ecosystem</h4>
                  <ul className="space-y-4">
                    <li><a href="/#home" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> Home Page
                      </a></li>
                    <li><a href="/#engine" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> How It Works
                      </a></li>
                    <li><a href="/#prediction" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> Prediction System
                      </a></li>
                  </ul>
                </div>
                {/* Column: Research */}
                <div className="space-y-6">
                  <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">Research</h4>
                  <ul className="space-y-4">
                    <li><a href="/#about" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> About Project
                      </a></li>
                    <li><a href="/ai-models" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> AI Models
                      </a></li>
                    <li><a href="/methodology" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> Medical Methodology
                      </a></li>
                  </ul>
                </div>
                {/* Column: Support */}
                <div className="space-y-6">
                  <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">Support</h4>
                  <ul className="space-y-4">
                    <li><a href="/#contact" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> Contact Us
                      </a></li>
                    <li><a href="/privacy" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> Privacy Policy
                      </a></li>
                    <li><a href="/terms" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                        <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span> Terms &amp; Conditions
                      </a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Footer Bottom Section */}
            <div className="pt-12 border-t border-white/5 flex flex-col items-center justify-center text-center">
              <p className="text-slate-500 text-xs">© 2026 LiverCare AI System. All rights reserved.</p>
            </div>
          </div>
        </footer>
        {/* Mobile Menu Toggle Script */}
        {/* Auth Modal */}
        <div id="authModal" className="fixed inset-0 z-[100] hidden items-center justify-center bg-deep-navy/80 backdrop-blur-sm">
          <div className="glass-card p-8 rounded-2xl w-full max-w-md neon-border relative transform scale-95 opacity-0 transition-all duration-300" id="authModalContent">
            <button id="closeAuthModal" className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-accent-teal/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal text-3xl">lock</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">Authentication Required</h3>
              <p className="text-slate-400 text-sm">Please log in or create an account to use the AI Prediction features.</p>
            </div>
            <div className="space-y-4">
              <a href="/login" className="w-full py-3 bg-accent-teal text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all neon-border">
                <span className="material-symbols-outlined">login</span>
                Log In
              </a>
              <a href="/register" className="w-full py-3 bg-white/5 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10">
                <span className="material-symbols-outlined">person_add</span>
                Create Account
              </a>
            </div>
          </div>
        </div>
        {/* Auth Modal & Event Interception Script */}
      </div>
    </div>
    
  );
}
