import { useEffect, useState } from "react";
import AuthModal from "../components/ui/AuthModal";
import { useAuth } from "../contexts/AuthContext";

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activePredictionTab, setActivePredictionTab] = useState("report");
  const [activeNavHash, setActiveNavHash] = useState(window.location.hash || "#home");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [gender, setGender] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null); 
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.title = "LiverCare AI | Next-Gen Medical Prediction";
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.closest(".custom-dropdown")) return;
      setOpenDropdown(null);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  useEffect(() => {
    const handleProtectedClick = (e) => {
      if (isLoggedIn) return;

      const target = e.target.closest("a, button");
      if (!target) return;

      const text = (target.innerText || "").toLowerCase();
      const id = (target.id || "").toLowerCase();

      const isAnalyzeBtn = id.startsWith("analyze");
      const hasTriggerText =
        text.includes("try prediction") ||
        text.includes("try it now") ||
        text.includes("analyze with ai") ||
        text.includes("analyze report with ai") ||
        text.includes("analyze image with ai");

      if (isAnalyzeBtn || hasTriggerText) {
        e.preventDefault();
        e.stopPropagation();
        setAuthModalOpen(true);
      }
    };

    document.body.addEventListener("click", handleProtectedClick, true);
    return () => document.body.removeEventListener("click", handleProtectedClick, true);
  }, [isLoggedIn]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveNavHash(window.location.hash || "#home");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div>
      <div className="bg-grid-pattern">
        <div className="relative min-h-screen flex flex-col">
          {/* Ambient Background Lights */}
          <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10 pointer-events-none">
          </div>
          <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10 pointer-events-none">
          </div>
          {/* Flash Message Output */}
          {/* Navbar */}
          <header className="fixed top-0 w-full z-50 px-3 sm:px-6 py-3 sm:py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between glass-card px-4 sm:px-6 lg:px-8 py-3 rounded-2xl">
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <a href="/" className="flex items-center gap-2 sm:gap-3">
                  <img src="/images/Logo.png" alt="LiverCare AI Logo" className="h-8 sm:h-10 lg:h-12 w-auto object-contain" />
                  <span className="text-base sm:text-lg lg:text-xl font-display font-bold text-white tracking-tight whitespace-nowrap">LiverCare
                    <span className="text-accent-teal">AI</span></span>
                </a>
              </div>
              <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
                <a onClick={() => setActiveNavHash("#home")} className={`nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-accent-teal after:origin-left after:transition-transform after:duration-300 ${activeNavHash === "#home" ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`} href="/#home">Home</a>
                <a onClick={() => setActiveNavHash("#engine")} className={`nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-accent-teal after:origin-left after:transition-transform after:duration-300 ${activeNavHash === "#engine" ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`} href="/#engine">How it works</a>
                <a onClick={() => setActiveNavHash("#prediction")} className={`nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-accent-teal after:origin-left after:transition-transform after:duration-300 ${activeNavHash === "#prediction" ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`} href="/#prediction">Prediction</a>
                <a onClick={() => setActiveNavHash("#about")} className={`nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-accent-teal after:origin-left after:transition-transform after:duration-300 ${activeNavHash === "#about" ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`} href="/#about">About Project</a>
                <a onClick={() => setActiveNavHash("#contact")} className={`nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-accent-teal after:origin-left after:transition-transform after:duration-300 ${activeNavHash === "#contact" ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`} href="/#contact">Contact</a>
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
                <a onClick={() => setActiveNavHash("#home")} className={`nav-link text-sm font-medium hover:text-accent-teal transition-colors ${activeNavHash === "#home" ? "underline underline-offset-4 decoration-accent-teal decoration-2" : ""}`} href="/#home">Home</a>
                <a onClick={() => setActiveNavHash("#engine")} className={`nav-link text-sm font-medium hover:text-accent-teal transition-colors ${activeNavHash === "#engine" ? "underline underline-offset-4 decoration-accent-teal decoration-2" : ""}`} href="/#engine">How it works</a>
                <a onClick={() => setActiveNavHash("#prediction")} className={`nav-link text-sm font-medium hover:text-accent-teal transition-colors ${activeNavHash === "#prediction" ? "underline underline-offset-4 decoration-accent-teal decoration-2" : ""}`} href="/#prediction">Prediction</a>
                <a onClick={() => setActiveNavHash("#about")} className={`nav-link text-sm font-medium hover:text-accent-teal transition-colors ${activeNavHash === "#about" ? "underline underline-offset-4 decoration-accent-teal decoration-2" : ""}`} href="/#about">About Project</a>
                <a onClick={() => setActiveNavHash("#contact")} className={`nav-link text-sm font-medium hover:text-accent-teal transition-colors ${activeNavHash === "#contact" ? "underline underline-offset-4 decoration-accent-teal decoration-2" : ""}`} href="/#contact">Contact</a>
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
            <main>
              <section className="min-h-screen flex items-center pt-20 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-6 overflow-hidden" id="home">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
                  {/* Left Content */}
                  <div className="z-10 lg:col-span-7 xl:col-span-7 flex flex-col justify-center py-2 sm:py-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-[10px] sm:text-xs font-bold tracking-widest uppercase md:w-max mb-4 sm:mb-6">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal" />
                      </span>
                      AI-Powered Early Detection
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-tight mb-4 sm:mb-6">
                      Smart Liver <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">
                        Disease Prediction
                      </span>
                    </h1>
                    <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-lg mb-6 sm:mb-10 leading-relaxed">
                      An AI-based system that analyzes medical laboratory results to support early detection
                      of
                      liver diseases,
                      including Hepatitis B, Hepatitis C, and Liver Cirrhosis. The platform provides
                      data-driven
                      risk assessment
                      to assist patients and healthcare professionals.
                    </p>
                    <div className="flex flex-wrap gap-3 sm:gap-4">
                      <a className="px-5 sm:px-8 py-3 sm:py-4 bg-accent-teal text-deep-navy font-bold rounded-xl flex items-center gap-2 hover:bg-opacity-90 transition-all neon-border text-sm sm:text-base" href="#prediction">
                        <span className="material-symbols-outlined text-lg sm:text-2xl">analytics</span>
                        Try Prediction
                      </a>
                      <div className="glass-card px-4 sm:px-6 py-3 sm:py-4 rounded-xl flex items-center gap-3 sm:gap-4">
                        <div className="text-lg sm:text-2xl font-bold text-white">AI Model</div>
                        <div className="text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-tighter">
                          Trained on medical datasets <br />
                          With validated performance metrics
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Right Content (3D Liver Model) */}
                  <div className="relative w-full lg:col-span-5 xl:col-span-5 flex items-stretch mt-6 lg:mt-0 py-2 sm:py-4">
                    <div className="relative w-full rounded-2xl overflow-hidden glass-card neon-border min-h-[280px] sm:min-h-[350px] lg:min-h-0 lg:h-full">
                      <iframe title="3D Liver Model" src="https://sketchfab.com/models/699bcb84087a4d5d85d6babb2a6778b1/embed?autostart=1&ui_infos=0&ui_controls=1&ui_watermark=0" className="w-full h-full absolute inset-0" frameBorder={0} allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen>
                      </iframe>
                    </div>
                  </div>
                </div>
              </section>
              {/* How It Works Section */}
              <section className="py-8 sm:py-12 px-4 sm:px-6 relative overflow-hidden mb-8 sm:mb-12" id="engine">
                {/* Background Effects */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-accent-teal/10 blur-[100px] rounded-full -z-10">
                </div>
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent-blue/10 blur-[100px] rounded-full -z-10">
                </div>
                <div className="max-w-7xl mx-auto">
                  {/* Section Header */}
                  <div className="text-center mb-10 sm:mb-16">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 sm:mb-4">
                      <span className="material-symbols-outlined text-sm sm:text-base">psychology</span>
                      How It Works
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 sm:mb-6">
                      Simple <span className="text-accent-teal">3-Step</span> Process
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
                      Our AI system makes liver disease prediction accessible to everyone. No medical
                      expertise
                      required.
                    </p>
                  </div>
                  {/* Steps */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-16">
                    {/* Step 1 */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center hover:border-accent-teal/50 transition-colors duration-300">
                      <div className="w-14 h-14 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-accent-teal/10 rounded-2xl flex items-center justify-center">
                        <div className="text-2xl font-bold text-accent-teal">1</div>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold text-white mb-2 sm:mb-4">Enter Lab Values</h3>
                      <p className="text-slate-400 mb-6">
                        Simply enter your blood test results. We guide you through each parameter.
                      </p>
                      <div className="flex justify-center">
                        <span className="material-symbols-outlined text-accent-teal text-3xl">drive_file_rename_outline</span>
                      </div>
                    </div>
                    {/* Step 2 */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center hover:border-accent-blue/50 transition-colors duration-300">
                      <div className="w-14 h-14 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-accent-blue/10 rounded-2xl flex items-center justify-center">
                        <div className="text-2xl font-bold text-accent-blue">2</div>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold text-white mb-2 sm:mb-4">AI Analysis</h3>
                      <p className="text-slate-400 mb-6">
                        Our advanced AI compares your values with hundreds of medical cases to identify
                        patterns and risks.
                      </p>
                      <div className="flex justify-center">
                        <span className="material-symbols-outlined text-accent-blue text-3xl">psychology</span>
                      </div>
                    </div>
                    {/* Step 3 */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center hover:border-accent-teal/50 transition-colors duration-300">
                      <div className="w-14 h-14 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-accent-teal/10 rounded-2xl flex items-center justify-center">
                        <div className="text-2xl font-bold text-accent-teal">3</div>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold text-white mb-2 sm:mb-4">Get Results</h3>
                      <p className="text-slate-400 mb-6">
                        Receive clear, easy-to-understand risk assessments with actionable recommendations
                        for
                        next steps.
                      </p>
                      <div className="flex justify-center">
                        <span className="material-symbols-outlined text-accent-teal text-3xl">insights</span>
                      </div>
                    </div>
                  </div>
                  {/* How AI Works - Simple Explanation */}
                  {/* How AI Works - Simple Explanation */}
                  <div className="glass-card p-5 sm:p-8 rounded-2xl neon-border">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center">
                      {/* Left Content */}
                      <div>
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                            <span className="material-symbols-outlined text-accent-teal text-2xl">smart_toy</span>
                          </div>
                          <h3 className="text-lg sm:text-2xl font-display font-bold text-white">The AI Behind
                            the Scenes</h3>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-accent-teal/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <span className="material-symbols-outlined text-accent-teal text-sm">check</span>
                            </div>
                            <div>
                              <h4 className="font-bold text-white mb-1">Trained on Real Medical Data</h4>
                              <p className="text-sm text-slate-400">Learned from hundreds of actual
                                patient
                                cases and lab results.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-accent-blue/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <span className="material-symbols-outlined text-accent-blue text-sm">check</span>
                            </div>
                            <div>
                              <h4 className="font-bold text-white mb-1">Pattern Recognition</h4>
                              <p className="text-sm text-slate-400">Identifies subtle patterns humans
                                might
                                miss in lab values.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-accent-teal/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <span className="material-symbols-outlined text-accent-teal text-sm">check</span>
                            </div>
                            <div>
                              <h4 className="font-bold text-white mb-1">Consistent Analysis</h4>
                              <p className="text-sm text-slate-400">Applies learned patterns consistently
                                to
                                every case without variation.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-accent-blue/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <span className="material-symbols-outlined text-accent-blue text-sm">check</span>
                            </div>
                            <div>
                              <h4 className="font-bold text-white mb-1">Data-Driven Approach</h4>
                              <p className="text-sm text-slate-400">Model developed using established and
                                diverse medical datasets.</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-8">
                          <a href="#prediction" className="px-6 py-3 bg-accent-teal text-deep-navy font-bold rounded-xl flex items-center gap-2 hover:bg-opacity-90 transition-all neon-border w-fit">
                            <span className="material-symbols-outlined">play_arrow</span>
                            Try It Now
                          </a>
                        </div>
                      </div>
                      {/* Right Content - Minimal Diagram */}
                      <div className="relative h-64 flex items-center justify-center">
                        <div className="flex items-center justify-center gap-4 w-full">
                          {/* Lab Values Card */}
                          <div className="glass-card p-4 rounded-xl w-28 text-center">
                            <span className="material-symbols-outlined text-accent-teal text-2xl mb-2">input</span>
                            <div className="text-xs font-bold text-white">Lab Values</div>
                          </div>
                          {/* Arrow */}
                          <div className="flex items-center">
                            <span className="material-symbols-outlined text-accent-blue text-3xl">arrow_forward</span>
                          </div>
                          {/* AI Brain Card */}
                          <div className="glass-card p-4 rounded-xl w-36 text-center neon-border">
                            <span className="material-symbols-outlined text-accent-blue text-3xl mb-2 animate-pulse">psychology</span>
                            <div className="text-sm font-bold text-white">AI Brain</div>
                            <div className="text-xs text-slate-400">Processing</div>
                          </div>
                          {/* Arrow */}
                          <div className="flex items-center">
                            <span className="material-symbols-outlined text-accent-teal text-3xl">arrow_forward</span>
                          </div>
                          {/* Results Card */}
                          <div className="glass-card p-4 rounded-xl w-28 text-center">
                            <span className="material-symbols-outlined text-accent-teal text-2xl mb-2">insights</span>
                            <div className="text-xs font-bold text-white">Results</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div></section>
              <section className="py-8 sm:py-12 px-4 sm:px-6 relative overflow-hidden" id="prediction">
                {/* تأثيرات خلفية ديناميكية */}
                <div className="absolute top-1/4 left-0 w-64 h-64 bg-accent-teal/10 blur-[100px] rounded-full -z-10 animate-pulse-slow">
                </div>
                <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-accent-blue/10 blur-[100px] rounded-full -z-10 animate-pulse-slow" style={{animationDelay: '2s'}} />
                <div className="max-w-7xl mx-auto">
                  {/* عنوان القسم */}
                  <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-sm font-bold tracking-widest uppercase mb-4">
                      <span className="material-symbols-outlined text-base">experiment</span>
                      Live AI Prediction
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 sm:mb-6">
                      Try The <span className="text-accent-teal">AI Model</span>
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
                      Enter laboratory values to receive AI-powered risk assessment for liver diseases.
                    </p>
                  </div>
                  {/* محاكاة لواجهة الدخول */}
                  {/* Prediction UI */}
                  <div className="glass-card p-4 sm:p-6 lg:p-8 rounded-2xl mb-8 sm:mb-12 neon-border">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-accent-teal text-2xl">auto_awesome</span>
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-white">AI-Powered
                        Liver Disease Prediction
                      </h3>
                    </div>
                    {/* Patient Information Section */}
                    <div className="bg-white/[0.03] rounded-2xl border border-white/10 p-4 sm:p-6 mb-6 sm:mb-8">
                      <h4 className="text-sm sm:text-base lg:text-lg font-bold text-accent-teal mb-4 sm:mb-6 flex items-center gap-2">
                        <span className="material-symbols-outlined text-2xl">person</span>
                        Patient Data
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        <div>
                          <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300 mb-2">
                            First Name
                          </label>
                          <input type="text" id="patientFirstName" className="w-full bg-deep-navy/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-all text-sm" placeholder="Ali" required />
                        </div>
                        <div>
                          <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300 mb-2">
                            Last Name
                          </label>
                          <input type="text" id="patientLastName" className="w-full bg-deep-navy/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-all text-sm" placeholder="Mohammed" required />
                        </div>
                        <div>
                          <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300 mb-2">
                            Gender
                          </label>
                          <div className="relative custom-dropdown" id="genderDropdown">
                            <button
                              type="button"
                              onClick={() => setOpenDropdown((prev) => (prev === "gender" ? null : "gender"))}
                              className="dropdown-trigger w-full bg-deep-navy/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm flex items-center justify-between hover:border-accent-teal transition-all"
                            >
                              <span className={`selected-value ${gender ? "" : "text-gray-500"}`}>
                                {gender ? (gender === "male" ? "Male" : "Female") : "Select gender"}
                              </span>
                              <span className="material-symbols-outlined transition-transform duration-300">expand_more</span>
                            </button>
                            <div
                              className={`dropdown-options absolute top-full left-0 w-full mt-2 bg-deep-navy border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl ${
                                openDropdown === "gender" ? "" : "hidden"
                              }`}
                            >
                              <button
                                type="button"
                                className="option w-full text-left px-4 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors text-sm"
                                onClick={() => {
                                  setGender("male");
                                  setOpenDropdown(null);
                                }}
                              >
                                Male
                              </button>
                              <button
                                type="button"
                                className="option w-full text-left px-4 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors text-sm"
                                onClick={() => {
                                  setGender("female");
                                  setOpenDropdown(null);
                                }}
                              >
                                Female
                              </button>
                            </div>
                            <input type="hidden" id="patientGender" value={gender} readOnly />
                          </div>
                        </div>
                        <div>
                          <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300 mb-2">
                            Age (Years)
                          </label>
                          <input type="number" id="ageSlider" min={1} max={120} className="w-full bg-deep-navy/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-all text-sm" placeholder="e.g. 25" required />
                        </div>
                      </div>
                    </div>
                    {/* Tab buttons */}
                    <div className="glass-card rounded-2xl border border-white/10 bg-gray-900/70 mb-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                        {/* Upload report tab */}
                        <button
                          type="button"
                          onClick={() => setActivePredictionTab("report")}
                          className={`prediction-tab-btn btn-upload-report flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-3 sm:py-4 text-left text-xs sm:text-sm transition-colors ${
                            activePredictionTab === "report"
                              ? "font-semibold bg-accent-teal/15 text-white"
                              : "font-medium text-gray-300 hover:text-white"
                          }`}
                          data-tab="report"
                        >
                          <span className="material-symbols-outlined text-accent-teal text-xl sm:text-2xl shrink-0">upload_file</span>
                          <span className="space-y-0.5">
                            <span className="block text-xs sm:text-sm">Upload report</span>
                            <span className="block text-[10px] sm:text-[11px] text-gray-300">Attach lab
                              report document.</span>
                          </span>
                        </button>
                        {/* Analyze data tab */}
                        <button
                          type="button"
                          onClick={() => setActivePredictionTab("analyze")}
                          className={`prediction-tab-btn btn-analyze-data flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-3 sm:py-4 text-left text-xs sm:text-sm transition-colors ${
                            activePredictionTab === "analyze"
                              ? "font-semibold bg-accent-teal/15 text-white"
                              : "font-medium text-gray-300 hover:text-white"
                          }`}
                          data-tab="analyze"
                        >
                          <span className="material-symbols-outlined text-accent-teal text-xl sm:text-2xl shrink-0">auto_graph</span>
                          <span className="space-y-0.5">
                            <span className="block text-xs sm:text-sm">Manual Entry</span>
                            <span className="block text-[10px] sm:text-[11px] text-gray-400">Enter lab
                              results to
                              predict.</span>
                          </span>
                        </button>
                        {/* Upload image tab */}
                        <button
                          type="button"
                          onClick={() => setActivePredictionTab("image")}
                          className={`prediction-tab-btn btn-upload-image flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-3 sm:py-4 text-left text-xs sm:text-sm transition-colors ${
                            activePredictionTab === "image"
                              ? "font-semibold bg-accent-teal/15 text-white"
                              : "font-medium text-gray-300 hover:text-white"
                          }`}
                          data-tab="image"
                        >
                          <span className="material-symbols-outlined text-accent-teal text-xl sm:text-2xl shrink-0">image</span>
                          <span className="space-y-0.5">
                            <span className="block text-xs sm:text-sm">Upload image</span>
                            <span className="block text-[10px] sm:text-[11px] text-gray-400">Add liver scan
                              or
                              ultrasound.</span>
                          </span>
                        </button>
                      </div>
                    </div>
                    {/* Report upload tab content */}
                    <div
                      id="tab-report"
                      className={`prediction-tab-panel ${activePredictionTab === "report" ? "" : "hidden"}`}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
                        {/* Upload section */}
                        <div className="lg:col-span-7">
                          <div className="glass-card p-4 sm:p-7 rounded-2xl neon-border h-full bg-gradient-to-br from-accent-teal/10 via-deep-navy to-deep-navy flex flex-col">
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-12 h-12 bg-accent-teal/25 rounded-xl flex items-center justify-center ring-1 ring-accent-teal/50">
                                <span className="material-symbols-outlined text-accent-teal text-2xl">upload_file</span>
                              </div>
                              <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">Upload Lab
                                  Report
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-300">
                                  Upload lab document securely.
                                </p>
                              </div>
                            </div>
                            <label htmlFor="reportInput" className="group flex-1 flex flex-col items-center justify-center gap-4 border border-dashed border-accent-teal/50 rounded-2xl p-4 bg-deep-navy/70 hover:bg-deep-navy/80 transition cursor-pointer mb-6 min-h-[300px]">
                              <div id="reportPlaceholder" className="text-center space-y-1.5">
                                <span className="w-14 h-14 rounded-full bg-accent-teal/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-teal/30 transition shadow-[0_0_30px_rgba(45,212,191,0.35)]">
                                  <span className="material-symbols-outlined text-accent-teal text-3xl">cloud_upload</span>
                                </span>
                                <p className="text-sm sm:text-base text-white font-medium">
                                  Drop your report here or <span className="text-accent-teal">browse
                                    files</span>
                                </p>
                                <p className="text-[11px] text-gray-400">
                                  Maximum size 10 MB • PDF, DOCX, TXT formats
                                </p>
                              </div>
                              <div id="reportPreview" className="hidden w-full text-left p-4 bg-deep-navy/50 rounded-xl border border-accent-teal/30 mt-auto mb-auto">
                                <div className="flex items-start justify-between">
                                  <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-accent-teal text-3xl">description</span>
                                    <div>
                                      <h4 id="reportPreviewName" className="font-medium text-white text-sm">
                                      </h4>
                                      <p id="reportPreviewSize" className="text-xs text-gray-400">
                                      </p>
                                    </div>
                                  </div>
                                  <button type="button" id="removeReportBtn" className="text-red-400 hover:text-red-300">
                                    <span className="material-symbols-outlined">delete</span>
                                  </button>
                                </div>
                              </div>
                              <input id="reportInput" type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" />
                            </label>
                            {/* Report Analysis Button */}
                            <div className="flex justify-center mt-auto">
                              <button type="button" id="analyzeReportBtn" className="px-8 py-3 bg-gradient-to-r from-accent-teal to-accent-blue text-gray-900 text-sm font-bold rounded-xl flex items-center gap-2 hover:opacity-90 transition-all neon-border disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap">
                                <span className="material-symbols-outlined text-lg sm:text-xl">analytics</span>
                                <span className="text-sm sm:text-base">Analyze Report with AI</span>
                              </button>
                            </div>
                          </div>
                        </div>
                        {/* Results card for report */}
                        <div className="lg:col-span-5">
                          <div className="glass-card p-4 sm:p-7 rounded-2xl h-full neon-border">
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined text-accent-teal text-2xl">insights</span>
                              </div>
                              <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">
                                  Report Analysis Results
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-400">AI-powered document
                                  assessment</p>
                              </div>
                            </div>
                            {/* Model status */}
                            <div className="mb-8">
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-300 text-sm">AI Model Status</span>
                                <div className="flex items-center gap-2">
                                  <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                                  </span>
                                  <span className="text-green-500 text-sm font-bold">READY</span>
                                </div>
                              </div>
                              <div className="h-2 bg-deep-navy rounded-full overflow-hidden">
                                <div id="reportModelLoadBar" className="h-full bg-gradient-to-r from-accent-teal to-accent-blue w-0">
                                </div>
                              </div>
                            </div>
                            {/* Disease results for report */}
                            <div className="space-y-6 mb-8" id="reportResultsContainer">
                              {/* Hepatitis B */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Hepatitis
                                    B</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Upload report to analyze</div>
                              </div>
                              {/* Hepatitis C */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Hepatitis
                                    C</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Upload report to analyze</div>
                              </div>
                              {/* Liver Cirrhosis */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Liver
                                    Cirrhosis</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Upload report to analyze</div>
                              </div>
                            </div>
                            {/* Interpretation summary */}
                            <div className="bg-deep-navy/50 p-4 rounded-xl border border-white/10">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-accent-teal text-sm">clinical_notes</span>
                                <span className="text-sm font-bold text-white">AI Interpretation</span>
                              </div>
                              <p id="reportInterpretationText" className="text-xs text-gray-400">
                                Upload a lab report file and click "Analyze Report with AI" to
                                receive
                                prediction results.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Analyze data tab content */}
                    <div
                      id="tab-analyze"
                      className={`prediction-tab-panel ${activePredictionTab === "analyze" ? "" : "hidden"}`}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
                        {/* Lab values card (larger column) */}
                        <div className="lg:col-span-7">
                          <div className="glass-card p-4 sm:p-7 rounded-2xl neon-border h-full flex flex-col">
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined text-accent-teal text-2xl">lab_profile</span>
                              </div>
                              <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">Enter Lab
                                  Values
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-400">Simulated medical
                                  laboratory
                                  interface</p>
                              </div>
                            </div>
                            {/* Form */}
                            <form id="predictionForm" className="flex-1 flex flex-col pt-0">
                              <div className="space-y-4 pr-2 mb-2">
                                {/* Lab Values Section */}
                                <div className="bg-white/[0.02] rounded-xl border border-white/5 p-4 space-y-4 flex flex-col justify-center">
                                  {/* Row 1 (ALT & AST side-by-side) */}
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* ALT */}
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors flex items-center justify-between gap-3">
                                      <div className="flex-1">
                                        <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300">
                                          <span className="material-symbols-outlined text-accent-teal text-xs">biotech</span>
                                          ALT
                                        </label>
                                        <div className="text-[9px] text-gray-400 mt-0.5">Alanine
                                          Transaminase</div>
                                      </div>
                                      <div className="w-1/2">
                                        <input id="altSlider" type="number" min={5} max={200} defaultValue={45} className="w-full bg-deep-navy/80 border border-accent-teal/30 rounded-lg px-2 py-1.5 text-white outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors text-xs text-right" placeholder="ALT" />
                                      </div>
                                    </div>
                                    {/* AST */}
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors flex items-center justify-between gap-3">
                                      <div className="flex-1">
                                        <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300">
                                          <span className="material-symbols-outlined text-accent-teal text-xs">biotech</span>
                                          AST
                                        </label>
                                        <div className="text-[9px] text-gray-400 mt-0.5">
                                          Aspartate
                                          Transaminase</div>
                                      </div>
                                      <div className="w-1/2">
                                        <input id="astSlider" type="number" min={5} max={200} defaultValue={38} className="w-full bg-deep-navy/80 border border-accent-teal/30 rounded-lg px-2 py-1.5 text-white outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors text-xs text-right" placeholder="AST" />
                                      </div>
                                    </div>
                                  </div>
                                  {/* Row 3: Bilirubin */}
                                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                    <div className="flex items-center justify-between gap-4">
                                      <div className="flex-1">
                                        <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300">
                                          <span className="material-symbols-outlined text-accent-blue text-xs">water</span>
                                          Bilirubin (mg/dL)
                                        </label>
                                        <div className="text-[9px] text-gray-400 mt-1">Yellow
                                          pigment
                                          level in blood</div>
                                      </div>
                                      <div className="w-1/3">
                                        <input id="bilirubinSlider" type="number" min="0.1" max={10.0} step="0.1" defaultValue="0.8" className="w-full bg-deep-navy/80 border border-accent-blue/30 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors text-xs text-right" placeholder="Bilirubin" />
                                      </div>
                                    </div>
                                  </div>
                                  {/* Row 4: Albumin */}
                                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                    <div className="flex items-center justify-between gap-4">
                                      <div className="flex-1">
                                        <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300">
                                          <span className="material-symbols-outlined text-accent-blue text-xs">nutrition</span>
                                          Albumin (g/dL)
                                        </label>
                                        <div className="text-[9px] text-gray-400 mt-1">Primary
                                          blood protein
                                        </div>
                                      </div>
                                      <div className="w-1/3">
                                        <input id="albuminSlider" type="number" min={1.0} max={6.0} step="0.1" defaultValue="4.2" className="w-full bg-deep-navy/80 border border-accent-blue/30 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors text-xs text-right" placeholder="Albumin" />
                                      </div>
                                    </div>
                                  </div>
                                  {/* Row 5: Platelets */}
                                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                    <div className="flex items-center justify-between gap-4">
                                      <div className="flex-1">
                                        <label className="flex items-center gap-2 text-[13px] font-medium text-gray-300">
                                          <span className="material-symbols-outlined text-accent-teal text-xs">bloodtype</span>
                                          Platelets (10³/μL)
                                        </label>
                                        <div className="text-[9px] text-gray-400 mt-1">Blood
                                          cell count for
                                          clotting</div>
                                      </div>
                                      <div className="w-1/3">
                                        <input id="plateletsSlider" type="number" min={50} max={500} defaultValue={250} className="w-full bg-deep-navy/80 border border-accent-teal/30 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal transition-colors text-xs text-right" placeholder="Platelets" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* Actions */}
                              <div className="flex flex-wrap gap-3 mt-8">
                                <button type="button" id="analyzeBtn" className="px-6 py-3 bg-gradient-to-r from-accent-teal to-accent-blue text-gray-900 text-sm font-bold rounded-xl flex items-center gap-2 hover:opacity-90 transition-all neon-border flex-1 justify-center sm:flex-none">
                                  <span className="material-symbols-outlined text-base">analytics</span>
                                  Analyze with AI
                                </button>
                                <button type="button" id="sampleBtn" className="px-4 py-3 bg-white/5 text-white text-sm font-medium rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all border border-white/10">
                                  <span className="material-symbols-outlined text-sm">science</span>
                                  Load sample
                                </button>
                                <button type="reset" className="px-4 py-3 bg-white/5 text-white text-sm font-medium rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all border border-white/10">
                                  <span className="material-symbols-outlined text-sm">restart_alt</span>
                                  Reset
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                        {/* Results card for analyze data */}
                        <div className="lg:col-span-5">
                          <div className="glass-card p-4 sm:p-7 rounded-2xl h-full neon-border">
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined text-accent-teal text-2xl">insights</span>
                              </div>
                              <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">AI Prediction
                                  Results</h3>
                                <p className="text-xs sm:text-sm text-gray-400">Risk assessment analysis
                                </p>
                              </div>
                            </div>
                            {/* Model status */}
                            <div className="mb-8">
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-300 text-sm">AI Model Status</span>
                                <div className="flex items-center gap-2">
                                  <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                                  </span>
                                  <span className="text-green-500 text-sm font-bold">READY</span>
                                </div>
                              </div>
                              <div className="h-2 bg-deep-navy rounded-full overflow-hidden">
                                <div id="modelLoadBar" className="h-full bg-gradient-to-r from-accent-teal to-accent-blue w-full">
                                </div>
                              </div>
                            </div>
                            {/* Disease results */}
                            <div className="space-y-6 mb-8" id="resultsContainer">
                              {/* Hepatitis B */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Hepatitis
                                    B</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Awaiting analysis...</div>
                              </div>
                              {/* Hepatitis C */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Hepatitis
                                    C</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Awaiting analysis...</div>
                              </div>
                              {/* Liver Cirrhosis */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Liver
                                    Cirrhosis</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Awaiting analysis...</div>
                              </div>
                            </div>
                            {/* Interpretation summary */}
                            <div className="bg-deep-navy/50 p-4 rounded-xl border border-white/10">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-accent-teal text-sm">clinical_notes</span>
                                <span className="text-sm font-bold text-white">AI Interpretation</span>
                              </div>
                              <p id="interpretationText" className="text-xs text-gray-400">
                                Enter lab values and click "Analyze with AI" to receive prediction
                                results.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Upload image tab content */}
                    <div
                      id="tab-image"
                      className={`prediction-tab-panel ${activePredictionTab === "image" ? "" : "hidden"}`}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
                        {/* Upload section */}
                        <div className="lg:col-span-7">
                          <div className="glass-card p-4 sm:p-7 rounded-2xl neon-border h-full bg-gradient-to-br from-accent-teal/10 via-deep-navy to-deep-navy flex flex-col">
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-12 h-12 bg-accent-teal/25 rounded-xl flex items-center justify-center ring-1 ring-accent-teal/50">
                                <span className="material-symbols-outlined text-accent-teal text-2xl">image</span>
                              </div>
                              <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">Upload Scan
                                  Image
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-300">
                                  Upload scan or ultrasound securely.
                                </p>
                              </div>
                            </div>
                            <label htmlFor="imageInput" className="group flex-1 flex flex-col items-center justify-center gap-4 border border-dashed border-accent-teal/50 rounded-2xl p-4 bg-deep-navy/70 hover:bg-deep-navy/80 transition cursor-pointer mb-6 min-h-[300px]">
                              <div id="imagePlaceholder" className="text-center space-y-1.5">
                                <span className="w-14 h-14 rounded-full bg-accent-teal/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-teal/30 transition shadow-[0_0_30px_rgba(45,212,191,0.35)]">
                                  <span className="material-symbols-outlined text-accent-teal text-3xl">add_photo_alternate</span>
                                </span>
                                <p className="text-sm sm:text-base text-white font-medium">
                                  Drop an image here or <span className="text-accent-teal">browse
                                    device</span>
                                </p>
                                <p className="text-[11px] text-gray-400">
                                  Maximum size 5 MB • JPG, PNG, WEBP formats
                                </p>
                              </div>
                              <div id="imagePreviewContainer" className="hidden w-full h-full flex flex-col justify-center">
                                <div className="relative max-h-[300px]">
                                  <img id="imagePreview" className="w-full max-h-[260px] object-contain rounded-xl shadow-lg border border-accent-teal/30" alt="Preview" />
                                  <button type="button" id="removeImageBtn" className="absolute top-2 right-2 w-8 h-8 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center text-white">
                                    <span className="material-symbols-outlined text-sm">close</span>
                                  </button>
                                </div>
                                <div className="mt-3 flex items-center justify-between px-2">
                                  <span id="imageFileName" className="text-sm text-accent-teal/80 truncate max-w-[70%]" />
                                  <span id="imageFileSize" className="text-xs text-gray-400" />
                                </div>
                              </div>
                              <input id="imageInput" type="file" accept="image/*" className="hidden" />
                            </label>
                            {/* Image Analysis Button */}
                            <div className="flex justify-center mt-auto">
                              <button type="button" id="analyzeImageBtn" className="px-8 py-3 bg-gradient-to-r from-accent-teal to-accent-blue text-gray-900 text-sm font-bold rounded-xl flex items-center gap-2 hover:opacity-90 transition-all neon-border disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap">
                                <span className="material-symbols-outlined text-lg sm:text-xl">image_search</span>
                                <span className="text-sm sm:text-base">Analyze Image with AI</span>
                              </button>
                            </div>
                          </div>
                        </div>
                        {/* Results card for image */}
                        <div className="lg:col-span-5">
                          <div className="glass-card p-4 sm:p-7 rounded-2xl h-full neon-border">
                            <div className="flex items-center gap-3 mb-8">
                              <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined text-accent-teal text-2xl">insights</span>
                              </div>
                              <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white">
                                  Image Analysis Results
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-400">AI-powered visual
                                  assessment
                                </p>
                              </div>
                            </div>
                            {/* Model status */}
                            <div className="mb-8">
                              <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-300 text-sm">AI Model Status</span>
                                <div className="flex items-center gap-2">
                                  <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                                  </span>
                                  <span className="text-green-500 text-sm font-bold">READY</span>
                                </div>
                              </div>
                              <div className="h-2 bg-deep-navy rounded-full overflow-hidden">
                                <div id="imageModelLoadBar" className="h-full bg-gradient-to-r from-accent-teal to-accent-blue w-0">
                                </div>
                              </div>
                            </div>
                            {/* Disease results for image */}
                            <div className="space-y-6 mb-8" id="imageResultsContainer">
                              {/* Hepatitis B */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Hepatitis
                                    B</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Upload image to analyze</div>
                              </div>
                              {/* Hepatitis C */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Hepatitis
                                    C</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Upload image to analyze</div>
                              </div>
                              {/* Liver Cirrhosis */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-300 font-medium text-sm">Liver
                                    Cirrhosis</span>
                                  <span className="text-lg font-bold text-gray-300">--%</span>
                                </div>
                                <div className="h-3 bg-deep-navy rounded-full overflow-hidden">
                                  <div className="h-full bg-gray-700 rounded-full" style={{width: '0%'}}>
                                  </div>
                                </div>
                                <div className="text-xs text-gray-500">Upload image to analyze</div>
                              </div>
                            </div>
                            {/* Interpretation summary */}
                            <div className="bg-deep-navy/50 p-4 rounded-xl border border-white/10">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-accent-teal text-sm">clinical_notes</span>
                                <span className="text-sm font-bold text-white">AI Interpretation</span>
                              </div>
                              <p id="imageInterpretationText" className="text-xs text-gray-400">
                                Upload an image file and click "Analyze Image with AI" to receive
                                prediction results.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* قسم التفسير */}
                  <div className="glass-card p-4 sm:p-6 lg:p-8 rounded-2xl mb-8 sm:mb-12">
                    <div className="flex items-center gap-3 mb-4 sm:mb-6">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-accent-teal text-xl sm:text-2xl">info</span>
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-white">How to
                        Interpret Results</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                      <div className="space-y-3 p-4 rounded-xl bg-deep-navy/50 border border-transparent hover:border-green-500/40 transition-colors duration-300">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-green-500 text-sm">check</span>
                          </div>
                          <span className="font-bold text-white text-sm sm:text-base">Low Risk (0-30%)</span>
                        </div>
                        <p className="text-sm text-slate-400">Values within normal range. Regular monitoring
                          recommended.</p>
                      </div>
                      <div className="space-y-3 p-4 rounded-xl bg-deep-navy/50 border border-transparent hover:border-yellow-500/40 transition-colors duration-300">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-yellow-500 text-sm">warning</span>
                          </div>
                          <span className="font-bold text-white text-sm sm:text-base">Moderate Risk
                            (31-70%)</span>
                        </div>
                        <p className="text-sm text-slate-400">Further investigation advised. Consult healthcare
                          professional.</p>
                      </div>
                      <div className="space-y-3 p-4 rounded-xl bg-deep-navy/50 border border-transparent hover:border-red-500/40 transition-colors duration-300">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-red-500 text-sm">error</span>
                          </div>
                          <span className="font-bold text-white text-sm sm:text-base">High Risk
                            (71-100%)</span>
                        </div>
                        <p className="text-sm text-slate-400">Immediate medical attention recommended. High
                          probability of liver condition.</p>
                      </div>
                    </div>
                    <div className="mt-8 p-4 bg-deep-navy/30 rounded-xl border border-white/10">
                      <p className="text-sm text-slate-400 text-center">
                        <span className="text-accent-teal font-bold">Disclaimer:</span> This is a demonstration
                        interface for educational purposes.
                        Real medical diagnosis requires comprehensive evaluation by qualified healthcare
                        professionals.
                      </p>
                    </div>
                  </div>
                </div></section>
              {/* About Project Section - Add after AI Engine section */}
              <section className="py-8 sm:py-12 px-4 sm:px-6 relative overflow-hidden" id="about">
                {/* Background Effects */}
                <div className="absolute top-20 left-[-10%] w-80 h-80 bg-accent-teal/5 blur-[100px] rounded-full -z-10">
                </div>
                <div className="absolute bottom-20 right-[-10%] w-96 h-96 bg-accent-blue/5 blur-[120px] rounded-full -z-10">
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-accent-teal/3 to-transparent -z-10">
                </div>
                <div className="max-w-7xl mx-auto">
                  {/* Section Header */}
                  <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-sm font-bold tracking-widest uppercase mb-4">
                      <span className="material-symbols-outlined text-base">rocket_launch</span>
                      About The Project
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 sm:mb-6">
                      Pioneering <span className="text-accent-teal">AI-Driven</span> Hepatology
                    </h2>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
                      LiverCare AI represents a groundbreaking initiative at the intersection of artificial
                      intelligence
                      and clinical hepatology, aiming to revolutionize early detection and management of liver
                      {/* Project Overview */}
                    </p><div className="space-y-12 mb-16 px-4 md:px-0 text-left mt-8">
                      {/* Strategic Foundations Card */}
                      <div className="glass-card p-5 sm:p-8 lg:p-10 rounded-2xl neon-border" data-aos="fade-up">
                        <div className="flex items-center gap-3 mb-10">
                          <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                            <span className="material-symbols-outlined text-accent-teal text-3xl">rocket_launch</span>
                          </div>
                          <h3 className="text-2xl font-display font-bold text-white text-left">Strategic
                            Foundations</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="p-6 rounded-xl bg-deep-navy/50 border border-white/10 hover:border-accent-teal/30 transition-all">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                              <span className="material-symbols-outlined text-accent-teal">visibility</span>
                              Project Vision
                            </h4>
                            <p className="text-sm text-slate-400 leading-relaxed text-left">
                              To create a world where liver disease is detected at its earliest
                              stages,
                              enabling proactive intervention and significantly improving patient
                              outcomes
                              through AI-powered predictive analytics. We aim to revolutionize
                              hepatology
                              by providing tools that can foresee potential health risks before they
                              manifest clinically.
                            </p>
                          </div>
                          <div className="p-6 rounded-xl bg-deep-navy/50 border border-accent-blue/20 hover:border-accent-blue/40 transition-all">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2 text-left">
                              <span className="material-symbols-outlined text-accent-blue">flag</span>
                              Our Mission
                            </h4>
                            <p className="text-sm text-slate-400 leading-relaxed text-left">
                              Develop and deploy accessible, accurate AI tools that empower regular
                              users,
                              patients, and healthcare professionals to make data-driven decisions in
                              liver health assessment. Our mission is to bridge the gap between
                              complex
                              diagnostic data and actionable health insights for everyone.
                            </p>
                          </div>
                          <div className="p-6 rounded-xl bg-deep-navy/50 border border-white/10 hover:border-accent-teal/30 transition-all">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2 text-left">
                              <span className="material-symbols-outlined text-accent-teal">verified_user</span>
                              Core Values
                            </h4>
                            <p className="text-sm text-slate-400 leading-relaxed text-left">
                              We prioritize data privacy, ethical AI development, and medical
                              transparency
                              to ensure our predictions serve as a reliable guide for all users.
                              Integrity
                              in medical data and algorithmic fairness are the cornerstones of every
                              feature we build into the platform.
                            </p>
                          </div>
                          <div className="p-6 rounded-xl bg-deep-navy/50 border border-accent-blue/20 hover:border-accent-blue/40 transition-all">
                            <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2 text-left">
                              <span className="material-symbols-outlined text-accent-blue">accessibility_new</span>
                              Global Accessibility
                            </h4>
                            <p className="text-sm text-slate-400 leading-relaxed text-left">
                              Making high-end medical technology available to everyone, regardless of
                              location or economic background. We believe that early risk indicators
                              should be a universal right, providing informed healthcare pathways to
                              underserved communities worldwide.
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* Timeline Card */}
                      <div className="glass-card p-5 sm:p-8 lg:p-10 rounded-2xl neon-border" data-aos="fade-up">
                        <div className="flex items-center gap-3 mb-10 text-left">
                          <div className="w-12 h-12 bg-accent-blue/20 rounded-xl flex items-center justify-center">
                            <span className="material-symbols-outlined text-accent-blue text-3xl">timeline</span>
                          </div>
                          <h3 className="text-2xl font-display font-bold text-white text-left">Execution
                            Roadmap
                          </h3>
                        </div>
                        <div className="relative space-y-8 before:absolute before:top-5 before:bottom-0 before:ml-5 before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-accent-teal/50 before:via-accent-blue/50 before:to-transparent">
                          {/* Phase 1 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-teal rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(45,212,191,0.5)] transition-all z-10">
                              <span className="text-accent-teal font-bold text-sm">01</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-teal/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">Concept</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-lg border border-accent-teal/20">October
                                  2025</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">
                                Project
                                Planning &amp; Foundation</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">Selection of
                                core project members, initial brainstorming meetings, and task
                                distribution. Clarified project vision, and selected the research
                                topic.
                              </p>
                            </div>
                          </div>
                          {/* Phase 2 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-blue rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(59,130,246,0.5)] transition-all z-10">
                              <span className="text-accent-blue font-bold text-sm">02</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-blue/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded-full font-bold">Research</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-lg border border-accent-blue/20">November
                                  2025</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">
                                Research &amp;
                                Collaborative Data Collection</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">
                                Collaborative
                                effort to conduct in-depth medical research. Compiled large datasets
                                of
                                liver function tests from verified sources for robust training pool.
                              </p>
                            </div>
                          </div>
                          {/* Phase 3 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-teal rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(45,212,191,0.5)] transition-all z-10">
                              <span className="text-accent-teal font-bold text-sm">03</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-teal/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">Design</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-lg border border-accent-teal/20">December
                                  2025</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">UI/UX
                                Identity &amp; Design</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">Crafting
                                visual
                                identity and user experience. Creating prototypes and ensuring
                                intuitive
                                navigation for all users.</p>
                            </div>
                          </div>
                          {/* Phase 4 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-blue rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(59,130,246,0.5)] transition-all z-10">
                              <span className="text-accent-blue font-bold text-sm">04</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-blue/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded-full font-bold">Frontend</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-lg border border-accent-blue/20">January
                                  2026</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">
                                Frontend
                                System Implementation</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">Implementing
                                the
                                responsive user interface, real-time dashboard elements, and
                                interactive
                                forms with heavy focus on performance.</p>
                            </div>
                          </div>
                          {/* Phase 5 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-teal rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(45,212,191,0.5)] transition-all z-10">
                              <span className="text-accent-teal font-bold text-sm">05</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-teal/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">Backend</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-lg border border-accent-teal/20">February
                                  2026</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">
                                Backend
                                Architecture &amp; Secure Database</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">Developing
                                server-side logic and core API systems. Integrating secure MySQL
                                database and establishing the communication bridge.</p>
                            </div>
                          </div>
                          {/* Phase 6 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-blue rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(59,130,246,0.5)] transition-all z-10">
                              <span className="text-accent-blue font-bold text-sm">06</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-blue/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded-full font-bold">AI
                                  Integration</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-lg border border-accent-blue/20">March
                                  2026</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">AI
                                Engine
                                Integration &amp; Model Training</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">Integrating
                                the
                                predictive AI model. Fine-tuning hyperparameters and linking the
                                engine
                                to provide instant assessments.</p>
                            </div>
                          </div>
                          {/* Phase 7 */}
                          <div className="relative pl-12 group" data-aos="fade-up">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-deep-navy border-2 border-accent-teal rounded-xl flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(45,212,191,0.5)] transition-all z-10">
                              <span className="text-accent-teal font-bold text-sm">07</span>
                            </div>
                            <div className="bg-deep-navy/30 p-6 rounded-xl border border-white/5 group-hover:border-accent-teal/50 group-hover:bg-deep-navy/50 transition-colors duration-300 shadow-lg">
                              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <span className="text-[10px] uppercase tracking-wider px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">QA
                                  &amp; Optimization</span>
                                <span className="text-xs font-mono px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-lg border border-accent-teal/20">April
                                  2026 - Present</span>
                              </div>
                              <h5 className="text-lg font-bold text-white mb-2 text-glow text-left">Final
                                Review &amp; Platform Optimization</h5>
                              <p className="text-sm text-slate-400 leading-relaxed text-left">Continuous
                                testing and feedback collection. Rigorous QA, bug fixing, and
                                optimization for the highest medical standards.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="max-w-7xl mx-auto mb-12">
                  <div className="text-center mb-16" data-aos="fade-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-xs font-bold tracking-widest mb-4">
                      <span className="material-symbols-outlined text-sm">group</span>
                      Our experts
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4">Meet
                      <span className="text-accent-teal">Our team!</span></h3>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                      The multidisciplinary team behind LiverCare AI, combining expertise in medical research,
                      software engineering, and artificial intelligence.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-4 md:px-0">
                    {/* Team Member 1 - Ramadan Adham */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center group hover:border-accent-teal/50 transition-colors duration-300 shadow-xl" data-aos="fade-up">
                      <div className="relative w-18 h-18 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
                        <div className="absolute inset-0 bg-accent-teal/20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full rounded-full bg-deep-navy border-2 border-accent-teal/50 flex items-center justify-center group-hover:border-accent-teal transition-colors">
                          <span className="material-symbols-outlined text-accent-teal text-4xl group-hover:scale-110 transition-transform">design_services</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent-teal transition-colors">
                        Ramadan Adham</h4>
                      <p className="text-sm font-medium text-accent-teal/80 mb-4 tracking-tighter">UI/UX Designer
                      </p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Crafting intuitive medical
                        interfaces
                        focused on accessibility and human-centric user experience.</p>
                      <div className="flex justify-center gap-2 flex-wrap">
                        <span className="text-[10px] px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">Figma</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">Prototyping</span>
                      </div>
                    </div>
                    {/* Team Member 2 - Eman Elsaied */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center group hover:border-accent-teal/50 transition-colors duration-300 shadow-xl" data-aos="fade-up">
                      <div className="relative w-18 h-18 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
                        <div className="absolute inset-0 bg-accent-blue/20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full rounded-full bg-deep-navy border-2 border-accent-blue/50 flex items-center justify-center group-hover:border-accent-blue transition-colors">
                          <span className="material-symbols-outlined text-accent-blue text-4xl group-hover:scale-110 transition-transform">code</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent-blue transition-colors">
                        Eman Elsaied</h4>
                      <p className="text-sm font-medium text-accent-blue/80 mb-4 tracking-tighter">Frontend
                        Developer
                      </p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Migrated and restructured the entire project frontend into a modern React-based architecture.
                       
                       </p>
                      <div className="flex justify-center gap-2 flex-wrap">
                        <span className="text-[10px] px-3 py-1 bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded-full font-bold">React</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">Vite</span>
                      </div>
                    </div>
                    {/* Team Member 3 -  */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center group hover:border-accent-teal/50 transition-colors duration-300 shadow-xl" data-aos="fade-up">
                      <div className="relative w-18 h-18 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
                        <div className="absolute inset-0 bg-accent-teal/20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full rounded-full bg-deep-navy border-2 border-accent-teal/50 flex items-center justify-center group-hover:border-accent-teal transition-colors">
                          <span className="material-symbols-outlined text-accent-teal text-4xl group-hover:scale-110 transition-transform">terminal</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent-teal transition-colors">
                      Mustafa Hemeada</h4>
                      <p className="text-sm font-medium text-accent-teal/80 mb-4 tracking-tighter">Frontend
                        Developer
                      </p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Converted the UI design into a fully functional frontend using HTML, CSS, JavaScript, and Tailwind CSS.
                       </p>
                      <div className="flex justify-center gap-2 flex-wrap">
                        <span className="text-[10px] px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">HTML/CSS</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">javascript</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">Tailwind</span>
                      </div>
                    </div>
                    {/* Team Member 4 - Hossam Amer */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center group hover:border-accent-teal/50 transition-colors duration-300 shadow-xl" data-aos="fade-up">
                      <div className="relative w-18 h-18 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
                        <div className="absolute inset-0 bg-accent-blue/20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full rounded-full bg-deep-navy border-2 border-accent-blue/50 flex items-center justify-center group-hover:border-accent-blue transition-colors">
                          <span className="material-symbols-outlined text-accent-blue text-4xl group-hover:scale-110 transition-transform">database</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent-blue transition-colors">
                      Hossam Amer </h4>
                      <p className="text-sm font-medium text-accent-blue/80 mb-4 tracking-tighter">Backend &amp; DB
                        Specialist</p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Designed the ERD and built the complete database architecture using MySQL for secure data management.
                        </p>
                      <div className="flex justify-center gap-2 flex-wrap">
                        <span className="text-[10px] px-3 py-1 bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded-full font-bold">MySQL</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">ERD</span>
                      </div>
                    </div>
                    {/* Team Member 5 - Hussein Moamen */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center group hover:border-accent-teal/50 transition-colors duration-300 shadow-xl" data-aos="fade-up">
                      <div className="relative w-18 h-18 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
                        <div className="absolute inset-0 bg-accent-teal/20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full rounded-full bg-deep-navy border-2 border-accent-teal/50 flex items-center justify-center group-hover:border-accent-teal transition-colors">
                          <span className="material-symbols-outlined text-accent-teal text-4xl group-hover:scale-110 transition-transform">settings_ethernet</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent-teal transition-colors">
                        Hussein Moamen</h4>
                      <p className="text-sm font-medium text-accent-teal/80 mb-4 tracking-tighter">Backend
                        Developer
                      </p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Developing robust server-side
                        logic
                        and core API systems using the Laravel framework.</p>
                      <div className="flex justify-center gap-2 flex-wrap">
                        <span className="text-[10px] px-3 py-1 bg-accent-teal/10 text-accent-teal border border-accent-teal/20 rounded-full font-bold">PHP</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">Larvel</span>
                      </div>
                    </div>
                    {/* Team Member 6 - Ahmed Abouzaid */}
                    <div className="glass-card p-5 sm:p-8 rounded-2xl text-center group hover:border-accent-teal/50 transition-colors duration-300 shadow-xl" data-aos="fade-up">
                      <div className="relative w-18 h-18 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
                        <div className="absolute inset-0 bg-accent-blue/20 rounded-full animate-pulse" />
                        <div className="relative w-full h-full rounded-full bg-deep-navy border-2 border-accent-blue/50 flex items-center justify-center group-hover:border-accent-blue transition-colors">
                          <span className="material-symbols-outlined text-accent-blue text-4xl group-hover:scale-110 transition-transform">psychology</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent-blue transition-colors">
                        Ahmed Abouzaid</h4>
                      <p className="text-sm font-medium text-accent-blue/80 mb-4 tracking-tighter">AI Researcher &amp;
                        Engineer</p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Lead architect behind the liver
                        disease predictive AI model and hyperparameters fine-tuning.</p>
                      <div className="flex justify-center gap-2 flex-wrap">
                        <span className="text-[10px] px-3 py-1 bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded-full font-bold">AI/ML</span>
                        <span className="text-[10px] px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full">Python</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section></main></main></div>
      </div>
      {/* Contact Section */}
      <section className="bg-grid-pattern pt-8 sm:pt-12 pb-0 px-4 sm:px-6 relative overflow-hidden" id="contact">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent-teal/10 blur-[100px] rounded-full -z-10" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent-blue/10 blur-[100px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-sm font-bold tracking-widest uppercase mb-4">
              <span className="material-symbols-outlined text-base">mail</span>
              Get In Touch
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 sm:mb-6">
              Contact <span className="text-accent-teal">Us</span></h2>
            <p className="text-[15px] text-slate-400 max-w-4xl mx-auto">Have questions? We're here to help you navigate
              through your liver health journey.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-8">
            {/* Contact Form (Left) */}
            <div className="glass-card p-5 sm:p-6 lg:p-8 rounded-3xl neon-border relative group flex flex-col h-full">
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-accent-teal/10 blur-2xl rounded-full group-hover:bg-accent-teal/20 transition-all">
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-3">
                <span className="material-symbols-outlined text-accent-teal">send_money</span>
                Send Us a Message
              </h3>
              <form id="contactForm" className="space-y-5 flex-1 flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-400 tracking-wider ml-1">Full
                      Name</label>
                    <input type="text" id="name" placeholder="Ali Mohammed" className="w-full bg-deep-navy/70 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-accent-teal focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm placeholder:text-gray-600 shadow-inner" required />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-400 tracking-wider ml-1">Email
                      Address</label>
                    <input type="email" id="email" placeholder="ali@example.com" className="w-full bg-deep-navy/70 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-accent-teal focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm placeholder:text-gray-600 shadow-inner" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-400 tracking-wider ml-1">Subject</label>
                  <div className="relative custom-dropdown" id="subjectDropdown">
                    <button
                      type="button"
                      onClick={() => setOpenDropdown((prev) => (prev === "subject" ? null : "subject"))}
                      className="dropdown-trigger w-full bg-deep-navy/70 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm flex items-center justify-between hover:border-accent-teal transition-all group/dr"
                    >
                      <span className={`selected-value ${contactSubject ? "" : "text-gray-500"}`}>
                        {contactSubject
                          ? ({
                              support: "Technical Support",
                              research: "Research Collaboration",
                              system: "System Integration",
                              partnership: "Partnership Inquiry",
                              other: "General Question",
                            }[contactSubject] || "Select Subject")
                          : "Select Subject"}
                      </span>
                      <span className="material-symbols-outlined transition-transform duration-300 group-hover/dr:text-accent-teal">expand_more</span>
                    </button>
                    <div
                      className={`dropdown-options absolute top-full left-0 w-full mt-2 bg-deep-navy border border-white/10 rounded-2xl overflow-hidden z-50 shadow-2xl max-h-[120px] overflow-y-auto custom-scrollbar ${
                        openDropdown === "subject" ? "" : "hidden"
                      }`}
                    >
                      <button
                        type="button"
                        className="option w-full text-left px-5 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors border-b border-white/5 text-sm"
                        onClick={() => {
                          setContactSubject("support");
                          setOpenDropdown(null);
                        }}
                      >
                        Technical Support
                      </button>
                      <button
                        type="button"
                        className="option w-full text-left px-5 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors border-b border-white/5 text-sm"
                        onClick={() => {
                          setContactSubject("research");
                          setOpenDropdown(null);
                        }}
                      >
                        Research Collaboration
                      </button>
                      <button
                        type="button"
                        className="option w-full text-left px-5 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors border-b border-white/5 text-sm"
                        onClick={() => {
                          setContactSubject("system");
                          setOpenDropdown(null);
                        }}
                      >
                        System Integration
                      </button>
                      <button
                        type="button"
                        className="option w-full text-left px-5 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors border-b border-white/5 text-sm"
                        onClick={() => {
                          setContactSubject("partnership");
                          setOpenDropdown(null);
                        }}
                      >
                        Partnership Inquiry
                      </button>
                      <button
                        type="button"
                        className="option w-full text-left px-5 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors text-sm"
                        onClick={() => {
                          setContactSubject("other");
                          setOpenDropdown(null);
                        }}
                      >
                        General Question
                      </button>
                    </div>
                    <input type="hidden" id="subject" value={contactSubject} readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-400 tracking-wider ml-1">Message</label>
                  <textarea id="message" rows={4} placeholder="Tell us how we can help..." className="w-full bg-deep-navy/70 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-accent-teal focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm placeholder:text-gray-600 shadow-inner resize-none" required defaultValue={""} />
                </div>
                <button type="submit" className="w-full py-4 mt-auto bg-accent-teal text-deep-navy font-bold rounded-2xl hover:bg-opacity-90 transition-all neon-border flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-accent-teal/20">
                  <span className="material-symbols-outlined">send</span> Send Message
                </button>
              </form>
            </div>
            {/* Contact Info (Right) - Synchronized with Left */}
            <div className="glass-card p-5 sm:p-6 lg:p-8 rounded-3xl neon-border border-accent-blue/30 relative flex flex-col h-full overflow-hidden">
              {/* Background accent */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent-blue/10 blur-2xl rounded-full group-hover:bg-accent-blue/20 transition-all">
              </div>
              {/* Title Section */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent-blue text-2xl">description</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white leading-none mb-1">Contact Information</h3>
                  <p className="text-xs text-gray-400">Multiple ways to reach us</p>
                </div>
              </div>
              <div className="space-y-5 flex-1 flex flex-col justify-center">
                {/* Email Item */}
                <a href="mailto:contact@livercare-ai.com" className="bg-white/5 border border-white/5 p-5 rounded-2xl flex items-start gap-4 hover:border-accent-teal/50 hover:bg-white/[0.07] transition-all group/item">
                  <div className="w-12 h-12 bg-accent-teal/10 rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-accent-teal text-2xl">mail</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-lg">Email</h4>
                    <p className="text-xs text-gray-400">For general inquiries and support</p>
                    <p className="text-accent-teal font-medium text-sm pt-1">contact@livercare-ai.com</p>
                  </div>
                </a>
                {/* Phone Item */}
                <a href="tel:+11234567890" className="bg-white/5 border border-white/5 p-5 rounded-2xl flex items-start gap-4 hover:border-accent-blue/50 hover:bg-white/[0.07] transition-all group/item">
                  <div className="w-12 h-12 bg-accent-blue/10 rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-accent-blue text-2xl">call</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-lg">Phone</h4>
                    <p className="text-[11px] text-gray-400 leading-tight mb-1">Available Monday-Friday, 9 AM -
                      5 PM EST</p>
                    <p className="text-accent-blue font-medium text-sm">+1 (123) 456-7890</p>
                  </div>
                </a>
              </div>
              {/* Bottom Response Time Section */}
              <div className="mt-6 p-5 bg-white/[0.02] border border-accent-teal/20 rounded-2xl relative overflow-hidden hover:border-accent-teal transition-colors group/item">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-accent-teal text-4xl">schedule</span>
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-accent-teal/10 rounded-lg flex items-center justify-center border border-accent-teal/20">
                    <span className="material-symbols-outlined text-accent-teal text-xl">timer</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Response Time</h4>
                    <p className="text-[11px] text-gray-400">We value your time</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-300">General Inquiries</span>
                    <span className="text-green-500 font-bold">Within 24 hours</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-300">Technical Support</span>
                    <span className="text-amber-500 font-bold">Within 48 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* FAQ Center Section */}
          <div className="text-center relative pt-12 pb-0">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent h-px top-0">
            </div>
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-xs font-black tracking-[0.2em] uppercase mb-6 mx-auto">
              <span className="material-symbols-outlined text-base">forum</span>
              Common Questions
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white mb-4 tracking-tight">
              Frequently Asked
              <span className="text-accent-teal">Questions</span>
            </h3>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mb-12">Find quick answers to the most
              common questions about our platform and AI engine.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-start relative z-10 text-left">
              {/* FAQ 1 */}
              <div className="accordion-item glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent-teal/30">
                <button onClick={() => setOpenFaq(openFaq === 1 ? null : 1)} className="w-full p-6 text-left flex items-center justify-between gap-4 group/btn">
                  <span className="text-sm md:text-base font-bold text-white group-hover/btn:text-accent-teal transition-colors tracking-tight">How
                    does AI help in early liver disease detection?</span>
                  <span className={`accordion-icon material-symbols-outlined text-accent-teal transition-transform duration-300 ${openFaq === 1 ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div className={`accordion-content transition-all duration-300 ease-in-out overflow-hidden ${openFaq === 1 ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 pb-6 text-slate-400 text-xs md:text-sm leading-relaxed text-left border-t border-white/5 pt-4">
                    The system analyzes laboratory test results with extreme precision and compares them
                    with thousands of previous cases, helping to monitor biomarkers that may indicate liver
                    dysfunction before clear clinical symptoms appear.
                  </div>
                </div>
              </div>
              {/* FAQ 2 */}
              <div className="accordion-item glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent-teal/30">
                <button onClick={() => setOpenFaq(openFaq === 2 ? null : 2)} className="w-full p-6 text-left flex items-center justify-between gap-4 group/btn">
                  <span className="text-sm md:text-base font-bold text-white group-hover/btn:text-accent-teal transition-colors tracking-tight">What
                    medical tests are required for an accurate prediction?</span>
                  <span className={`accordion-icon material-symbols-outlined text-accent-teal transition-transform duration-300 ${openFaq === 2 ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div className={`accordion-content transition-all duration-300 ease-in-out overflow-hidden ${openFaq === 2 ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 pb-6 text-slate-400 text-xs md:text-sm leading-relaxed text-left border-t border-white/5 pt-4">
                    The system requires entering basic liver function results such as (ALT, AST, Bilirubin,
                    Albumin) in addition to platelet count and age, to ensure a comprehensive and accurate
                    risk analysis.
                  </div>
                </div>
              </div>
              {/* FAQ 3 */}
              <div className="accordion-item glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent-teal/30">
                <button onClick={() => setOpenFaq(openFaq === 3 ? null : 3)} className="w-full p-6 text-left flex items-center justify-between gap-4 group/btn">
                  <span className="text-sm md:text-base font-bold text-white group-hover/btn:text-accent-teal transition-colors tracking-tight">Can
                    I rely on the website results as a final diagnosis?</span>
                  <span className={`accordion-icon material-symbols-outlined text-accent-teal transition-transform duration-300 ${openFaq === 3 ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div className={`accordion-content transition-all duration-300 ease-in-out overflow-hidden ${openFaq === 3 ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 pb-6 text-slate-400 text-xs md:text-sm leading-relaxed text-left border-t border-white/5 pt-4">
                    No, the system's results are a probabilistic assessment based on the entered data and
                    provide risk indicators. Results should always be presented to a specialist physician
                    for final diagnosis and treatment decisions.
                  </div>
                </div>
              </div>
              {/* FAQ 4 */}
              <div className="accordion-item glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent-teal/30">
                <button onClick={() => setOpenFaq(openFaq === 4 ? null : 4)} className="w-full p-6 text-left flex items-center justify-between gap-4 group/btn">
                  <span className="text-sm md:text-base font-bold text-white group-hover/btn:text-accent-teal transition-colors tracking-tight">How
                    is the privacy of my health data protected?</span>
                  <span className={`accordion-icon material-symbols-outlined text-accent-teal transition-transform duration-300 ${openFaq === 4 ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div className={`accordion-content transition-all duration-300 ease-in-out overflow-hidden ${openFaq === 4 ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 pb-6 text-slate-400 text-xs md:text-sm leading-relaxed text-left border-t border-white/5 pt-4">
                    We apply the highest standards of encryption and security to protect your data. Data is
                    processed anonymously and no personal information is shared with third parties, in line
                    with international medical data protection standards.
                  </div>
                </div>
              </div>
              {/* FAQ 5 */}
              <div className="accordion-item glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent-teal/30">
                <button onClick={() => setOpenFaq(openFaq === 5 ? null : 5)} className="w-full p-6 text-left flex items-center justify-between gap-4 group/btn">
                  <span className="text-sm md:text-base font-bold text-white group-hover/btn:text-accent-teal transition-colors tracking-tight">In
                    which cases should I see a doctor immediately?</span>
                  <span className={`accordion-icon material-symbols-outlined text-accent-teal transition-transform duration-300 ${openFaq === 5 ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div className={`accordion-content transition-all duration-300 ease-in-out overflow-hidden ${openFaq === 5 ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 pb-6 text-slate-400 text-xs md:text-sm leading-relaxed text-left border-t border-white/5 pt-4">
                    If the system shows high risk for any liver disease, or if you feel symptoms such as
                    jaundice (yellowing of eyes and skin) or severe abdominal pain, we advise seeing a
                    specialist immediately for a clinical examination.
                  </div>
                </div>
              </div>
              {/* FAQ 6 */}
              <div className="accordion-item glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent-teal/30">
                <button onClick={() => setOpenFaq(openFaq === 6 ? null : 6)} className="w-full p-6 text-left flex items-center justify-between gap-4 group/btn">
                  <span className="text-sm md:text-base font-bold text-white group-hover/btn:text-accent-teal transition-colors tracking-tight">Does
                    the system support prediction for specific hepatitis viruses?</span>
                  <span className={`accordion-icon material-symbols-outlined text-accent-teal transition-transform duration-300 ${openFaq === 6 ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div className={`accordion-content transition-all duration-300 ease-in-out overflow-hidden ${openFaq === 6 ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 pb-6 text-slate-400 text-xs md:text-sm leading-relaxed text-left border-t border-white/5 pt-4">
                    Yes, our model is trained to detect indicators associated with Hepatitis B and C, as
                    well as Liver Cirrhosis, based on patterns found in patients' laboratory analyzes.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* JavaScript for Form Handling */}
      {/* Footer  */}
      <footer className="bg-deep-navy border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden mt-[135px]">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-teal/5 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-blue/5 blur-[100px] rounded-full -z-10">
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            {/* Branding Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center gap-5">
                <img src="/images/Logo.png" alt="LiverCare AI Logo" className="h-16 w-auto object-contain" />
                <div className="h-10 w-px bg-white/10 hidden md:block" />
                <div>
                  <h2 className="text-2xl font-display font-bold text-white tracking-tight">LiverCare <span className="text-accent-teal">AI</span></h2>
                  <p className="text-accent-teal/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
                    Next-Gen Medical AI</p>
                </div>
              </div>
              <p className="text-slate-400 text-base leading-relaxed font-medium">
                We lead the future in the intersection of artificial intelligence and hepatology, creating a
                world where liver disease is detected and managed with absolute precision and efficiency.
              </p>
            </div>
            {/* Navigation Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
              {/* Column: Ecosystem */}
              <div className="space-y-6">
                <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">
                  Ecosystem</h4>
                <ul className="space-y-4">
                  <li><a href="/#home" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      Home Page
                    </a></li>
                  <li><a href="/#engine" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      How It Works
                    </a></li>
                  <li><a href="/#prediction" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      Prediction System
                    </a></li>
                </ul>
              </div>
              {/* Column: Research */}
              <div className="space-y-6">
                <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">
                  Research</h4>
                <ul className="space-y-4">
                  <li><a href="/#about" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      About Project
                    </a></li>
                  <li><a href="/ai-models" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      AI Models
                    </a></li>
                  <li><a href="/methodology" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      Medical Methodology
                    </a></li>
                </ul>
              </div>
              {/* Column: Support */}
              <div className="space-y-6">
                <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">
                  Support</h4>
                <ul className="space-y-4">
                  <li><a href="/#contact" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      Contact Us
                    </a></li>
                  <li><a href="/privacy" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      Privacy Policy
                    </a></li>
                  <li><a href="/terms" className="text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 group text-sm">
                      <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      Terms &amp; Conditions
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
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
    
  );
}
