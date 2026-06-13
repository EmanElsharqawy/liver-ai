// src/layouts/AdminLayout.jsx
import React, { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  
  const navItems = [
    { path: '/admin', label: 'Overview', icon: 'dashboard' },
    { path: '/admin/cases', label: 'Cases', icon: 'folder' },
    { path: '/admin/users', label: 'Users', icon: 'group' },
    { path: '/admin/reports', label: 'Reports', icon: 'summarize' },
    { path: '/admin/settings', label: 'Settings', icon: 'settings' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="relative min-h-screen bg-transparent">
      {/* Background Effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-accent-teal/2 to-transparent -z-10"></div>

      {/* Top Navigation */}
      <header className="fixed top-0 left-20 lg:left-64 right-0 z-50 px-3 sm:px-6 py-3 sm:py-4 transition-all">
        <div className="flex items-center justify-between glass-card px-4 sm:px-6 lg:px-8 py-3 rounded-2xl">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link to="/" className="flex items-center gap-2 sm:gap-3">
              <img src="/images/Logo.png" alt="LiverCare AI Logo" className="h-8 sm:h-10 w-auto object-contain" />
              <span className="text-base sm:text-lg lg:text-xl font-display font-bold text-white tracking-tight whitespace-nowrap">LiverCare <span className="text-accent-teal">AI</span></span>
            </Link>
            <span className="hidden sm:inline-block text-xs px-2 py-1 bg-accent-teal/10 text-accent-teal rounded-full font-medium ml-2">Dashboard</span>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-6">
            <Link to="/" className="hidden sm:flex items-center gap-1 text-slate-400 hover:text-accent-teal transition-colors text-sm">
              <span className="material-symbols-outlined text-base">language</span>
              <span className="hidden md:inline">View Site</span>
            </Link>
            
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-accent-teal to-accent-blue flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-sm">admin_panel_settings</span>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs text-slate-400">Super Administrator</p>
              </div>
            </div>
            
            <Link to="/login" className="text-slate-400 hover:text-accent-teal transition-colors">
              <span className="material-symbols-outlined">logout</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 z-50">
        <div className="h-full glass-card rounded-none pt-6 px-4 pb-4 overflow-y-auto border-r border-white/5">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  isActive(item.path)
                    ? 'bg-accent-teal/10 text-accent-teal'
                    : 'text-slate-400 hover:text-accent-teal hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="hidden lg:block">{item.label}</span>
              </Link>
            ))}
            
            <div className="pt-6 mt-6 border-t border-white/10 hidden lg:block">
              <p className="text-xs text-slate-500 mb-2">System Info</p>
              <div className="p-3 bg-deep-navy/50 rounded-xl text-xs text-slate-400">
                <p>Version: 2.1.0</p>
                <p>Status: <span className="text-emerald-400">Online</span></p>
              </div>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout