import React, { useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';

const AdminCasesPage = () => {
  const [casesData, setCasesData] = useState([
    { id: "LC-2024-001", patientName: "Sarah Abdullah", age: 42, disease: "hepb", diseaseText: "Hepatitis B", riskLevel: "low", aiPrediction: 22, progress: 65, status: "active", lastUpdated: "2 days ago" },
    { id: "LC-2024-002", patientName: "Mohamed Khalid", age: 58, disease: "hepc", diseaseText: "Hepatitis C", riskLevel: "medium", aiPrediction: 58, progress: 42, status: "active", lastUpdated: "4 days ago" },
    { id: "LC-2024-003", patientName: "Fatima Ali", age: 65, disease: "cirrhosis", diseaseText: "Liver Cirrhosis", riskLevel: "high", aiPrediction: 82, progress: 28, status: "active", lastUpdated: "9 days ago" },
    { id: "LC-2024-004", patientName: "Omar Hassan", age: 48, disease: "hepb", diseaseText: "Hepatitis B", riskLevel: "low", aiPrediction: 18, progress: 89, status: "resolved", lastUpdated: "1 week ago" },
    { id: "LC-2024-005", patientName: "Aisha Mahmoud", age: 35, disease: "hepc", diseaseText: "Hepatitis C", riskLevel: "medium", aiPrediction: 47, progress: 56, status: "active", lastUpdated: "Yesterday" },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterDisease, setFilterDisease] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCase, setNewCase] = useState({ patientName: '', age: '', gender: 'male', disease: 'hepb', alt: '', ast: '', bilirubin: '', albumin: '' });

  const filteredCases = casesData.filter(c => {
    if (searchTerm && !c.patientName.toLowerCase().includes(searchTerm.toLowerCase()) && !c.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filterRisk !== 'all' && c.riskLevel !== filterRisk) return false;
    if (filterDisease !== 'all' && c.disease !== filterDisease) return false;
    if (filterStatus !== 'all' && c.status !== filterStatus) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredCases.length / rowsPerPage);
  const paginatedCases = filteredCases.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalCases = casesData.length;
  const highRisk = casesData.filter(c => c.riskLevel === 'high').length;
  const newToday = Math.floor(totalCases * 0.05);
  const hepbCount = casesData.filter(c => c.disease === 'hepb').length;
  const hepcCount = casesData.filter(c => c.disease === 'hepc').length;
  const cirrhosisCount = casesData.filter(c => c.disease === 'cirrhosis').length;

  const calculateRisk = (alt, ast, bilirubin) => {
    let score = 0;
    if (alt > 100) score += 3; else if (alt > 50) score += 2; else if (alt > 30) score += 1;
    if (ast > 100) score += 3; else if (ast > 50) score += 2; else if (ast > 30) score += 1;
    if (bilirubin > 3.0) score += 3; else if (bilirubin > 1.5) score += 2; else if (bilirubin > 0.8) score += 1;
    if (score >= 6) return 'high';
    if (score >= 3) return 'medium';
    return 'low';
  };

  const handleAddCase = (e) => {
    e.preventDefault();
    const alt = parseFloat(newCase.alt);
    const ast = parseFloat(newCase.ast);
    const bilirubin = parseFloat(newCase.bilirubin);
    const risk = calculateRisk(alt, ast, bilirubin);
    const diseaseMap = { hepb: 'Hepatitis B', hepc: 'Hepatitis C', cirrhosis: 'Liver Cirrhosis' };
    const newId = `LC-2024-${String(casesData.length + 1).padStart(3, '0')}`;
    const caseObj = {
      id: newId,
      patientName: newCase.patientName,
      age: parseInt(newCase.age),
      disease: newCase.disease,
      diseaseText: diseaseMap[newCase.disease],
      riskLevel: risk,
      aiPrediction: Math.floor(Math.random() * 100),
      progress: 0,
      status: 'active',
      lastUpdated: 'Just now',
    };
    setCasesData([caseObj, ...casesData]);
    setShowAddModal(false);
    setNewCase({ patientName: '', age: '', gender: 'male', disease: 'hepb', alt: '', ast: '', bilirubin: '', albumin: '' });
  };

  const getRiskBadge = (risk) => {
    if (risk === 'high') return 'bg-danger/10 text-danger';
    if (risk === 'medium') return 'bg-warning/10 text-warning';
    return 'bg-success/10 text-success';
  };
  const getDiseaseBadge = (disease) => {
    if (disease === 'hepb') return 'bg-blue-500/10 text-blue-400';
    if (disease === 'hepc') return 'bg-purple-500/10 text-purple-400';
    return 'bg-orange-500/10 text-orange-400';
  };

  return (
    <main className="pt-24 pl-24 lg:pl-72 pr-6 pb-6">
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div><h1 className="text-3xl font-display font-bold text-white mb-2">Cases Management</h1><p className="text-slate-400">Manage, track, and analyze all patient cases with AI insights</p></div>
          <div className="flex items-center gap-3"><div className="relative"><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search cases..." className="pl-10 pr-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white" /><span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"><span className="material-symbols-outlined text-sm">search</span></span></div><button className="px-4 py-2 bg-accent-teal text-deep-navy font-bold rounded-xl flex items-center gap-2"><span className="material-symbols-outlined text-sm">psychology</span> AI Analysis</button></div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">Total Cases</p><h3 className="text-3xl font-bold text-white mt-2">{totalCases}</h3></div><div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">folder</span></div></div><div className="mt-4"><div className="flex justify-between text-sm text-slate-400 mb-1"><span>Active Cases</span><span className="font-bold text-accent-teal">{casesData.filter(c => c.status === 'active').length}</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-accent-teal rounded-full" style={{width: '50%'}}></div></div></div></div>
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">High Risk Cases</p><h3 className="text-3xl font-bold text-white mt-2">{highRisk}</h3></div><div className="w-12 h-12 rounded-xl bg-danger/10 flex items-center justify-center"><span className="material-symbols-outlined text-danger">warning</span></div></div><div className="mt-4"><div className="flex justify-between text-sm text-slate-400 mb-1"><span>Require Attention</span><span className="font-bold text-danger">142</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-danger rounded-full" style={{width: '17%'}}></div></div></div></div>
          <div className="glass-card p-6 rounded-2xl neon-border"><div className="flex justify-between items-start mb-4"><div><p className="text-sm text-slate-400">New Today</p><h3 className="text-3xl font-bold text-white mt-2">{newToday}</h3></div><div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center"><span className="material-symbols-outlined text-success">add_circle</span></div></div><div className="flex items-center gap-2"><span className="text-sm text-success flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span> +8.3%</span><span className="text-sm text-slate-400">vs yesterday</span></div></div>
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">AI Prediction Accuracy</p><h3 className="text-3xl font-bold text-white mt-2">87.4%</h3></div><div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">psychology</span></div></div><button className="mt-4 w-full py-2 bg-accent-blue/10 text-accent-blue rounded-xl text-sm">View Details</button></div>
        </div>
      </div>

      {/* Disease Distribution & Quick Actions */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl lg:col-span-2">
            <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Disease Distribution</h3><div className="text-xs px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-full">Real-time</div></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-blue-400 mb-1">{hepbCount}</div><div className="text-sm text-slate-400">Hepatitis B</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full">-3% this week</span></div></div>
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-purple-400 mb-1">{hepcCount}</div><div className="text-sm text-slate-400">Hepatitis C</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-full">+7% this week</span></div></div>
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-orange-400 mb-1">{cirrhosisCount}</div><div className="text-sm text-slate-400">Liver Cirrhosis</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-orange-500/10 text-orange-400 rounded-full">+2% this week</span></div></div>
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl neon-border">
            <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Quick Actions</h3><span className="material-symbols-outlined text-accent-teal">bolt</span></div>
            <div className="space-y-3"><button className="w-full p-3 bg-accent-teal/10 text-accent-teal rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">add_circle</span> Import Cases</span><span className="material-symbols-outlined text-sm">chevron_right</span></button><button className="w-full p-3 bg-success/10 text-success rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">monitoring</span> Run AI Analysis</span><span className="material-symbols-outlined text-sm">chevron_right</span></button><button className="w-full p-3 bg-warning/10 text-warning rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">warning</span> Review High Risk</span><span className="material-symbols-outlined text-sm">chevron_right</span></button></div>
            <div className="mt-6 p-4 rounded-xl bg-deep-navy/50"><p className="text-sm"><span className="font-bold text-accent-teal">Tip:</span> Use AI analysis to identify patterns and predict outcomes</p></div>
            <button onClick={() => setShowAddModal(true)} className="mt-4 w-full p-3 bg-white/10 text-white rounded-xl flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">add</span> New Case</button>
          </div>
        </div>
      </div>

      {/* Cases Table */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div><h3 className="text-xl font-bold text-white mb-1">Recent Cases</h3><p className="text-sm text-slate-400">Showing {paginatedCases.length} of {filteredCases.length} cases</p></div>
            <div className="flex items-center gap-3"><select value={filterRisk} onChange={(e) => setFilterRisk(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="all">All Risk</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select><select value={filterDisease} onChange={(e) => setFilterDisease(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="all">All Diseases</option><option value="hepb">Hepatitis B</option><option value="hepc">Hepatitis C</option><option value="cirrhosis">Cirrhosis</option></select><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="all">All Status</option><option value="active">Active</option><option value="resolved">Resolved</option></select></div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr><th className="text-left p-4 text-sm font-medium text-slate-400">Case ID</th><th>Patient</th><th>Disease</th><th>Risk</th><th>AI Prediction</th><th>Progress</th><th>Status</th><th>Last Updated</th><th>Actions</th></tr></thead>
              <tbody>
                {paginatedCases.map(c => (
                  <tr key={c.id} className="border-b border-white/10 hover:bg-white/5">
                    <td className="p-4"><div className="font-bold text-white">{c.id}</div><div className="text-xs text-slate-400">Age: {c.age}</div></td>
                    <td className="font-medium text-white p-4">{c.patientName}</td>
                    <td className="p-4"><span className={`px-2 py-1 rounded text-xs ${getDiseaseBadge(c.disease)}`}>{c.diseaseText}</span></td>
                    <td className="p-4"><span className={`risk-badge px-3 py-1 rounded-full text-xs font-medium ${getRiskBadge(c.riskLevel)}`}>{c.riskLevel === 'high' ? 'High Risk' : c.riskLevel === 'medium' ? 'Medium Risk' : 'Low Risk'}</span></td>
                    <td className="p-4"><div className="flex items-center gap-2"><span className={`font-bold ${c.aiPrediction > 70 ? 'text-danger' : c.aiPrediction > 30 ? 'text-warning' : 'text-success'}`}>{c.aiPrediction}%</span><div className="h-2 w-16 bg-deep-navy rounded-full"><div className={`h-full rounded-full ${c.aiPrediction > 70 ? 'bg-danger' : c.aiPrediction > 30 ? 'bg-warning' : 'bg-success'}`} style={{width: `${c.aiPrediction}%`}}></div></div></div></td>
                    <td className="p-4"><div className="flex items-center gap-2"><span className="font-bold text-white">{c.progress}%</span><div className="h-2 w-20 bg-deep-navy rounded-full"><div className="h-full bg-accent-teal rounded-full" style={{width: `${c.progress}%`}}></div></div></div></td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${c.status === 'active' ? 'bg-accent-teal/10 text-accent-teal' : 'bg-success/10 text-success'}`}>{c.status}</span></td>
                    <td className="text-slate-400 p-4">{c.lastUpdated}</td>
                    <td className="p-4"><div className="flex items-center gap-2"><button className="text-accent-teal"><span className="material-symbols-outlined text-sm">visibility</span></button><button className="text-accent-blue"><span className="material-symbols-outlined text-sm">psychology</span></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 border-t border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-3"><select value={rowsPerPage} onChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setCurrentPage(1); }} className="px-3 py-1 bg-deep-navy/50 border border-white/10 rounded-lg text-white"><option value="10">10</option><option value="25">25</option><option value="50">50</option></select><span className="text-sm text-slate-400">Rows per page</span></div>
            <div className="flex items-center gap-2"><button onClick={() => setCurrentPage(prev => Math.max(1, prev-1))} disabled={currentPage === 1} className="p-2 text-slate-400 hover:text-white disabled:opacity-50"><span className="material-symbols-outlined">chevron_left</span></button><span className="text-sm text-white">{currentPage}</span><span className="text-sm text-slate-400">of</span><span className="text-sm text-slate-400">{totalPages}</span><button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev+1))} disabled={currentPage === totalPages} className="p-2 text-slate-400 hover:text-white"><span className="material-symbols-outlined">chevron_right</span></button></div>
          </div>
        </div>
      </div>

      {/* Add Case Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10 flex justify-between items-center"><h3 className="text-xl font-bold text-white">Add New Case</h3><button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">close</span></button></div>
            <form onSubmit={handleAddCase} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Patient Name</label><input type="text" value={newCase.patientName} onChange={(e) => setNewCase({...newCase, patientName: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Age</label><input type="number" value={newCase.age} onChange={(e) => setNewCase({...newCase, age: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Primary Disease</label><select value={newCase.disease} onChange={(e) => setNewCase({...newCase, disease: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="hepb">Hepatitis B</option><option value="hepc">Hepatitis C</option><option value="cirrhosis">Liver Cirrhosis</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">ALT Level (U/L)</label><input type="number" step="0.1" value={newCase.alt} onChange={(e) => setNewCase({...newCase, alt: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">AST Level (U/L)</label><input type="number" step="0.1" value={newCase.ast} onChange={(e) => setNewCase({...newCase, ast: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Bilirubin (mg/dL)</label><input type="number" step="0.01" value={newCase.bilirubin} onChange={(e) => setNewCase({...newCase, bilirubin: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
              </div>
              <div className="flex justify-end gap-4"><button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-3 bg-white/5 text-white rounded-xl">Cancel</button><button type="submit" className="px-6 py-3 bg-accent-teal text-deep-navy font-bold rounded-xl">Add Case & Run AI Analysis</button></div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminCasesPage;