import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const CaseDetailsPage = () => {
  const { id } = useParams(); 
  const [labResults, setLabResults] = useState({
    alt: 78, ast: 62, bilirubin: 0.9, albumin: 4.1, alp: 95, platelets: 135
  });

  const handleInputChange = (e) => {
    setLabResults({ ...labResults, [e.target.name]: e.target.value });
  };

  return (
    <>
    <Navbar />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10"></div>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link to="/profile" className="hover:text-accent-teal transition-colors">Profile</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <Link to="/all-cases" className="hover:text-accent-teal transition-colors">All Cases</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-white font-medium">Case #LC-2024-001</span>
          </div>

          {/* Patient Header */}
          <div className="glass-card p-8 rounded-2xl mb-8 neon-border">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-5"><div className="w-16 h-16 bg-accent-teal/20 rounded-full flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal text-3xl">person</span></div><div><h1 className="text-2xl font-display font-bold text-white">Ahmed Mohamed</h1><p className="text-slate-400 text-sm">Case #LC-2024-001 • Male, 45 years • Registered: March 15, 2026</p></div></div>
              <div className="flex items-center gap-3"><span className="px-4 py-2 bg-yellow-500/20 text-yellow-500 text-sm font-bold rounded-full">Moderate Risk</span><button className="p-2 bg-deep-navy/50 rounded-lg border border-white/10 hover:border-accent-teal/40"><span className="material-symbols-outlined text-accent-teal">print</span></button></div>
            </div>
          </div>

          {/* Current Prediction */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">monitoring</span></div><h2 className="text-xl font-display font-bold text-white">Current Prediction</h2></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5 text-center"><div className="text-2xl font-bold text-yellow-500">56%</div><div className="text-xs text-slate-400">Overall Risk</div></div>
              <div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5 text-center"><div className="text-2xl font-bold text-accent-teal">Hepatitis B</div><div className="text-xs text-slate-400">Primary Condition</div></div>
              <div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5 text-center"><div className="text-2xl font-bold text-accent-blue">65%</div><div className="text-xs text-slate-400">Treatment Progress</div></div>
              <div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5 text-center"><div className="text-2xl font-bold text-white">3</div><div className="text-xs text-slate-400">Total Analyses</div></div>
            </div>
          </div>

          {/* Lab Results Table */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center justify-between mb-6"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">labs</span></div><div><h2 className="text-xl font-display font-bold text-white">Lab Results</h2><p className="text-xs text-slate-400">Latest: April 1, 2026</p></div></div></div>
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-white/10"><th className="text-left py-3 px-4 text-slate-400 font-medium">Biomarker</th><th className="text-center py-3 px-4 text-slate-400 font-medium">Value</th><th className="text-center py-3 px-4 text-slate-400 font-medium">Normal Range</th><th className="text-center py-3 px-4 text-slate-400 font-medium">Status</th></tr></thead><tbody>
              <tr className="border-b border-white/5 hover:bg-white/5"><td className="py-3 px-4 text-white font-medium">ALT</td><td className="py-3 px-4 text-center text-yellow-500 font-bold">78 U/L</td><td className="py-3 px-4 text-center text-slate-400">7-56 U/L</td><td className="py-3 px-4 text-center"><span className="px-2 py-1 bg-yellow-500/20 text-yellow-500 text-xs rounded-full">High</span></td></tr>
              <tr className="border-b border-white/5 hover:bg-white/5"><td className="py-3 px-4 text-white font-medium">AST</td><td className="py-3 px-4 text-center text-yellow-500 font-bold">62 U/L</td><td className="py-3 px-4 text-center text-slate-400">10-40 U/L</td><td className="py-3 px-4 text-center"><span className="px-2 py-1 bg-yellow-500/20 text-yellow-500 text-xs rounded-full">High</span></td></tr>
              <tr className="border-b border-white/5 hover:bg-white/5"><td className="py-3 px-4 text-white font-medium">Total Bilirubin</td><td className="py-3 px-4 text-center text-green-500 font-bold">0.9 mg/dL</td><td className="py-3 px-4 text-center text-slate-400">0.1-1.2 mg/dL</td><td className="py-3 px-4 text-center"><span className="px-2 py-1 bg-green-500/20 text-green-500 text-xs rounded-full">Normal</span></td></tr>
              <tr className="border-b border-white/5 hover:bg-white/5"><td className="py-3 px-4 text-white font-medium">Albumin</td><td className="py-3 px-4 text-center text-green-500 font-bold">4.1 g/dL</td><td className="py-3 px-4 text-center text-slate-400">3.5-5.5 g/dL</td><td className="py-3 px-4 text-center"><span className="px-2 py-1 bg-green-500/20 text-green-500 text-xs rounded-full">Normal</span></td></tr>
              <tr className="border-b border-white/5 hover:bg-white/5"><td className="py-3 px-4 text-white font-medium">ALP</td><td className="py-3 px-4 text-center text-green-500 font-bold">95 U/L</td><td className="py-3 px-4 text-center text-slate-400">44-147 U/L</td><td className="py-3 px-4 text-center"><span className="px-2 py-1 bg-green-500/20 text-green-500 text-xs rounded-full">Normal</span></td></tr>
              <tr className="hover:bg-white/5"><td className="py-3 px-4 text-white font-medium">Platelet Count</td><td className="py-3 px-4 text-center text-yellow-500 font-bold">135K/µL</td><td className="py-3 px-4 text-center text-slate-400">150-400K/µL</td><td className="py-3 px-4 text-center"><span className="px-2 py-1 bg-yellow-500/20 text-yellow-500 text-xs rounded-full">Low</span></td></tr>
            </tbody></table></div>
          </div>

          {/* New Analysis + Upload */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">edit_note</span></div><h2 className="text-lg font-display font-bold text-white">Enter New Lab Data</h2></div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs text-slate-400 mb-1">ALT (U/L)</label><input type="number" name="alt" value={labResults.alt} onChange={handleInputChange} className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                  <div><label className="block text-xs text-slate-400 mb-1">AST (U/L)</label><input type="number" name="ast" value={labResults.ast} onChange={handleInputChange} className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                  <div><label className="block text-xs text-slate-400 mb-1">Bilirubin (mg/dL)</label><input type="number" step="0.1" name="bilirubin" value={labResults.bilirubin} onChange={handleInputChange} className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                  <div><label className="block text-xs text-slate-400 mb-1">Albumin (g/dL)</label><input type="number" step="0.1" name="albumin" value={labResults.albumin} onChange={handleInputChange} className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                  <div><label className="block text-xs text-slate-400 mb-1">ALP (U/L)</label><input type="number" name="alp" value={labResults.alp} onChange={handleInputChange} className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                  <div><label className="block text-xs text-slate-400 mb-1">Platelet (K/µL)</label><input type="number" name="platelets" value={labResults.platelets} onChange={handleInputChange} className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                </div>
                <div><label className="block text-xs text-slate-400 mb-1">Analysis Date</label><input type="date" className="w-full px-3 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"/></div>
                <button className="w-full py-3 bg-accent-teal/20 text-accent-teal font-medium rounded-xl hover:bg-accent-teal/30 flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">science</span> Run New Prediction</button>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">upload_file</span></div><h2 className="text-lg font-display font-bold text-white">Upload Reports & Images</h2></div>
              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-accent-teal/30 transition-colors mb-4"><span className="material-symbols-outlined text-slate-400 text-5xl mb-3">cloud_upload</span><p className="text-slate-400 text-sm mb-2">Drag & drop files here or click to browse</p><p className="text-slate-500 text-xs">Supports PDF, JPG, PNG (Max 10MB per file)</p><input type="file" multiple className="hidden" id="fileUpload"/><button onClick={() => document.getElementById('fileUpload').click()} className="mt-4 px-6 py-2 bg-accent-blue/20 text-accent-blue text-sm font-medium rounded-lg hover:bg-accent-blue/30">Browse Files</button></div>
              <div className="space-y-2"><p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Uploaded Files</p><div className="flex items-center justify-between p-3 bg-deep-navy/50 rounded-lg border border-white/5"><div className="flex items-center gap-3"><span className="material-symbols-outlined text-red-400 text-sm">picture_as_pdf</span><div><p className="text-white text-xs font-medium">lab_results_march.pdf</p><p className="text-slate-500 text-[10px]">March 15, 2026 • 2.4 MB</p></div></div><button className="text-slate-400 hover:text-red-400"><span className="material-symbols-outlined text-sm">delete</span></button></div><div className="flex items-center justify-between p-3 bg-deep-navy/50 rounded-lg border border-white/5"><div className="flex items-center gap-3"><span className="material-symbols-outlined text-blue-400 text-sm">image</span><div><p className="text-white text-xs font-medium">ultrasound_scan.jpg</p><p className="text-slate-500 text-[10px]">March 20, 2026 • 5.1 MB</p></div></div><button className="text-slate-400 hover:text-red-400"><span className="material-symbols-outlined text-sm">delete</span></button></div></div>
            </div>
          </div>

          {/* Analysis History */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">timeline</span></div><h2 className="text-xl font-display font-bold text-white">Analysis History</h2></div>
            <div className="relative space-y-6 before:absolute before:top-2 before:bottom-0 before:ml-4 before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-accent-teal/50 before:via-accent-blue/50 before:to-transparent">
              <div className="relative pl-12"><div className="absolute left-0 top-1 w-8 h-8 bg-deep-navy border-2 border-accent-teal rounded-full flex items-center justify-center z-10"><span className="material-symbols-outlined text-accent-teal text-xs">check</span></div><div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div className="flex justify-between items-start mb-2"><span className="text-white font-bold text-sm">Analysis #3 — Latest</span><span className="text-xs text-slate-400">April 1, 2026</span></div><p className="text-slate-400 text-xs mb-2">Risk Level: <span className="text-yellow-500 font-bold">56% (Moderate)</span></p><p className="text-slate-500 text-xs">ALT improved from 92 to 78. Treatment showing positive progress.</p></div></div>
              <div className="relative pl-12"><div className="absolute left-0 top-1 w-8 h-8 bg-deep-navy border-2 border-accent-blue rounded-full flex items-center justify-center z-10"><span className="material-symbols-outlined text-accent-blue text-xs">check</span></div><div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div className="flex justify-between items-start mb-2"><span className="text-white font-bold text-sm">Analysis #2</span><span className="text-xs text-slate-400">March 15, 2026</span></div><p className="text-slate-400 text-xs mb-2">Risk Level: <span className="text-yellow-500 font-bold">64% (Moderate)</span></p><p className="text-slate-500 text-xs">Initial treatment started. ALT at 92, AST at 71. Monitoring began.</p></div></div>
              <div className="relative pl-12"><div className="absolute left-0 top-1 w-8 h-8 bg-deep-navy border-2 border-accent-teal rounded-full flex items-center justify-center z-10"><span className="material-symbols-outlined text-accent-teal text-xs">flag</span></div><div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div className="flex justify-between items-start mb-2"><span className="text-white font-bold text-sm">Analysis #1 — Initial</span><span className="text-xs text-slate-400">February 28, 2026</span></div><p className="text-slate-400 text-xs mb-2">Risk Level: <span className="text-red-400 font-bold">72% (High)</span></p><p className="text-slate-500 text-xs">First diagnosis. Elevated ALT (105), AST (85). Referred for specialist consultation.</p></div></div>
            </div>
          </div>

          {/* Doctor Notes */}
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-yellow-500">clinical_notes</span></div><h2 className="text-xl font-display font-bold text-white">Doctor Notes</h2></div>
            <div className="space-y-3 mb-4">
              <div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div className="flex justify-between mb-2"><span className="text-white text-sm font-bold">Follow-up Note</span><span className="text-xs text-slate-400">April 1, 2026</span></div><p className="text-slate-400 text-sm">Patient responding well to treatment. ALT trending downward. Continue current medication. Schedule follow-up in 2 weeks.</p></div>
              <div className="p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div className="flex justify-between mb-2"><span className="text-white text-sm font-bold">Initial Assessment</span><span className="text-xs text-slate-400">February 28, 2026</span></div><p className="text-slate-400 text-sm">Patient presents with elevated liver enzymes. Hepatitis B surface antigen positive. Started antiviral therapy. Advised lifestyle modifications.</p></div>
            </div>
            <div><textarea rows="3" placeholder="Add a new note..." className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-accent-teal resize-none"></textarea><button className="mt-2 px-6 py-2 bg-accent-teal/20 text-accent-teal text-sm font-medium rounded-lg hover:bg-accent-teal/30 flex items-center gap-2"><span className="material-symbols-outlined text-sm">add</span> Add Note</button></div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CaseDetailsPage;