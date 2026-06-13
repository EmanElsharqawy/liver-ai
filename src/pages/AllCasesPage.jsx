import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const AllCasesPage = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const cases = [
    { id: 1, name: 'Ahmed Mohamed', caseNo: 'LC-2024-001', risk: 'Moderate', riskValue: 56, lastCheck: '2 days ago' },
    { id: 2, name: 'Sara Ahmed', caseNo: 'LC-2024-002', risk: 'Moderate', riskValue: 35, lastCheck: '4 days ago' },
    { id: 3, name: 'Fatima Ali', caseNo: 'LC-2024-003', risk: 'High', riskValue: 82, lastCheck: '9 days ago' },
    { id: 4, name: 'Omar Hassan', caseNo: 'LC-2024-004', risk: 'Low', riskValue: 18, lastCheck: '1 week ago' },
    { id: 5, name: 'Youssef Ibrahim', caseNo: 'LC-2024-005', risk: 'Low', riskValue: 12, lastCheck: '2 weeks ago' },
    { id: 6, name: 'Layla Mahmoud', caseNo: 'LC-2024-006', risk: 'Low', riskValue: 25, lastCheck: '3 weeks ago' },
  ];

  const getRiskColor = (risk) => {
    if (risk === 'Low') return 'green-500';
    if (risk === 'Moderate') return 'yellow-500';
    return 'red-500';
  };

  const filteredCases = cases.filter(c => {
    if (filter !== 'All' && c.risk !== filter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.caseNo.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <>
    <Navbar />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10"></div>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link to="/profile" className="hover:text-accent-teal transition-colors">Profile</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-white font-medium">All Cases</span>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div><h1 className="text-3xl font-display font-bold text-white mb-2">All Patient Cases</h1><p className="text-slate-400 text-sm">{filteredCases.length} total cases • {cases.filter(c => c.risk !== 'Low').length} active</p></div>
            <div className="flex gap-3">
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal">
                <option>All</option><option>Low</option><option>Moderate</option><option>High</option>
              </select>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search cases..." className="pl-9 pr-4 py-2 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-teal w-48"/>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {filteredCases.map(c => (
              <Link key={c.id} to={`/case-details/${c.id}`} className="block p-5 glass-card rounded-xl hover:border-accent-teal/40 transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex items-center gap-4"><div className="w-12 h-12 bg-accent-teal/20 rounded-full flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">person</span></div><div><h3 className="font-bold text-white">{c.name}</h3><p className="text-xs text-slate-400">{c.caseNo} • Last check: {c.lastCheck}</p></div></div>
                  <div className="flex items-center gap-4"><div className="text-right hidden md:block"><div className="text-sm font-bold text-${getRiskColor(c.risk)}">{c.riskValue}%</div><div className="text-xs text-slate-400">Risk</div></div><span className={`px-3 py-1 bg-${getRiskColor(c.risk)}/20 text-${getRiskColor(c.risk)} text-xs rounded-full font-bold`}>{c.risk}</span><span className="material-symbols-outlined text-slate-400">chevron_right</span></div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination (static) */}
          <div className="flex items-center justify-center gap-2">
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
            <button className="w-10 h-10 rounded-lg bg-accent-teal/20 border border-accent-teal/50 flex items-center justify-center text-accent-teal font-bold text-sm">1</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 text-sm">2</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40 text-sm">3</button>
            <button className="w-10 h-10 rounded-lg bg-deep-navy/50 border border-white/10 flex items-center justify-center text-slate-400 hover:border-accent-teal/40"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AllCasesPage;