// src/pages/PrivacyPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AuthModal from '../components/ui/AuthModal';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const PrivacyPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  // Intercept protected actions (buttons that try to use prediction)
  useEffect(() => {
    const handleProtectedClick = (e) => {
      if (isLoggedIn) return;
      const target = e.target.closest('a, button');
      if (!target) return;
      const text = (target.innerText || '').toLowerCase();
      const isAnalyzeBtn = target.id && target.id.toLowerCase().startsWith('analyze');
      const hasTriggerText =
        text.includes('try prediction') ||
        text.includes('try it now') ||
        text.includes('analyze with ai') ||
        text.includes('analyze report with ai') ||
        text.includes('start diagnosis');

      if (isAnalyzeBtn || hasTriggerText) {
        e.preventDefault();
        e.stopPropagation();
        setAuthModalOpen(true);
      }
    };
    document.body.addEventListener('click', handleProtectedClick, true);
    return () => {
      document.body.removeEventListener('click', handleProtectedClick, true);
    };
  }, [isLoggedIn]);

  return (
    <>
      {/* Ambient Background Lights */}
      <Navbar isLoggedIn={isLoggedIn} />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

      <main className="flex-grow pt-32 pb-0 px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Page Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white/5 px-5 py-2 rounded-full mb-6 border border-white/10 hover:border-accent-teal/50 transition-colors">
              <span className="material-symbols-outlined text-accent-teal text-xl">shield</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue text-sm font-bold uppercase tracking-wider">
                Legal Document
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              We are committed to maintaining the highest standards of data protection and medical confidentiality.
            </p>
          </div>

          {/* 1. Introduction */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal">description</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">1. Introduction</h2>
            </div>
            <p className="text-slate-300 leading-relaxed mb-3">
              LiverCare AI ("we", "our", or "us") is committed to protecting your privacy and ensuring the security of your personal and medical information.
            </p>
            <p className="text-slate-300 leading-relaxed mb-3">
              This Privacy Policy explains how we collect, use, and safeguard your data when using our AI-powered liver disease prediction platform.
            </p>
            <p className="text-slate-300 leading-relaxed">
              By using LiverCare AI, you agree to the terms outlined in this policy.
            </p>
          </div>

          {/* 2. Information We Collect */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center border border-accent-blue/20">
                <span className="material-symbols-outlined text-accent-blue">folder</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">2. Information We Collect</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Personal Info */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-accent-teal">person</span>
                  <h3 className="font-bold text-white">Personal Information</h3>
                </div>
                <ul className="space-y-2">
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> Name</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> Email address</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> Contact details</li>
                </ul>
              </div>

              {/* Medical Data */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-blue/40 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-accent-blue">science</span>
                  <h3 className="font-bold text-white">Medical Data</h3>
                </div>
                <p className="text-sm text-slate-400 mb-2">Laboratory test results such as:</p>
                <ul className="space-y-2 mb-3">
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-blue"></span> ALT, AST</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-blue"></span> Bilirubin</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-blue"></span> Albumin</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-blue"></span> Platelet counts</li>
                </ul>
                <p className="text-[11px] text-slate-500">This data is processed with privacy protection and may be anonymized.</p>
              </div>

              {/* Usage Data */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-accent-teal">analytics</span>
                  <h3 className="font-bold text-white">Usage Data</h3>
                </div>
                <ul className="space-y-2">
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> Browser type</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> IP address</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> Pages visited</li>
                  <li className="text-sm text-slate-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span> Time spent</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3. How We Protect Your Data */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal">lock</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">3. How We Protect Your Data</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 p-4 bg-deep-navy/50 rounded-xl border border-white/5 hover:border-accent-teal/40 transition-colors">
                <span className="material-symbols-outlined text-accent-teal mt-1">encrypted</span>
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Data Encryption</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">All data is encrypted during transmission using secure protocols (TLS).</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-deep-navy/50 rounded-xl border border-white/5 hover:border-accent-teal/40 transition-colors">
                <span className="material-symbols-outlined text-accent-teal mt-1">visibility_off</span>
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Data Privacy</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">Medical data is handled securely and separated from personally identifiable information whenever possible.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-deep-navy/50 rounded-xl border border-white/5 hover:border-accent-teal/40 transition-colors">
                <span className="material-symbols-outlined text-accent-teal mt-1">security</span>
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Access Control</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">Only authorized access is permitted to sensitive data using secure authentication systems.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-deep-navy/50 rounded-xl border border-white/5 hover:border-accent-teal/40 transition-colors">
                <span className="material-symbols-outlined text-accent-teal mt-1">cloud</span>
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Secure Storage</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">Data is stored using secure cloud infrastructure with regular monitoring and backups.</p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Data Sharing */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center border border-accent-blue/20">
                <span className="material-symbols-outlined text-accent-blue">handshake</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">4. Data Sharing</h2>
            </div>
            <p className="text-slate-300 font-bold mb-4">We do NOT sell or rent your personal data.</p>
            <p className="text-slate-300 mb-4">We may share anonymized and aggregated data only for:</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-blue text-sm mt-1">check_circle</span> Improving AI model performance</li>
              <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-blue text-sm mt-1">check_circle</span> Academic or research purposes (with your consent)</li>
              <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-blue text-sm mt-1">check_circle</span> Legal compliance when required</li>
            </ul>
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl inline-flex items-center gap-3 hover:border-red-500/40 transition-colors">
              <span className="material-symbols-outlined text-red-400">block</span>
              <p className="text-red-300 text-sm font-medium">We never share personally identifiable medical data with third parties.</p>
            </div>
          </div>

          {/* 5. Your Rights */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal">gavel</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">5. Your Rights</h2>
            </div>
            <p className="text-slate-300 mb-4">You have the right to:</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">arrow_forward</span> Access your personal data</li>
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">arrow_forward</span> Request correction of inaccurate data</li>
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">arrow_forward</span> Request deletion of your data</li>
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">arrow_forward</span> Withdraw consent at any time</li>
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">arrow_forward</span> File a complaint with relevant authorities</li>
            </ul>
          </div>

          {/* 6. Data Retention */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center border border-accent-blue/20">
                <span className="material-symbols-outlined text-accent-blue">inventory_2</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">6. Data Retention</h2>
            </div>
            <p className="text-slate-300 leading-relaxed mb-3">
              We retain your data only as long as necessary to provide our services and improve system performance.
            </p>
            <p className="text-slate-300 leading-relaxed">
              You can request deletion of your data at any time.
            </p>
          </div>

          {/* 7. Cookies & Tracking */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal">cookie</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">7. Cookies & Tracking</h2>
            </div>
            <p className="text-slate-300 mb-4">We may use cookies and similar technologies to:</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">insights</span> Improve user experience</li>
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">insights</span> Analyze system performance</li>
              <li className="flex items-start gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">insights</span> Understand user behavior</li>
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="glass-card p-10 rounded-3xl border border-white/10 hover:border-accent-teal/30 transition-colors text-center relative overflow-hidden mb-[135px]">
            <div className="w-16 h-16 bg-accent-teal/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent-teal/20">
              <span className="material-symbols-outlined text-accent-teal text-3xl">mail</span>
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-4">Contact Us</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">If you have any questions about this Privacy Policy, please contact us.</p>
            <Link to="/#contact" className="inline-flex items-center justify-center gap-2 bg-accent-teal text-deep-navy font-bold px-8 py-4 rounded-full hover:bg-accent-teal/80 transition-colors neon-border">
              <span className="material-symbols-outlined">mail</span> Get in Touch
            </Link>
          </div>
        </div>
      </main>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <Footer />
    </>
  );
};

export default PrivacyPage;