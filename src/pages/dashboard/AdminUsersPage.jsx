import React, { useState } from 'react';

const AdminUsersPage = () => {
  const [usersData, setUsersData] = useState([
    { id: 1, name: "Dr. Ahmed Mohamed", email: "ahmed.mohamed@medical.org", role: "physician", institution: "Cairo Specialized Hospital", cases: 142, status: "active", lastActive: "2 hours ago" },
    { id: 2, name: "Dr. Sarah Chen", email: "sarah.chen@research.edu", role: "researcher", institution: "Stanford University", cases: 89, status: "active", lastActive: "Just now" },
    { id: 3, name: "Alex Johnson", email: "alex.johnson@med.student", role: "student", institution: "Harvard Medical School", cases: 24, status: "active", lastActive: "1 day ago" },
    { id: 4, name: "Dr. Maria Rodriguez", email: "maria.rodriguez@hospital.es", role: "physician", institution: "Madrid General Hospital", cases: 217, status: "pending", lastActive: "Never" },
    { id: 5, name: "Prof. James Wilson", email: "j.wilson@research.ac.uk", role: "researcher", institution: "University of Oxford", cases: 156, status: "active", lastActive: "30 minutes ago" },
    { id: 6, name: "Admin User", email: "admin@livercare.ai", role: "admin", institution: "LiverCare AI", cases: 0, status: "active", lastActive: "Just now" },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ firstName: '', lastName: '', email: '', role: 'physician', institution: '' });

  const filteredUsers = usersData.filter(user => {
    if (searchTerm && !user.name.toLowerCase().includes(searchTerm.toLowerCase()) && !user.email.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filterRole !== 'all' && user.role !== filterRole) return false;
    if (filterStatus !== 'all' && user.status !== filterStatus) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const totalUsers = usersData.length;
  const activeUsers = usersData.filter(u => u.status === 'active').length;
  const pendingUsers = usersData.filter(u => u.status === 'pending').length;
  const newUsersThisMonth = Math.floor(totalUsers * 0.12);
  const activePercentage = Math.round((activeUsers / totalUsers) * 100);

  const handleAddUser = (e) => {
    e.preventDefault();
    const newId = usersData.length + 1;
    const fullName = `${newUser.firstName} ${newUser.lastName}`;
    const user = { id: newId, name: fullName, email: newUser.email, role: newUser.role, institution: newUser.institution, cases: 0, status: 'pending', lastActive: 'Never' };
    setUsersData([user, ...usersData]);
    setShowAddModal(false);
    setNewUser({ firstName: '', lastName: '', email: '', role: 'physician', institution: '' });
  };

  const getRoleBadge = (role) => {
    if (role === 'physician') return 'bg-accent-teal/10 text-accent-teal';
    if (role === 'researcher') return 'bg-accent-blue/10 text-accent-blue';
    if (role === 'admin') return 'bg-warning/10 text-warning';
    return 'bg-success/10 text-success';
  };
  const getStatusBadge = (status) => {
    if (status === 'active') return 'bg-success/10 text-success';
    if (status === 'pending') return 'bg-warning/10 text-warning';
    return 'bg-danger/10 text-danger';
  };

  return (
    <main className="pt-24 pl-24 lg:pl-72 pr-6 pb-6">
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div><h1 className="text-3xl font-display font-bold text-white mb-2">User Management</h1><p className="text-slate-400">Manage all users, roles, permissions, and access controls</p></div>
          <div className="flex items-center gap-3"><div className="relative"><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search users..." className="pl-10 pr-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white" /><span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"><span className="material-symbols-outlined text-sm">search</span></span></div><button className="px-4 py-2 bg-accent-teal/10 text-accent-teal rounded-xl flex items-center gap-2"><span className="material-symbols-outlined text-sm">download</span> Export</button></div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">Total Users</p><h3 className="text-3xl font-bold text-white mt-2">{totalUsers}</h3></div><div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">group</span></div></div><div className="mt-4"><div className="flex justify-between text-sm text-slate-400 mb-1"><span>Active Users</span><span className="font-bold text-success">{activeUsers}</span></div><div className="h-2 bg-deep-navy rounded-full"><div className="h-full bg-success rounded-full" style={{width: `${activePercentage}%`}}></div></div></div></div>
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start mb-4"><div><p className="text-sm text-slate-400">User Roles</p><h3 className="text-3xl font-bold text-white mt-2">4</h3></div><div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">badge</span></div></div><div className="space-y-2"><div className="flex justify-between"><span className="text-sm text-slate-400">Physicians</span><span className="text-sm font-bold text-accent-teal">{usersData.filter(u => u.role === 'physician').length}</span></div><div className="flex justify-between"><span className="text-sm text-slate-400">Researchers</span><span className="text-sm font-bold text-accent-blue">{usersData.filter(u => u.role === 'researcher').length}</span></div></div></div>
          <div className="glass-card p-6 rounded-2xl neon-border"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">New This Month</p><h3 className="text-3xl font-bold text-white mt-2">{newUsersThisMonth}</h3></div><div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center"><span className="material-symbols-outlined text-success">person_add</span></div></div><div className="flex items-center gap-2 mt-2"><span className="text-sm text-success flex items-center gap-1"><span className="material-symbols-outlined text-sm">trending_up</span>+12.5%</span><span className="text-sm text-slate-400">vs last month</span></div></div>
          <div className="glass-card p-6 rounded-2xl"><div className="flex justify-between items-start"><div><p className="text-sm text-slate-400">Pending Verification</p><h3 className="text-3xl font-bold text-white mt-2">{pendingUsers}</h3></div><div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center"><span className="material-symbols-outlined text-warning">pending</span></div></div><button onClick={() => setFilterStatus('pending')} className="mt-4 w-full py-2 bg-warning/10 text-warning rounded-xl text-sm">Review Now</button></div>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div><h3 className="text-xl font-bold text-white mb-1">All Users</h3><p className="text-sm text-slate-400">Showing {paginatedUsers.length} of {filteredUsers.length} users</p></div>
            <div className="flex items-center gap-3"><select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="all">All Roles</option><option value="physician">Physicians</option><option value="researcher">Researchers</option><option value="admin">Administrators</option><option value="student">Students</option></select><select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="all">All Status</option><option value="active">Active</option><option value="pending">Pending</option></select></div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-white/10"><th className="text-left p-4 text-sm font-medium text-slate-400">User</th><th>Role</th><th>Institution</th><th>Cases</th><th>Status</th><th>Last Active</th><th>Actions</th></tr></thead>
              <tbody>
                {paginatedUsers.map(user => (
                  <tr key={user.id} className="border-b border-white/10 hover:bg-white/5">
                    <td className="p-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-teal/20 to-accent-blue/20 flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">person</span></div><div><p className="font-medium text-white">{user.name}</p><p className="text-sm text-slate-400">{user.email}</p></div></div></td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadge(user.role)}`}>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span></td>
                    <td className="text-slate-300 p-4">{user.institution}</td>
                    <td className="p-4"><div className="flex items-center gap-2"><span className="font-bold text-white">{user.cases}</span><span className="text-xs text-slate-400">cases</span></div></td>
                    <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(user.status)}`}>{user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
                    <td className="text-slate-400 p-4">{user.lastActive}</td>
                    <td className="p-4"><div className="flex items-center gap-2"><button className="text-accent-teal hover:text-accent-teal/80"><span className="material-symbols-outlined text-sm">edit</span></button><button className="text-danger hover:text-danger/80"><span className="material-symbols-outlined text-sm">delete</span></button></div></td>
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

      {/* Add User Button and Modal */}
      <div className="fixed bottom-6 right-6 z-40"><button onClick={() => setShowAddModal(true)} className="w-14 h-14 rounded-full bg-accent-teal text-deep-navy flex items-center justify-center shadow-lg hover:bg-accent-teal/90 transition-colors"><span className="material-symbols-outlined text-2xl">person_add</span></button></div>
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl w-full max-w-2xl">
            <div className="p-6 border-b border-white/10 flex justify-between items-center"><h3 className="text-xl font-bold text-white">Add New User</h3><button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white"><span className="material-symbols-outlined">close</span></button></div>
            <form onSubmit={handleAddUser} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div><label className="block text-sm font-medium text-slate-300 mb-2">First Name</label><input type="text" value={newUser.firstName} onChange={(e) => setNewUser({...newUser, firstName: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label><input type="text" value={newUser.lastName} onChange={(e) => setNewUser({...newUser, lastName: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Email</label><input type="email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Role</label><select value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white"><option value="physician">Physician</option><option value="researcher">Researcher</option><option value="admin">Administrator</option><option value="student">Student</option></select></div>
                <div className="md:col-span-2"><label className="block text-sm font-medium text-slate-300 mb-2">Institution</label><input type="text" value={newUser.institution} onChange={(e) => setNewUser({...newUser, institution: e.target.value})} className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white" required /></div>
              </div>
              <div className="flex justify-end gap-4"><button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-3 bg-white/5 text-white rounded-xl">Cancel</button><button type="submit" className="px-6 py-3 bg-accent-teal text-deep-navy font-bold rounded-xl">Add User</button></div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminUsersPage;