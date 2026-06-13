// src/pages/ActivityLogPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const ActivityLogPage = () => {
  const [filter, setFilter] = useState('All Activities');

  return (
    <>
      {/* Background Orbs */}
      <Navbar />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10"></div>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link to="/profile" className="hover:text-accent-teal transition-colors">Profile</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-white font-medium">Activity Log</span>
          </div>

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">Activity Log</h1>
              <p className="text-slate-400 text-sm">Your complete history of actions and predictions</p>
            </div>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal"
            >
              <option>All Activities</option>
              <option>Predictions</option>
              <option>Case Updates</option>
              <option>Account</option>
            </select>
          </div>

          {/* Today's Activities */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-accent-teal uppercase tracking-wider mb-4">Today — April 7, 2026</h3>
            <div className="space-y-3">
              <div className="p-4 glass-card rounded-xl hover:border-accent-teal/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-teal text-sm">science</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Ran prediction for Ahmed Mohamed</p>
                  <p className="text-slate-400 text-xs mt-1">Result: Moderate Risk (56%) — Hepatitis B suspected</p>
                  <p className="text-slate-500 text-xs mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="p-4 glass-card rounded-xl hover:border-accent-blue/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-blue text-sm">upload_file</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Uploaded lab report for Ahmed Mohamed</p>
                  <p className="text-slate-400 text-xs mt-1">File: lab_results_april.pdf (2.1 MB)</p>
                  <p className="text-slate-500 text-xs mt-1">3 hours ago</p>
                </div>
              </div>
              <div className="p-4 glass-card rounded-xl hover:border-accent-teal/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-teal text-sm">login</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Signed in to LiverCare AI</p>
                  <p className="text-slate-400 text-xs mt-1">IP: 192.168.1.*** • Chrome on Windows</p>
                  <p className="text-slate-500 text-xs mt-1">5 hours ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Yesterday's Activities */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-accent-blue uppercase tracking-wider mb-4">Yesterday — April 6, 2026</h3>
            <div className="space-y-3">
              <div className="p-4 glass-card rounded-xl hover:border-accent-teal/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-yellow-500 text-sm">edit</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Updated profile information</p>
                  <p className="text-slate-400 text-xs mt-1">Changed specialization and hospital name</p>
                  <p className="text-slate-500 text-xs mt-1">Yesterday at 6:30 PM</p>
                </div>
              </div>
              <div className="p-4 glass-card rounded-xl hover:border-accent-blue/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-green-500 text-sm">person_add</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Added new case: Layla Mahmoud</p>
                  <p className="text-slate-400 text-xs mt-1">Case #LC-2024-006 created</p>
                  <p className="text-slate-500 text-xs mt-1">Yesterday at 2:15 PM</p>
                </div>
              </div>
              <div className="p-4 glass-card rounded-xl hover:border-accent-teal/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-teal text-sm">science</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Ran prediction for Fatima Ali</p>
                  <p className="text-slate-400 text-xs mt-1">Result: High Risk (82%) — Cirrhosis indicators detected</p>
                  <p className="text-slate-500 text-xs mt-1">Yesterday at 11:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Last Week Activities */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Last Week</h3>
            <div className="space-y-3">
              <div className="p-4 glass-card rounded-xl hover:border-accent-teal/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-teal text-sm">science</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Ran prediction for Sara Ahmed</p>
                  <p className="text-slate-400 text-xs mt-1">Result: Moderate Risk (35%)</p>
                  <p className="text-slate-500 text-xs mt-1">April 3, 2026</p>
                </div>
              </div>
              <div className="p-4 glass-card rounded-xl hover:border-accent-blue/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-blue text-sm">print</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Printed report for Omar Hassan</p>
                  <p className="text-slate-400 text-xs mt-1">Case #LC-2024-004 report generated</p>
                  <p className="text-slate-500 text-xs mt-1">April 2, 2026</p>
                </div>
              </div>
              <div className="p-4 glass-card rounded-xl hover:border-accent-teal/30 transition-colors duration-300 flex items-start gap-4">
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-red-400 text-sm">security</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Password changed</p>
                  <p className="text-slate-400 text-xs mt-1">Account security updated successfully</p>
                  <p className="text-slate-500 text-xs mt-1">April 1, 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2">
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-10 h-10 rounded-lg bg-accent-teal/20 border border-accent-teal/50 flex items-center justify-center text-accent-teal font-bold text-sm">1</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 transition-colors text-sm">2</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 transition-colors text-sm">3</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 transition-colors text-sm">4</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ActivityLogPage;