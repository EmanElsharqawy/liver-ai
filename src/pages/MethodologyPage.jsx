// src/pages/MethodologyPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AuthModal from '../components/ui/AuthModal';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const MethodologyPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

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
        text.includes('analyze report with ai');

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
      {/* 背景光效 */}
      <Navbar isLoggedIn={isLoggedIn} />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

      <main className="flex-grow pt-32 pb-0 px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white/5 px-5 py-2 rounded-full mb-6 border border-white/10 hover:border-accent-teal/50 transition-colors">
              <span className="material-symbols-outlined text-accent-teal text-xl">science</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue text-sm font-bold uppercase tracking-wider">
                Medical Methodology
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-4">
              Clinical Approach
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Our system follows a structured approach that combines medical knowledge with artificial intelligence to support early
              detection of liver diseases.
            </p>
          </div>

          {/* Clinical Workflow Pipeline */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal">account_tree</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">Clinical Workflow Pipeline</h2>
            </div>
            <p className="text-slate-300 mb-6">From data input to final insights in four main stages:</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Stage 1 */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col h-full">
                <div className="w-8 h-8 bg-accent-teal rounded-full flex items-center justify-center text-deep-navy font-bold mb-3 shrink-0">1</div>
                <h3 className="font-bold text-white mb-2">Data Collection</h3>
                <p className="text-xs text-slate-400 mb-3">User medical data is collected, including:</p>
                <ul className="space-y-1 mb-4 flex-grow">
                  <li className="text-xs text-slate-400 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-teal shrink-0"></span> Liver function test results</li>
                  <li className="text-xs text-slate-400 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-teal shrink-0"></span> Basic health indicators</li>
                  <li className="text-xs text-slate-400 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-teal shrink-0"></span> Demographic information</li>
                </ul>
                <div className="mt-auto">
                  <p className="text-[10px] text-accent-teal font-bold uppercase tracking-wider mb-2">Key Inputs:</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] px-2 py-0.5 bg-accent-teal/10 text-accent-teal rounded-full">ALT</span>
                    <span className="text-[10px] px-2 py-0.5 bg-accent-teal/10 text-accent-teal rounded-full">AST</span>
                    <span className="text-[10px] px-2 py-0.5 bg-accent-teal/10 text-accent-teal rounded-full">Bilirubin</span>
                    <span className="text-[10px] px-2 py-0.5 bg-accent-teal/10 text-accent-teal rounded-full">Albumin</span>
                  </div>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-blue/40 transition-colors flex flex-col h-full">
                <div className="w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center text-deep-navy font-bold mb-3 shrink-0">2</div>
                <h3 className="font-bold text-white mb-2">Data Preprocessing</h3>
                <p className="text-xs text-slate-400 mb-3">The collected data is prepared for analysis through:</p>
                <ul className="space-y-1 mb-4 flex-grow">
                  <li className="text-xs text-slate-400 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue shrink-0"></span> Data normalization</li>
                  <li className="text-xs text-slate-400 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue shrink-0"></span> Missing value handling</li>
                  <li className="text-xs text-slate-400 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue shrink-0"></span> Feature selection</li>
                </ul>
                <p className="text-[10px] text-slate-500 mt-auto pt-2 border-t border-white/5">This ensures accurate and reliable model performance.</p>
              </div>

              {/* Stage 3 */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col h-full">
                <div className="w-8 h-8 bg-accent-teal rounded-full flex items-center justify-center text-deep-navy font-bold mb-3 shrink-0">3</div>
                <h3 className="font-bold text-white mb-2">AI Analysis</h3>
                <p className="text-xs text-slate-400 mb-3">The processed data is analyzed using a trained machine learning model:</p>
                <ul className="space-y-1 mb-4 flex-grow">
                  <li className="text-xs text-slate-400 flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-accent-teal shrink-0 mt-1.5"></span> XGBoost (Primary Model)</li>
                  <li className="text-xs text-slate-400 flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-accent-teal shrink-0 mt-1.5"></span> Optimized for medical tabular data</li>
                  <li className="text-xs text-slate-400 flex items-start gap-2"><span className="w-1 h-1 rounded-full bg-accent-teal shrink-0 mt-1.5"></span> Detects patterns in liver biomarkers</li>
                </ul>
              </div>

              {/* Stage 4 */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-blue/40 transition-colors flex flex-col h-full">
                <div className="w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center text-deep-navy font-bold mb-3 shrink-0">4</div>
                <h3 className="font-bold text-white mb-2">Smart Medical Output</h3>
                <p className="text-xs text-slate-400 mb-3">The system provides:</p>
                <ul className="space-y-2 mb-4 flex-grow">
                  <li className="text-xs text-slate-400 flex items-start gap-2"><span className="material-symbols-outlined text-[14px] text-accent-blue shrink-0 mt-0.5">health_and_safety</span> Health status (Healthy / Disease Detected)</li>
                  <li className="text-xs text-slate-400 flex items-start gap-2"><span className="material-symbols-outlined text-[14px] text-accent-blue shrink-0 mt-0.5">warning</span> Risk indication</li>
                  <li className="text-xs text-slate-400 flex items-start gap-2"><span className="material-symbols-outlined text-[14px] text-accent-blue shrink-0 mt-0.5">directions</span> Guidance for next steps</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Key Biomarkers Analyzed */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center border border-accent-blue/20">
                <span className="material-symbols-outlined text-accent-blue">biotech</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">Key Biomarkers Analyzed</h2>
            </div>
            <p className="text-slate-300 mb-6">Our system relies on important liver function indicators:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* ALT */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-accent-teal text-lg">science</span><h3 className="font-bold text-white">ALT</h3></div>
                <p className="text-[10px] text-slate-400 mb-3 uppercase tracking-wide">Alanine Aminotransferase</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">Indicates liver cell damage. High levels suggest liver inflammation.</p>
                <div className="text-xs font-bold text-accent-teal bg-accent-teal/10 px-3 py-2 rounded-lg text-center">Normal Range: 7–56 U/L</div>
              </div>
              {/* AST */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-accent-teal text-lg">science</span><h3 className="font-bold text-white">AST</h3></div>
                <p className="text-[10px] text-slate-400 mb-3 uppercase tracking-wide">Aspartate Aminotransferase</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">Helps assess liver condition and is used with ALT for diagnosis.</p>
                <div className="text-xs font-bold text-accent-teal bg-accent-teal/10 px-3 py-2 rounded-lg text-center">Normal Range: 10–40 U/L</div>
              </div>
              {/* Total Bilirubin */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-accent-teal text-lg">science</span><h3 className="font-bold text-white">Total Bilirubin</h3></div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">Indicates liver function and bile flow issues.</p>
                <div className="text-xs font-bold text-accent-teal bg-accent-teal/10 px-3 py-2 rounded-lg text-center">Normal Range: 0.1–1.2 mg/dL</div>
              </div>
              {/* Albumin */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-accent-teal text-lg">science</span><h3 className="font-bold text-white">Albumin</h3></div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">Reflects liver's ability to produce proteins.</p>
                <div className="text-xs font-bold text-accent-teal bg-accent-teal/10 px-3 py-2 rounded-lg text-center">Normal Range: 3.5–5.5 g/dL</div>
              </div>
              {/* Alkaline Phosphatase */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-accent-teal text-lg">science</span><h3 className="font-bold text-white">Alkaline Phosphatase</h3></div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">Indicates bile duct and liver conditions.</p>
                <div className="text-xs font-bold text-accent-teal bg-accent-teal/10 px-3 py-2 rounded-lg text-center">Normal Range: 44–147 U/L</div>
              </div>
              {/* Platelet Count */}
              <div className="p-5 bg-deep-navy/50 border border-white/5 rounded-xl hover:border-accent-teal/40 transition-colors flex flex-col">
                <div className="flex items-center gap-2 mb-1"><span className="material-symbols-outlined text-accent-teal text-lg">science</span><h3 className="font-bold text-white">Platelet Count</h3></div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">Used as an indicator for liver fibrosis or advanced liver disease.</p>
                <div className="text-xs font-bold text-accent-teal bg-accent-teal/10 px-3 py-2 rounded-lg text-center">Normal Range: 150,000–400,000/µL</div>
              </div>
            </div>
          </div>

          {/* Disease Insights & Advanced Imaging */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-colors flex flex-col">
              <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">local_hospital</span></div><h2 className="text-2xl font-display font-bold text-white">Disease Insights</h2></div>
              <p className="text-slate-300 mb-4">The system helps detect patterns associated with:</p>
              <ul className="space-y-3 mb-6 flex-grow">
                <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> Liver disease (general detection)</li>
                <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> Liver inflammation</li>
                <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-teal text-sm mt-1">check_circle</span> Possible fibrosis indicators</li>
              </ul>
              <div className="p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl flex items-start gap-3"><span className="material-symbols-outlined text-yellow-500">warning</span><p className="text-yellow-500 text-sm font-medium">Final diagnosis must always be confirmed by medical professionals.</p></div>
            </div>
            <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/50 transition-colors flex flex-col">
              <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">smart_toy</span></div><h2 className="text-2xl font-display font-bold text-white">Advanced Imaging Support</h2></div>
              <p className="text-slate-300 mb-4">For high-risk cases:</p>
              <ul className="space-y-3 mb-6 flex-grow">
                <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-blue text-sm mt-1">medical_information</span> Users are advised to perform medical imaging (Ultrasound / CT Scan)</li>
                <li className="flex items-start gap-3 text-slate-400"><span className="material-symbols-outlined text-accent-blue text-sm mt-1">memory</span> A CNN model analyzes images to classify:</li>
              </ul>
              <div className="grid grid-cols-3 gap-2">
                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl text-center"><span className="w-3 h-3 rounded-full bg-green-500 inline-block mb-1"></span><p className="text-green-400 text-xs font-bold uppercase">Normal</p></div>
                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-center"><span className="w-3 h-3 rounded-full bg-yellow-500 inline-block mb-1"></span><p className="text-yellow-500 text-xs font-bold uppercase">Benign</p></div>
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-center"><span className="w-3 h-3 rounded-full bg-red-500 inline-block mb-1"></span><p className="text-red-400 text-xs font-bold uppercase">Malignant</p></div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="glass-card p-10 rounded-3xl border border-white/10 hover:border-accent-teal/30 transition-colors text-center relative overflow-hidden mb-[135px]">
            <div className="w-16 h-16 bg-accent-teal/10 rounded-full flex items-center justify-center mx-auto mb-4"><span className="material-symbols-outlined text-accent-teal text-3xl">search</span></div>
            <h2 className="text-3xl font-display font-bold text-white mb-4">Explore Our AI Models</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">Learn more about the machine learning models behind the system.</p>
            <Link to="/ai-models" className="inline-flex items-center justify-center gap-2 bg-accent-teal text-deep-navy font-bold px-8 py-4 rounded-full hover:bg-accent-teal/80 transition-colors neon-border">
              <span className="material-symbols-outlined">neurology</span> View AI Models
            </Link>
          </div>
        </div>
      </main>

     
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <Footer />
    </>
  );
};

export default MethodologyPage;