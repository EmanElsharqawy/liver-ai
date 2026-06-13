import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title, Filler } from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title, Filler);

const AdminReportsPage = () => {
  const [reportsData, setReportsData] = useState([
    { id: "REP-2024-001", name: "Weekly Clinical Summary", type: "clinical", generatedBy: "AI System", size: "2.4 MB", status: "completed", generatedOn: "Today, 10:30 AM", format: "pdf", aiGenerated: true },
    { id: "REP-2024-002", name: "Monthly Analytics Report", type: "analytics", generatedBy: "Dr. Ahmed Mohamed", size: "4.8 MB", status: "completed", generatedOn: "Yesterday, 3:15 PM", format: "excel", aiGenerated: false },
    { id: "REP-2024-003", name: "Hepatitis C Research Data", type: "research", generatedBy: "AI System", size: "8.2 MB", status: "processing", generatedOn: "Today, 9:45 AM", format: "csv", aiGenerated: true },
    { id: "REP-2024-004", name: "System Audit Log", type: "audit", generatedBy: "Admin User", size: "1.2 MB", status: "completed", generatedOn: "2 days ago", format: "pdf", aiGenerated: false },
    { id: "REP-2024-005", name: "AI Performance Analysis", type: "analytics", generatedBy: "AI System", size: "3.6 MB", status: "completed", generatedOn: "3 days ago", format: "html", aiGenerated: true },
    { id: "REP-2024-006", name: "Risk Assessment Report", type: "clinical", generatedBy: "Dr. Sarah Chen", size: "2.1 MB", status: "pending", generatedOn: "Scheduled for today", format: "pdf", aiGenerated: false },
    { id: "REP-2024-007", name: "Patient Trends Analysis", type: "analytics", generatedBy: "AI System", size: "5.4 MB", status: "completed", generatedOn: "4 days ago", format: "excel", aiGenerated: true },
    { id: "REP-2024-008", name: "Research Paper Dataset", type: "research", generatedBy: "AI System", size: "12.8 MB", status: "processing", generatedOn: "Today, 8:20 AM", format: "json", aiGenerated: true },
    { id: "REP-2024-009", name: "Compliance Audit", type: "audit", generatedBy: "Admin User", size: "1.8 MB", status: "completed", generatedOn: "1 week ago", format: "pdf", aiGenerated: false },
    { id: "REP-2024-010", name: "Real-time Dashboard Data", type: "analytics", generatedBy: "AI System", size: "3.2 MB", status: "completed", generatedOn: "Today, 11:15 AM", format: "csv", aiGenerated: true },
  ]);

  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPeriod, setFilterPeriod] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newReportName, setNewReportName] = useState('');
  const [newReportType, setNewReportType] = useState('clinical');
  const [aiLevel, setAiLevel] = useState(75);

  // حساب الإحصائيات
  const totalReports = reportsData.length;
  const clinicalReports = reportsData.filter(r => r.type === 'clinical').length;
  const analyticsReports = reportsData.filter(r => r.type === 'analytics').length;
  const researchReports = reportsData.filter(r => r.type === 'research').length;
  const auditReports = reportsData.filter(r => r.type === 'audit').length;
  const aiReports = reportsData.filter(r => r.aiGenerated).length;
  const scheduledReports = reportsData.filter(r => r.status === 'pending').length;
  const storageUsed = (totalReports * 3.4).toFixed(1);
  const storagePercent = Math.round((storageUsed / 10) * 100);

  // تصفية البيانات
  const filteredReports = reportsData.filter(report => {
    if (searchTerm && !report.name.toLowerCase().includes(searchTerm.toLowerCase()) && !report.id.toLowerCase().includes(searchTerm.toLowerCase()))
      return false;
    if (filterType !== 'all' && report.type !== filterType) return false;
    if (filterStatus !== 'all' && report.status !== filterStatus) return false;
    if (filterPeriod === 'today' && !report.generatedOn.includes('Today')) return false;
    if (filterPeriod === 'week' && !(report.generatedOn.includes('Today') || report.generatedOn.includes('Yesterday') || (report.generatedOn.includes('days ago') && parseInt(report.generatedOn) <= 7))) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredReports.length / rowsPerPage);
  const paginatedReports = filteredReports.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  // إضافة تقرير جديد
  const handleCreateReport = (e) => {
    e.preventDefault();
    const newReport = {
      id: `REP-2024-${String(reportsData.length + 1).padStart(3, '0')}`,
      name: newReportName,
      type: newReportType,
      generatedBy: "AI System",
      size: `${(Math.random() * 10 + 1).toFixed(1)} MB`,
      status: "processing",
      generatedOn: "Processing...",
      format: "pdf",
      aiGenerated: true,
    };
    setReportsData([newReport, ...reportsData]);
    setShowCreateModal(false);
    setNewReportName('');
    // محاكاة انتهاء المعالجة بعد 3 ثوانٍ
    setTimeout(() => {
      setReportsData(prev => prev.map(r => r.id === newReport.id ? { ...r, status: 'completed', generatedOn: 'Just now' } : r));
    }, 3000);
  };

  // بيانات الرسم البياني لتوزيع التقارير
  const reportsChartData = {
    labels: ['Clinical', 'Analytics', 'Research', 'Audit'],
    datasets: [{
      data: [clinicalReports, analyticsReports, researchReports, auditReports],
      backgroundColor: ['rgba(20,184,166,0.8)', 'rgba(59,130,246,0.8)', 'rgba(139,92,246,0.8)', 'rgba(245,158,11,0.8)'],
      borderColor: ['rgb(20,184,166)', 'rgb(59,130,246)', 'rgb(139,92,246)', 'rgb(245,158,11)'],
      borderWidth: 1,
    }],
  };
  const doughnutOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }, cutout: '70%' };

  // بيانات اتجاهات التوليد
  const generationData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      { label: 'AI Generated', data: [24, 28, 32, 30, 35, 28, 32], borderColor: '#14B8A6', backgroundColor: 'rgba(20,184,166,0.1)', borderWidth: 2, fill: true, tension: 0.4 },
      { label: 'Manual', data: [12, 10, 14, 12, 15, 8, 10], borderColor: '#3B82F6', backgroundColor: 'rgba(59,130,246,0.1)', borderWidth: 2, fill: true, tension: 0.4 },
    ],
  };
  const lineOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } }, x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } } } };

  return (
    <main className="pt-24 pl-24 lg:pl-72 pr-6 pb-6">
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div><h1 className="text-3xl font-display font-bold text-white mb-2">Reports & Analytics</h1><p className="text-slate-400">Generate, manage, and analyze comprehensive reports with AI insights</p></div>
          <div className="flex items-center gap-3">
            <div className="relative"><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search reports..." className="pl-10 pr-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-accent-teal" /><span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"><span className="material-symbols-outlined text-sm">search</span></span></div>
            <button onClick={() => alert('Export all reports')} className="px-4 py-2 bg-accent-teal/10 text-accent-teal rounded-xl flex items-center gap-2 hover:bg-accent-teal/20"><span className="material-symbols-outlined text-sm">download</span> Export All</button>
          </div>
        </div>
      </div>

      {/* إحصائيات سريعة */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">Total Reports</p><h3 className="text-3xl font-bold text-white mt-2">{totalReports}</h3></div><div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">summarize</span></div></div><div className="mt-4"><div className="flex justify-between text-sm text-slate-400 mb-1"><span>This Month</span><span className="font-bold text-accent-teal">142</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-accent-teal rounded-full" style={{width: '45%'}}></div></div></div></div>
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">Scheduled</p><h3 className="text-3xl font-bold text-white mt-2">{scheduledReports}</h3></div><div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center"><span className="material-symbols-outlined text-warning">schedule</span></div></div><button onClick={() => setFilterStatus('pending')} className="mt-4 w-full py-2 bg-warning/10 text-warning rounded-xl text-sm hover:bg-warning/20">View Schedule</button></div>
          <div className="glass-card p-6 rounded-2xl neon-border"><div className="flex justify-between items-start mb-4"><div><p className="text-sm text-slate-400">AI Generated</p><h3 className="text-3xl font-bold text-white mt-2">{aiReports}</h3></div><div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">psychology</span></div></div><div className="flex items-center gap-2"><span className="text-sm text-success flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span>+71.5%</span><span className="text-sm text-slate-400">of all reports</span></div></div>
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">Storage Used</p><h3 className="text-3xl font-bold text-white mt-2">{storageUsed} GB</h3></div><div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center"><span className="material-symbols-outlined text-info">database</span></div></div><div className="mt-4"><div className="flex justify-between text-sm text-slate-400 mb-1"><span>Total: 10 GB</span><span className="font-bold text-info">{storagePercent}%</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-info rounded-full" style={{width: `${storagePercent}%`}}></div></div></div></div>
        </div>
      </div>

      {/* توزيع أنواع التقارير وإنشاء سريع */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl lg:col-span-2">
            <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Report Types Distribution</h3><div className="text-xs px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-full">Last 30 days</div></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-accent-teal mb-1">{clinicalReports}</div><div className="text-sm text-slate-400">Clinical</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-accent-teal/10 text-accent-teal rounded-full">+12%</span></div></div>
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-accent-blue mb-1">{analyticsReports}</div><div className="text-sm text-slate-400">Analytics</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-accent-blue/10 text-accent-blue rounded-full">+24%</span></div></div>
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-purple-400 mb-1">{researchReports}</div><div className="text-sm text-slate-400">Research</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-full">+8%</span></div></div>
              <div className="p-4 rounded-xl bg-deep-navy/50 text-center"><div className="text-2xl font-bold text-warning mb-1">{auditReports}</div><div className="text-sm text-slate-400">Audit</div><div className="mt-2"><span className="text-xs px-2 py-1 bg-warning/10 text-warning rounded-full">+5%</span></div></div>
            </div>
            <div className="chart-container h-[250px]"><Doughnut data={reportsChartData} options={doughnutOptions} /></div>
          </div>
          <div className="glass-card p-6 rounded-2xl neon-border"><div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Quick Generate</h3><span className="material-symbols-outlined text-accent-teal">bolt</span></div>
            <div className="space-y-3">
              <button className="w-full p-3 bg-accent-teal/10 text-accent-teal rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">summarize</span>Weekly Summary</span><span className="material-symbols-outlined text-sm">chevron_right</span></button>
              <button className="w-full p-3 bg-accent-blue/10 text-accent-blue rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">calendar_month</span>Monthly Analytics</span><span className="material-symbols-outlined text-sm">chevron_right</span></button>
              <button className="w-full p-3 bg-success/10 text-success rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">psychology</span>AI Insights Report</span><span className="material-symbols-outlined text-sm">chevron_right</span></button>
              <button className="w-full p-3 bg-warning/10 text-warning rounded-xl flex items-center justify-between"><span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">warning</span>Risk Assessment</span><span className="material-symbols-outlined text-sm">chevron_right</span></button>
            </div>
            <div className="mt-6 p-4 rounded-xl bg-deep-navy/50"><p className="text-sm text-slate-400"><span className="font-bold text-accent-teal">Tip:</span> Use AI-generated reports for deeper insights and predictive analytics</p></div>
            <button onClick={() => setShowCreateModal(true)} className="mt-4 w-full p-3 bg-white/10 text-white rounded-xl flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">add</span>Create Custom Report</button>
          </div>
        </div>
      </div>

      {/* جدول التقارير */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div><h3 className="text-xl font-bold text-white mb-1">Recent Reports</h3><p className="text-sm text-slate-400">Showing 1-{paginatedReports.length} of {filteredReports.length} reports</p></div>
            <div className="flex items-center gap-3">
              <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white text-sm"><option value="all">All Types</option><option value="clinical">Clinical</option><option value="analytics">Analytics</option><option value="research">Research</option><option value="audit">Audit</option></select>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white text-sm"><option value="all">All Status</option><option value="completed">Completed</option><option value="processing">Processing</option><option value="pending">Pending</option></select>
              <select value={filterPeriod} onChange={(e) => setFilterPeriod(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white text-sm"><option value="all">All Time</option><option value="today">Today</option><option value="week">This Week</option><option value="month">This Month</option></select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-white/10"><th className="text-left p-4 text-sm font-medium text-slate-400">Report ID</th><th>Report Name</th><th>Type</th><th>Generated By</th><th>Size</th><th>Status</th><th>Generated On</th><th>Actions</th></tr></thead>
              <tbody>
                {paginatedReports.map(report => (
                  <tr key={report.id} className="border-b border-white/10 hover:bg-white/5">
                    <td className="p-4"><div className="font-bold text-white">{report.id}</div><div className="text-xs text-slate-400">{report.format.toUpperCase()}</div></td>
                    <td className="p-4"><div className="font-medium text-white">{report.name}</div><div className="text-xs text-slate-400 flex items-center gap-1">{report.aiGenerated && <span className="material-symbols-outlined text-accent-teal text-xs">psychology</span>} {report.aiGenerated ? 'AI Generated' : 'Manual'}</div></td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${report.type === 'clinical' ? 'bg-accent-teal/10 text-accent-teal' : report.type === 'analytics' ? 'bg-accent-blue/10 text-accent-blue' : report.type === 'research' ? 'bg-purple-500/10 text-purple-400' : 'bg-warning/10 text-warning'}`}>{report.type.charAt(0).toUpperCase() + report.type.slice(1)}</span></td>
                    <td className="text-slate-300 p-4">{report.generatedBy}</td>
                    <td className="p-4"><div className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">description</span><span className="font-bold text-white">{report.size}</span></div></td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${report.status === 'completed' ? 'bg-success/10 text-success' : report.status === 'processing' ? 'bg-warning/10 text-warning' : 'bg-slate-500/10 text-slate-400'}`}>{report.status.charAt(0).toUpperCase() + report.status.slice(1)}</span></td>
                    <td className="text-slate-400 p-4">{report.generatedOn}</td>
                    <td className="p-4"><div className="flex items-center gap-2"><button className="text-accent-teal hover:text-accent-teal/80"><span className="material-symbols-outlined text-sm">visibility</span></button><button className="text-accent-blue hover:text-accent-blue/80"><span className="material-symbols-outlined text-sm">download</span></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="p-6 border-t border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex items-center gap-3"><select value={rowsPerPage} onChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setCurrentPage(1); }} className="px-3 py-1 bg-deep-navy/50 border border-white/10 rounded-lg text-white text-sm"><option value="10">10</option><option value="25">25</option><option value="50">50</option></select><span className="text-sm text-slate-400">Rows per page</span></div>
            <div className="flex items-center gap-2"><button onClick={() => setCurrentPage(prev => Math.max(1, prev-1))} disabled={currentPage === 1} className="p-2 text-slate-400 hover:text-white disabled:opacity-50"><span className="material-symbols-outlined">chevron_left</span></button><span className="text-sm text-white">{currentPage}</span><span className="text-sm text-slate-400">of</span><span className="text-sm text-slate-400">{totalPages}</span><button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev+1))} disabled={currentPage === totalPages} className="p-2 text-slate-400 hover:text-white"><span className="material-symbols-outlined">chevron_right</span></button></div>
          </div>
        </div>
      </div>

      {/* رسم بياني لاتجاهات التوليد */}
      <div className="max-w-7xl mx-auto mb-8"><div className="glass-card p-6 rounded-2xl"><div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Generation Trends</h3><div className="flex gap-2"><button className="text-xs px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-full">Daily</button><button className="text-xs px-3 py-1 bg-white/5 text-slate-400 rounded-full">Weekly</button></div></div><div className="chart-container h-[250px]"><Line data={generationData} options={lineOptions} /></div><div className="mt-4 text-center"><p className="text-sm text-slate-400">Average generation time: <span className="text-accent-teal font-bold">2.4 seconds</span></p></div></div></div>

      {/* Modal إنشاء تقرير */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10 flex justify-between items-center"><h3 className="text-xl font-bold text-white">Create New Report</h3><button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">close</span></button></div>
            <form onSubmit={handleCreateReport} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Report Name</label><input type="text" value={newReportName} onChange={(e) => setNewReportName(e.target.value)} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Report Type</label><select value={newReportType} onChange={(e) => setNewReportType(e.target.value)} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="clinical">Clinical Report</option><option value="analytics">Analytics Report</option><option value="research">Research Report</option><option value="audit">Audit Report</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Date Range</label><select className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option>Last 30 Days</option><option>Last Quarter</option><option>Last Year</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Format</label><select className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option>PDF Document</option><option>Excel Spreadsheet</option><option>CSV Data</option></select></div>
              </div>
              <div className="mb-6"><label className="block text-sm font-medium text-slate-300 mb-2">AI Analysis Level</label><input type="range" min="0" max="100" value={aiLevel} onChange={(e) => setAiLevel(parseInt(e.target.value))} className="w-full h-2 bg-deep-navy rounded-lg cursor-pointer" /><div className="flex justify-between text-xs text-slate-500 mt-1"><span>Basic</span><span className="text-accent-teal font-bold">Advanced ({aiLevel}%)</span><span>Deep AI</span></div></div>
              <div className="flex justify-end gap-4"><button type="button" onClick={() => setShowCreateModal(false)} className="px-6 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10">Cancel</button><button type="submit" className="px-6 py-3 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl">Generate with AI</button></div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminReportsPage;