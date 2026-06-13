import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AuthModal from '../components/ui/AuthModal';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('cases');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [totalCases, setTotalCases] = useState(18);
  const [avgProgress, setAvgProgress] = useState(76);
  const [avgRisk, setAvgRisk] = useState(42);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [printContent, setPrintContent] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Mock cases data
  const cases = [
    { id: 1, name: 'Sarah Abdullah', caseNo: 'LC-2024-001', risk: 'Low', riskValue: 22, progress: 65, lastCheck: '2 days ago' },
    { id: 2, name: 'Mohamed Khalid', caseNo: 'LC-2024-002', risk: 'Medium', riskValue: 58, progress: 42, lastCheck: '4 days ago' },
    { id: 3, name: 'Fatima Ali', caseNo: 'LC-2024-003', risk: 'High', riskValue: 82, progress: 28, lastCheck: '9 days ago' },
    { id: 4, name: 'Omar Hassan', caseNo: 'LC-2024-004', risk: 'Low', riskValue: 18, progress: 89, lastCheck: '1 week ago' },
  ];

  useEffect(() => {
   
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    // Calculate stats
    const total = cases.length;
    const progressSum = cases.reduce((sum, c) => sum + c.progress, 0);
    const riskSum = cases.reduce((sum, c) => sum + c.riskValue, 0);
    setTotalCases(total);
    setAvgProgress(Math.round(progressSum / total));
    setAvgRisk(Math.round(riskSum / total));
  }, []);

  // Helper to get risk color
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return 'green-500';
      case 'Medium': return 'yellow-500';
      case 'High': return 'red-500';
      default: return 'accent-teal';
    }
  };

  const handlePrintReport = (caseId) => {
    const patient = cases.find(c => c.id === caseId);
    if (patient) {
      const content = `
        <div class="p-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold mb-2">LiverCare AI Medical Report</h1>
            <p class="text-gray-600">Generated on ${new Date().toLocaleDateString()}</p>
          </div>
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4">Patient Case Report</h2>
            <table class="w-full border-collapse border border-gray-300 mb-6">
              <tr><th class="border p-3 bg-gray-100 text-left">Patient Name</th><td class="border p-3">${patient.name}</td></tr>
              <tr><th class="border p-3 bg-gray-100 text-left">Case Number</th><td class="border p-3">${patient.caseNo}</td></tr>
              <tr><th class="border p-3 bg-gray-100 text-left">Risk Level</th><td class="border p-3">${patient.risk}</td></tr>
              <tr><th class="border p-3 bg-gray-100 text-left">Treatment Progress</th><td class="border p-3">${patient.progress}%</td></tr>
              <tr><th class="border p-3 bg-gray-100 text-left">Current Risk Percentage</th><td class="border p-3">${patient.riskValue}%</td></tr>
              <tr><th class="border p-3 bg-gray-100 text-left">Last Check</th><td class="border p-3">${patient.lastCheck}</td></tr>
            </table>
          </div>
          <div class="mt-8 text-sm text-gray-500"><p class="font-bold">Disclaimer:</p><p>AI-assisted report – final diagnosis by medical professional required.</p></div>
        </div>
      `;
      setPrintContent(content);
      setPrintModalOpen(true);
    }
  };

  const handlePrintAll = () => {
    let allCasesHtml = cases.map(c => `
      <div class="mb-8 pb-8 border-b border-gray-300">
        <h3 class="text-xl font-bold mb-4">${c.name} – ${c.caseNo}</h3>
        <table class="w-full border-collapse border border-gray-300">
          <tr><th class="border p-2 bg-gray-100">Risk Level</th><td class="border p-2">${c.risk}</td></tr>
          <tr><th class="border p-2 bg-gray-100">Progress</th><td class="border p-2">${c.progress}%</td></tr>
          <tr><th class="border p-2 bg-gray-100">Risk %</th><td class="border p-2">${c.riskValue}%</td></tr>
        </table>
      </div>
    `).join('');
    const content = `
      <div class="p-8">
        <div class="text-center mb-8"><h1 class="text-3xl font-bold">LiverCare AI Comprehensive Report</h1><p>Generated ${new Date().toLocaleDateString()}</p></div>
        <div class="grid grid-cols-4 gap-4 mb-8">
          <div class="text-center border p-3"><div class="text-2xl font-bold">${cases.length}</div><div>Total Cases</div></div>
          <div class="text-center border p-3"><div class="text-2xl font-bold text-green-600">${cases.filter(c => c.risk === 'Low').length}</div><div>Low Risk</div></div>
          <div class="text-center border p-3"><div class="text-2xl font-bold text-yellow-600">${cases.filter(c => c.risk === 'Medium').length}</div><div>Medium Risk</div></div>
          <div class="text-center border p-3"><div class="text-2xl font-bold text-red-600">${cases.filter(c => c.risk === 'High').length}</div><div>High Risk</div></div>
        </div>
        ${allCasesHtml}
        <div class="mt-8 text-sm text-gray-500">Disclaimer: AI-generated report – consult a physician.</div>
      </div>
    `;
    setPrintContent(content);
    setPrintModalOpen(true);
  };

  // Intercept protected actions if not logged in (similar to earlier pages)
  useEffect(() => {
    const handleProtectedClick = (e) => {
      if (isLoggedIn) return;
      const target = e.target.closest('a, button');
      if (!target) return;
      const text = (target.innerText || '').toLowerCase();
      if (text.includes('analyze') || text.includes('predict')) {
        e.preventDefault();
        e.stopPropagation();
        setAuthModalOpen(true);
      }
    };
    document.body.addEventListener('click', handleProtectedClick, true);
    return () => document.body.removeEventListener('click', handleProtectedClick, true);
  }, [isLoggedIn]);

  return (
    <>
    <Navbar isLoggedIn={isLoggedIn} />
      {/* Background orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10"></div>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
            <div>
              <h1 className="text-4xl font-display font-bold text-white mb-3">User Profile</h1>
              <p className="text-slate-400">Manage your account, case history, and personal settings</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs px-3 py-1 bg-accent-teal/20 text-accent-teal rounded-full">Premium Member</span>
              <span className="text-xs px-3 py-1 bg-accent-blue/20 text-accent-blue rounded-full">Certified Physician</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-1 space-y-8">
              {/* User Card */}
              <div className="glass-card p-6 rounded-2xl">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="relative mb-4">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-accent-teal/20 to-accent-blue/20 flex items-center justify-center neon-border overflow-hidden">
                      <span className="material-symbols-outlined text-accent-teal text-6xl">account_circle</span>
                    </div>
                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-deep-navy"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">Dr. Abouzaid</h3>
                  <p className="text-slate-400 mb-3">Hepatology Specialist</p>
                  <div className="grid grid-cols-3 gap-4 w-full mt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-teal">{totalCases}</div>
                      <div className="text-xs text-slate-400">Cases</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-blue">{avgProgress}%</div>
                      <div className="text-xs text-slate-400">Avg. Progress</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{avgRisk}%</div>
                      <div className="text-xs text-slate-400">Avg. Risk</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><div className="w-10 h-10 bg-accent-teal/10 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">mail</span></div><div><p className="text-sm text-slate-400">Email</p><p className="text-white">ahmed.abouzaid@medical.org</p></div></div>
                  <div className="flex items-center gap-3"><div className="w-10 h-10 bg-accent-blue/10 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">location_on</span></div><div><p className="text-sm text-slate-400">Hospital</p><p className="text-white">Cairo Specialized Hospital</p></div></div>
                  <div className="flex items-center gap-3"><div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-white">verified_user</span></div><div><p className="text-sm text-slate-400">Status</p><p className="text-white">Active • Since May 2023</p></div></div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <Link to="/edit-profile" className="w-full py-3 bg-accent-teal/20 text-accent-teal font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-accent-teal/30 transition-all"><span className="material-symbols-outlined text-sm">edit</span> Edit Profile</Link>
                  <button onClick={() => setActiveTab('settings')} className="w-full py-3 bg-white/5 text-white font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all"><span className="material-symbols-outlined text-sm">settings</span> Settings</button>
                </div>
              </div>

              {/* Health Summary */}
              <div className="glass-card p-6 rounded-2xl neon-border">
                <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">monitor_heart</span></div><h3 className="text-xl font-bold text-white">Health Summary</h3></div>
                <div className="space-y-4">
                  <div><div className="flex justify-between mb-1"><span className="text-sm text-slate-300">Liver Health</span><span className="text-sm font-bold text-accent-teal">87%</span></div><div className="h-2 bg-deep-navy rounded-full overflow-hidden"><div className="h-full bg-accent-teal rounded-full" style={{width: '87%'}}></div></div></div>
                  <div><div className="flex justify-between mb-1"><span className="text-sm text-slate-300">System Activity</span><span className="text-sm font-bold text-accent-blue">92%</span></div><div className="h-2 bg-deep-navy rounded-full overflow-hidden"><div className="h-full bg-accent-blue rounded-full" style={{width: '92%'}}></div></div></div>
                  <div><div className="flex justify-between mb-1"><span className="text-sm text-slate-300">Checkup Compliance</span><span className="text-sm font-bold text-white">78%</span></div><div className="h-2 bg-deep-navy rounded-full overflow-hidden"><div className="h-full bg-white rounded-full" style={{width: '78%'}}></div></div></div>
                </div>
                <div className="mt-6 p-4 bg-deep-navy/50 rounded-xl"><p className="text-sm text-slate-400 text-center"><span className="text-accent-teal font-bold">Last Updated:</span> 3 days ago</p></div>
              </div>
            </div>

            {/* Right Column – Tabs */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="flex border-b border-white/10">
                  {['cases', 'reports', 'activity', 'settings'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`tab-btn flex-1 py-4 text-center font-medium transition-colors ${activeTab === tab ? 'text-white bg-accent-teal/10' : 'text-slate-400 hover:text-white'}`}>
                      <span className="material-symbols-outlined align-middle mr-2">{tab === 'cases' ? 'folder' : tab === 'reports' ? 'description' : tab === 'activity' ? 'history' : 'settings'}</span>
                      {tab.charAt(0).toUpperCase() + tab.slice(1)} {tab === 'cases' && `(${totalCases})`}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {/* Cases Tab */}
                  {activeTab === 'cases' && (
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">Patient Cases</h3>
                        <div className="flex gap-2">
                          <Link to="/all-cases" className="text-sm bg-accent-teal/20 text-accent-teal font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-accent-teal/30"><span className="material-symbols-outlined text-sm">list</span> View All</Link>
                          <button onClick={handlePrintAll} className="text-sm bg-accent-blue/20 text-accent-blue font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-accent-blue/30"><span className="material-symbols-outlined text-sm">print</span> Print All Reports</button>
                          <Link to="/#prediction" className="text-sm text-accent-teal hover:text-accent-teal/80 flex items-center gap-1"><span className="material-symbols-outlined text-sm">add</span> New Case</Link>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        {cases.map(c => (
                          <div key={c.id} className="p-4 rounded-xl bg-deep-navy/50 border border-white/10 hover:border-accent-teal/30 transition-colors">
                            <div className="flex justify-between items-start mb-3">
                              <div><h4 className="font-bold text-white mb-1">{c.name}</h4><p className="text-sm text-slate-400">Case #{c.caseNo}</p></div>
                              <span className={`px-3 py-1 bg-${getRiskColor(c.risk)}/20 text-${getRiskColor(c.risk)} text-xs rounded-full`}>{c.risk} Risk</span>
                            </div>
                            <div className="space-y-3 mb-4">
                              <div><div className="flex justify-between text-xs text-slate-400 mb-1"><span>Treatment Progress</span><span className="font-bold text-white">{c.progress}%</span></div><div className="h-2 bg-deep-navy rounded-full overflow-hidden"><div className={`h-full bg-${getRiskColor(c.risk)} rounded-full`} style={{width: `${c.progress}%`}}></div></div></div>
                              <div><div className="flex justify-between text-xs text-slate-400 mb-1"><span>Current Risk Level</span><span className={`font-bold text-${getRiskColor(c.risk)}`}>{c.riskValue}%</span></div><div className="h-2 bg-deep-navy rounded-full overflow-hidden"><div className={`h-full bg-${getRiskColor(c.risk)} rounded-full`} style={{width: `${c.riskValue}%`}}></div></div></div>
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="text-xs text-slate-400"><span className="material-symbols-outlined align-text-bottom text-xs">calendar_today</span> Last check: {c.lastCheck}</div>
                              <div className="flex gap-2">
                                <button onClick={() => handlePrintReport(c.id)} className="text-xs text-accent-teal hover:text-accent-teal/80 flex items-center gap-1"><span className="material-symbols-outlined text-sm">print</span></button>
                                <Link to={`/case-details/${c.id}`} className="text-xs text-white hover:text-accent-teal flex items-center gap-1"><span className="material-symbols-outlined text-sm">visibility</span></Link>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-deep-navy/50 p-4 rounded-xl border border-white/10">
                        <div className="flex items-center gap-2 mb-3"><span className="material-symbols-outlined text-accent-teal text-sm">insights</span><span className="text-sm font-bold text-white">Cases Summary</span></div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center p-3 bg-accent-teal/10 rounded-lg border border-transparent hover:border-accent-teal/50"><div className="text-2xl font-bold text-accent-teal">{totalCases}</div><div className="text-xs text-slate-400">Total Cases</div></div>
                          <div className="text-center p-3 bg-accent-blue/10 rounded-lg border border-transparent hover:border-accent-blue/50"><div className="text-2xl font-bold text-accent-blue">12</div><div className="text-xs text-slate-400">Active Cases</div></div>
                          <div className="text-center p-3 bg-green-500/10 rounded-lg border border-transparent hover:border-green-500/50"><div className="text-2xl font-bold text-green-500">{cases.filter(c => c.risk === 'Low').length}</div><div className="text-xs text-slate-400">Low Risk</div></div>
                          <div className="text-center p-3 bg-red-500/10 rounded-lg border border-transparent hover:border-red-500/50"><div className="text-2xl font-bold text-red-500">{cases.filter(c => c.risk === 'High').length}</div><div className="text-xs text-slate-400">High Risk</div></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Reports Tab */}
                  {activeTab === 'reports' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Reports & Analytics</h3>
                      <div className="glass-card p-6 rounded-2xl mb-6">
                        <div className="flex items-center gap-3 mb-6"><div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal text-2xl">assessment</span></div><div><h3 className="text-2xl font-display font-bold text-white">Generate Reports</h3><p className="text-sm text-slate-400">Create comprehensive reports for cases</p></div></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="p-4 rounded-xl bg-deep-navy/50 border border-white/10 hover:border-accent-teal/30"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-accent-teal/20 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">description</span></div><h4 className="font-bold text-white">Individual Case Report</h4></div><p className="text-sm text-slate-400 mb-4">Generate detailed report for a specific patient case including AI analysis and progress tracking.</p><select className="w-full bg-deep-navy border border-white/10 rounded-lg px-4 py-2 text-white text-sm mb-4"><option>Select a case</option>{cases.map(c => <option key={c.id}>{c.name} ({c.caseNo})</option>)}</select><button className="w-full py-3 bg-accent-teal/20 text-accent-teal font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-accent-teal/30"><span className="material-symbols-outlined text-sm">download</span> Generate Report</button></div>
                          <div className="p-4 rounded-xl bg-deep-navy/50 border border-white/10 hover:border-accent-teal/30"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-accent-blue/20 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">summarize</span></div><h4 className="font-bold text-white">Comprehensive Summary</h4></div><p className="text-sm text-slate-400 mb-4">Generate a complete report for all cases with statistics, trends, and AI performance analysis.</p><div className="space-y-3 mb-4"><div className="flex items-center gap-2"><input type="checkbox" id="includeCharts" className="rounded border-white/20 bg-deep-navy"/><label htmlFor="includeCharts" className="text-sm text-slate-300">Include charts and graphs</label></div><div className="flex items-center gap-2"><input type="checkbox" id="includeAI" className="rounded border-white/20 bg-deep-navy" defaultChecked/><label htmlFor="includeAI" className="text-sm text-slate-300">Include AI predictions</label></div><div className="flex items-center gap-2"><input type="checkbox" id="exportPDF" className="rounded border-white/20 bg-deep-navy" defaultChecked/><label htmlFor="exportPDF" className="text-sm text-slate-300">Export as PDF</label></div></div><button onClick={handlePrintAll} className="w-full py-3 bg-accent-blue/20 text-accent-blue font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-accent-blue/30"><span className="material-symbols-outlined text-sm">print</span> Generate All Reports</button></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Activity Tab */}
                  {activeTab === 'activity' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3"><div className="w-8 h-8 bg-accent-teal/20 rounded-full flex items-center justify-center mt-1"><span className="material-symbols-outlined text-accent-teal text-sm">lab_profile</span></div><div className="flex-1"><p className="text-white">Performed new scan for patient Sarah Abdullah</p><p className="text-sm text-slate-400">Today • 10:30 AM</p></div></div>
                        <div className="flex items-start gap-3"><div className="w-8 h-8 bg-accent-blue/20 rounded-full flex items-center justify-center mt-1"><span className="material-symbols-outlined text-accent-blue text-sm">update</span></div><div className="flex-1"><p className="text-white">Updated AI model to version 2.1.4</p><p className="text-sm text-slate-400">Yesterday • 03:15 PM</p></div></div>
                        <div className="flex items-start gap-3"><div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center mt-1"><span className="material-symbols-outlined text-green-500 text-sm">verified</span></div><div className="flex-1"><p className="text-white">Account verification completed successfully</p><p className="text-sm text-slate-400">Nov 5, 2024 • 09:00 AM</p></div></div>
                        <div className="flex items-start gap-3"><div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center mt-1"><span className="material-symbols-outlined text-yellow-500 text-sm">warning</span></div><div className="flex-1"><p className="text-white">Alert: Mohamed Khalid's scan showed medium risk results</p><p className="text-sm text-slate-400">Nov 3, 2024 • 02:30 PM</p></div></div>
                      </div>
                      <div className="mt-6 pt-6 border-t border-white/10 text-center"><Link to="/activity-log" className="text-sm text-accent-teal hover:text-accent-teal/80 flex items-center justify-center gap-1">View Full Activity Log <span className="material-symbols-outlined text-sm">history</span></Link></div>
                    </div>
                  )}

                  {/* Settings Tab */}
                  {activeTab === 'settings' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Account Settings</h3>
                      <div className="mb-8"><div className="flex items-center gap-3 mb-4"><div className="w-8 h-8 bg-accent-blue/20 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue text-sm">lock</span></div><h4 className="font-bold text-white">Security</h4></div><div className="space-y-4"><div className="flex items-center justify-between p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div><p className="text-white font-medium">Change Password</p><p className="text-xs text-slate-400">Last changed 30 days ago</p></div><button className="text-sm text-accent-teal hover:text-accent-teal/80 font-medium">Update</button></div><div className="flex items-center justify-between p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div><p className="text-white font-medium">Two-Factor Authentication</p><p className="text-xs text-slate-400">Add extra security to your account</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer" defaultChecked/><div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-teal"></div></label></div></div></div>
                      <div className="mb-8"><div className="flex items-center gap-3 mb-4"><div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center"><span className="material-symbols-outlined text-yellow-500 text-sm">notifications</span></div><h4 className="font-bold text-white">Notifications</h4></div><div className="space-y-3"><div className="flex items-center justify-between p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div><p className="text-white text-sm">Email Notifications</p><p className="text-xs text-slate-400">Receive updates about your cases</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer" defaultChecked/><div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-teal"></div></label></div><div className="flex items-center justify-between p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div><p className="text-white text-sm">High Risk Alerts</p><p className="text-xs text-slate-400">Get notified for high-risk predictions</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer" defaultChecked/><div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-teal"></div></label></div><div className="flex items-center justify-between p-4 bg-deep-navy/50 rounded-xl border border-white/5"><div><p className="text-white text-sm">Research Updates</p><p className="text-xs text-slate-400">Stay informed about new AI model releases</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer"/><div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-teal"></div></label></div></div></div>
                      <div className="flex flex-col sm:flex-row gap-4"><button className="flex-1 py-3 bg-accent-teal/20 text-accent-teal font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-accent-teal/30"><span className="material-symbols-outlined text-sm">save</span> Save Changes</button><button className="py-3 px-6 bg-red-500/10 text-red-400 font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-red-500/20 border border-red-500/20"><span className="material-symbols-outlined text-sm">logout</span> Sign Out</button></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Print Modal */}
      {printModalOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10 flex justify-between items-center"><h3 className="text-xl font-bold text-white">Print Preview</h3><button onClick={() => setPrintModalOpen(false)} className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">close</span></button></div>
            <div className="p-6 bg-white text-black" dangerouslySetInnerHTML={{ __html: printContent }} />
            <div className="p-6 border-t border-white/10 flex justify-end gap-4"><button onClick={() => setPrintModalOpen(false)} className="px-6 py-2 bg-white/5 text-white rounded-lg hover:bg-white/10">Cancel</button><button onClick={() => { const win = window.open(); win.document.write(printContent); win.document.close(); win.print(); }} className="px-6 py-2 bg-accent-teal text-deep-navy font-bold rounded-lg hover:bg-accent-teal/90"><span className="material-symbols-outlined align-middle mr-2">print</span> Print Now</button></div>
          </div>
        </div>
      )}

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      <Footer />
    </>
  );
};

export default ProfilePage;