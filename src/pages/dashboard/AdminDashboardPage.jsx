import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title, Filler } from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title, Filler);

const AdminDashboardPage = () => {
  const [lastUpdated, setLastUpdated] = useState('Just now');
  const [totalUsers, setTotalUsers] = useState(1842);
  const [totalCases, setTotalCases] = useState(24817);
  const [aiAccuracy, setAiAccuracy] = useState(87.4);
  const [systemUptime, setSystemUptime] = useState('99.9%');
  const [highRisk, setHighRisk] = useState(824);
  const [mediumRisk, setMediumRisk] = useState(4217);
  const [lowRisk, setLowRisk] = useState(19776);
  const [newCasesToday, setNewCasesToday] = useState(142);
  const [resolvedCasesToday, setResolvedCasesToday] = useState(89);
  const [improvedCases, setImprovedCases] = useState(3842);
  const [stableCases, setStableCases] = useState(18492);
  const [cpuUsage, setCpuUsage] = useState(42);
  const [memoryUsage, setMemoryUsage] = useState(68);
  const [storageUsage, setStorageUsage] = useState(34);
  const [responseTime, setResponseTime] = useState(124);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // بيانات الرسم البياني للخطر
  const riskChartData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [{
      data: [highRisk, mediumRisk, lowRisk],
      backgroundColor: ['rgba(239, 68, 68, 0.8)', 'rgba(245, 158, 11, 0.8)', 'rgba(16, 185, 129, 0.8)'],
      borderColor: ['rgb(239, 68, 68)', 'rgb(245, 158, 11)', 'rgb(16, 185, 129)'],
      borderWidth: 1,
    }],
  };
  const riskOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }, cutout: '70%' };

  // بيانات نمو المستخدمين
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{ label: 'Active Users', data: [1200, 1350, 1420, 1520, 1650, 1780, 1842], borderColor: '#14B8A6', backgroundColor: 'rgba(20,184,166,0.1)', borderWidth: 2, fill: true, tension: 0.4 }],
  };
  const lineOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } }, x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } } } };

  // بيانات أداء النظام
  const performanceData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '00:00'],
    datasets: [
      { label: 'CPU Usage', data: [45, 52, 48, 60, 55, 58, 50], borderColor: '#14B8A6', backgroundColor: 'rgba(20,184,166,0.1)', borderWidth: 2, fill: true, tension: 0.4 },
      { label: 'Memory Usage', data: [65, 68, 72, 70, 65, 68, 64], borderColor: '#3B82F6', backgroundColor: 'rgba(59,130,246,0.1)', borderWidth: 2, fill: true, tension: 0.4 },
    ],
  };
  const perfOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } }, x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } } } };

  // تحديث البيانات (محاكاة API)
  const refreshData = () => {
    setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    setTotalUsers(prev => prev + Math.floor(Math.random() * 10));
    setTotalCases(prev => prev + Math.floor(Math.random() * 50));
    setAiAccuracy(prev => +(prev + (Math.random() - 0.5) * 0.2).toFixed(1));
    setCpuUsage(prev => Math.min(80, Math.max(20, prev + (Math.random() - 0.5) * 10)));
    setMemoryUsage(prev => Math.min(85, Math.max(50, prev + (Math.random() - 0.5) * 5)));
    setResponseTime(prev => Math.min(200, Math.max(80, prev + (Math.random() - 0.5) * 20)));
  };

  useEffect(() => {
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Background effects removed – handled by Layout */}
      <main className="pt-24 pl-24 lg:pl-72 pr-6 pb-6">
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">System Dashboard</h1>
              <p className="text-slate-400">Real-time monitoring and analytics for LiverCare AI platform</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">Last updated:</span>
              <span className="text-sm text-accent-teal font-medium">{lastUpdated}</span>
              <button onClick={refreshData} className="p-2 text-slate-400 hover:text-accent-teal hover:rotate-180 transition-all duration-300">
                <span className="material-symbols-outlined">refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Users */}
            <div className="glass-card p-6 rounded-2xl stat-card">
              <div className="flex justify-between items-start mb-4">
                <div><p className="text-sm text-slate-400">Total Users</p><h3 className="text-3xl font-bold text-white mt-2">{totalUsers.toLocaleString()}</h3></div>
                <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">group</span></div>
              </div>
              <div className="flex items-center gap-2"><span className="text-sm text-success flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span> +12.5%</span><span className="text-sm text-slate-400">vs last month</span></div>
            </div>
            {/* Total Cases */}
            <div className="glass-card p-6 rounded-2xl stat-card">
              <div className="flex justify-between items-start mb-4">
                <div><p className="text-sm text-slate-400">Total Cases</p><h3 className="text-3xl font-bold text-white mt-2">{totalCases.toLocaleString()}</h3></div>
                <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">folder</span></div>
              </div>
              <div className="flex items-center gap-2"><span className="text-sm text-success flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span> +8.3%</span><span className="text-sm text-slate-400">vs last week</span></div>
            </div>
            {/* AI Accuracy */}
            <div className="glass-card p-6 rounded-2xl stat-card neon-border">
              <div className="flex justify-between items-start mb-4">
                <div><p className="text-sm text-slate-400">AI Model Accuracy</p><h3 className="text-3xl font-bold text-white mt-2">{aiAccuracy}%</h3></div>
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center"><span className="material-symbols-outlined text-success">psychology</span></div>
              </div>
              <div className="flex items-center gap-2"><span className="text-sm text-success flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span> +2.1%</span><span className="text-sm text-slate-400">improved this month</span></div>
            </div>
            {/* System Uptime */}
            <div className="glass-card p-6 rounded-2xl stat-card">
              <div className="flex justify-between items-start mb-4">
                <div><p className="text-sm text-slate-400">System Uptime</p><h3 className="text-3xl font-bold text-white mt-2">{systemUptime}</h3></div>
                <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center"><span className="material-symbols-outlined text-info">monitor_heart</span></div>
              </div>
              <div className="flex items-center gap-2"><span className="text-sm text-success">All systems normal</span></div>
            </div>
          </div>
        </div>

        {/* Risk Distribution & Case Progress */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Distribution */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Risk Distribution</h3><div className="flex gap-2"><button className="text-xs px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-full">Weekly</button><button className="text-xs px-3 py-1 bg-white/5 text-slate-400 rounded-full">Monthly</button></div></div>
              <div className="chart-container h-[250px]"><Doughnut data={riskChartData} options={riskOptions} /></div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-3 rounded-xl bg-danger/10"><div className="text-2xl font-bold text-danger">{highRisk}</div><div className="text-sm text-slate-400">High Risk</div></div>
                <div className="text-center p-3 rounded-xl bg-warning/10"><div className="text-2xl font-bold text-warning">{mediumRisk}</div><div className="text-sm text-slate-400">Medium Risk</div></div>
                <div className="text-center p-3 rounded-xl bg-success/10"><div className="text-2xl font-bold text-success">{lowRisk}</div><div className="text-sm text-slate-400">Low Risk</div></div>
              </div>
            </div>

            {/* Case Progress Overview */}
            <div className="glass-card p-6 rounded-2xl neon-border">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Case Progress Overview</h3><div className="text-accent-teal text-sm font-medium"><span className="material-symbols-outlined align-middle text-sm">trending_up</span> Overall +15%</div></div>
              <div className="space-y-4">
                <div><div className="flex justify-between text-sm mb-2"><span className="text-slate-300">Treatment Success Rate</span><span className="font-bold text-success">76%</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-success rounded-full" style={{width: '76%'}}></div></div></div>
                <div><div className="flex justify-between text-sm mb-2"><span className="text-slate-300">Early Detection Rate</span><span className="font-bold text-accent-teal">68%</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-accent-teal rounded-full" style={{width: '68%'}}></div></div></div>
                <div><div className="flex justify-between text-sm mb-2"><span className="text-slate-300">Patient Follow-up Rate</span><span className="font-bold text-accent-blue">82%</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-accent-blue rounded-full" style={{width: '82%'}}></div></div></div>
                <div><div className="flex justify-between text-sm mb-2"><span className="text-slate-300">AI Prediction Accuracy</span><span className="font-bold text-success">87%</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-success rounded-full" style={{width: '87%'}}></div></div></div>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-2xl font-bold text-white mb-1">{improvedCases.toLocaleString()}</div><div className="text-sm text-slate-400">Improved Cases</div></div>
                <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-2xl font-bold text-white mb-1">{stableCases.toLocaleString()}</div><div className="text-sm text-slate-400">Stable Cases</div></div>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics & Trends */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">User Growth Trend</h3><div className="text-success text-sm font-medium"><span className="material-symbols-outlined align-middle text-sm">trending_up</span> +24% growth</div></div>
              <div className="chart-container h-[250px]"><Line data={userGrowthData} options={lineOptions} /></div>
              <div className="mt-4 text-center"><p className="text-sm text-slate-400">Total active users: <span className="text-accent-teal font-bold">{totalUsers}</span></p></div>
            </div>
            <div className="glass-card p-6 rounded-2xl neon-border">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Case Analysis</h3><div className="text-xs px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-full">Real-time</div></div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-deep-navy/50"><div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-lg bg-accent-teal/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">add_circle</span></div><div><div className="text-2xl font-bold text-white">{newCasesToday}</div><div className="text-sm text-slate-400">New Cases Today</div></div></div></div>
                <div className="p-4 rounded-xl bg-deep-navy/50"><div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center"><span className="material-symbols-outlined text-success">check_circle</span></div><div><div className="text-2xl font-bold text-white">{resolvedCasesToday}</div><div className="text-sm text-slate-400">Resolved Today</div></div></div></div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center"><span className="text-slate-300">Hepatitis B Cases</span><div className="flex items-center gap-2"><span className="font-bold text-white">1,248</span><span className="text-xs px-2 py-1 bg-success/10 text-success rounded-full">-3%</span></div></div>
                <div className="flex justify-between items-center"><span className="text-slate-300">Hepatitis C Cases</span><div className="flex items-center gap-2"><span className="font-bold text-white">3,672</span><span className="text-xs px-2 py-1 bg-danger/10 text-danger rounded-full">+7%</span></div></div>
                <div className="flex justify-between items-center"><span className="text-slate-300">Liver Cirrhosis</span><div className="flex items-center gap-2"><span className="font-bold text-white">2,891</span><span className="text-xs px-2 py-1 bg-warning/10 text-warning rounded-full">+2%</span></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* System Performance & Recent Activity */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-2xl lg:col-span-2">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">System Performance</h3><div className="flex gap-2"><button className="text-xs px-3 py-1 bg-accent-teal/10 text-accent-teal rounded-full">CPU</button><button className="text-xs px-3 py-1 bg-white/5 text-slate-400 rounded-full">Memory</button><button className="text-xs px-3 py-1 bg-white/5 text-slate-400 rounded-full">Storage</button></div></div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-2xl font-bold text-white mb-1">{cpuUsage}%</div><div className="text-sm text-slate-400">CPU Usage</div><div className="h-2 mt-2 bg-deep-navy rounded-full"><div className="h-full bg-accent-teal rounded-full" style={{width: `${cpuUsage}%`}}></div></div></div>
                <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-2xl font-bold text-white mb-1">{memoryUsage}%</div><div className="text-sm text-slate-400">Memory</div><div className="h-2 mt-2 bg-deep-navy rounded-full"><div className="h-full bg-accent-blue rounded-full" style={{width: `${memoryUsage}%`}}></div></div></div>
                <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-2xl font-bold text-white mb-1">{storageUsage}%</div><div className="text-sm text-slate-400">Storage</div><div className="h-2 mt-2 bg-deep-navy rounded-full"><div className="h-full bg-success rounded-full" style={{width: `${storageUsage}%`}}></div></div></div>
                <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-2xl font-bold text-white mb-1">{responseTime}ms</div><div className="text-sm text-slate-400">Avg. Response</div><div className="h-2 mt-2 bg-deep-navy rounded-full"><div className="h-full bg-success rounded-full" style={{width: '90%'}}></div></div></div>
              </div>
              <div className="chart-container h-[250px]"><Line data={performanceData} options={perfOptions} /></div>
            </div>

            {/* Recent Activity */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6"><h3 className="text-xl font-bold text-white">Recent Activity</h3><button className="text-xs text-accent-teal hover:text-accent-teal/80">View All</button></div>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-deep-navy/50"><div className="w-8 h-8 rounded-lg bg-accent-teal/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal text-sm">person_add</span></div><div><p className="text-sm text-white">New user registered: Dr. Sarah Chen</p><p className="text-xs text-slate-400">2 minutes ago</p></div></div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-deep-navy/50"><div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center"><span className="material-symbols-outlined text-success text-sm">check_circle</span></div><div><p className="text-sm text-white">Case #LC-2024-891 resolved successfully</p><p className="text-xs text-slate-400">15 minutes ago</p></div></div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-deep-navy/50"><div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center"><span className="material-symbols-outlined text-warning text-sm">warning</span></div><div><p className="text-sm text-white">High risk detected in case #LC-2024-924</p><p className="text-xs text-slate-400">1 hour ago</p></div></div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-deep-navy/50"><div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue text-sm">update</span></div><div><p className="text-sm text-white">System backup completed successfully</p><p className="text-xs text-slate-400">3 hours ago</p></div></div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-deep-navy/50"><div className="w-8 h-8 rounded-lg bg-info/10 flex items-center justify-center"><span className="material-symbols-outlined text-info text-sm">analytics</span></div><div><p className="text-sm text-white">Monthly analytics report generated</p><p className="text-xs text-slate-400">5 hours ago</p></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats & Export */}
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
              <div><h3 className="text-xl font-bold text-white mb-2">Platform Summary</h3><p className="text-slate-400">Comprehensive overview of LiverCare AI platform performance</p></div>
              <div className="flex gap-3"><button className="px-6 py-3 bg-accent-teal/10 text-accent-teal rounded-xl flex items-center gap-2 hover:bg-accent-teal/20"><span className="material-symbols-outlined text-sm">download</span> Export Report</button><button className="px-6 py-3 bg-accent-teal text-deep-navy font-bold rounded-xl flex items-center gap-2 hover:bg-accent-teal/90"><span className="material-symbols-outlined text-sm">print</span> Print Summary</button></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-lg font-bold text-white mb-1">24/7</div><div className="text-sm text-slate-400">Uptime</div></div>
              <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-lg font-bold text-white mb-1">99.95%</div><div className="text-sm text-slate-400">Accuracy Rate</div></div>
              <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-lg font-bold text-white mb-1">142</div><div className="text-sm text-slate-400">Active Sessions</div></div>
              <div className="text-center p-4 rounded-xl bg-deep-navy/50"><div className="text-lg font-bold text-white mb-1">18</div><div className="text-sm text-slate-400">Countries</div></div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminDashboardPage;