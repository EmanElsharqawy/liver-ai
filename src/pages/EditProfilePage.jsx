import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navebar';
import Footer from '../components/layout/Footer';

const EditProfilePage = () => {
  return (
    <>
    <Navbar  />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-teal/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full -z-10"></div>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link to="/profile" className="hover:text-accent-teal transition-colors">Profile</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-white font-medium">Edit Profile</span>
          </div>

          <h1 className="text-3xl font-display font-bold text-white mb-8">Edit Profile</h1>

          {/* Profile Photo */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">photo_camera</span></div><h2 className="text-lg font-display font-bold text-white">Profile Photo</h2></div>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-deep-navy border-2 border-accent-teal/30 rounded-full flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal text-4xl">person</span></div>
              <div><button className="px-4 py-2 bg-accent-teal/20 text-accent-teal text-sm font-medium rounded-lg hover:bg-accent-teal/30 transition-colors mb-2 block">Upload Photo</button><p className="text-xs text-slate-500">JPG, PNG. Max 5MB.</p></div>
            </div>
          </div>

          {/* Personal Info */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-teal">person</span></div><h2 className="text-lg font-display font-bold text-white">Personal Information</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div><label className="block text-sm text-slate-400 mb-2">First Name</label><input type="text" defaultValue="Ahmed" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Last Name</label><input type="text" defaultValue="Abouzaid" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Email Address</label><input type="email" defaultValue="ahmed.abouzaid@medical.org" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Phone Number</label><input type="tel" defaultValue="+20 123 456 7890" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Date of Birth</label><input type="date" defaultValue="1985-03-15" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Gender</label><select className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"><option>Male</option><option>Female</option></select></div>
            </div>
          </div>

          {/* Professional Info */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-accent-blue/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-accent-blue">medical_services</span></div><h2 className="text-lg font-display font-bold text-white">Professional Information</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div><label className="block text-sm text-slate-400 mb-2">Specialization</label><input type="text" defaultValue="Hepatology Specialist" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Medical License ID</label><input type="text" defaultValue="EG-MED-2010-1234" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Hospital / Institution</label><input type="text" defaultValue="Cairo Specialized Hospital" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Years of Experience</label><input type="number" defaultValue="15" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div className="md:col-span-2"><label className="block text-sm text-slate-400 mb-2">Bio</label><textarea rows="3" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors resize-none">Hepatology specialist with 15 years of clinical experience in liver disease diagnosis and treatment.</textarea></div>
            </div>
          </div>

          {/* Address */}
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined text-yellow-500">location_on</span></div><h2 className="text-lg font-display font-bold text-white">Address</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2"><label className="block text-sm text-slate-400 mb-2">Street Address</label><input type="text" defaultValue="15 Tahrir Square" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">City</label><input type="text" defaultValue="Cairo" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
              <div><label className="block text-sm text-slate-400 mb-2">Country</label><input type="text" defaultValue="Egypt" className="w-full px-4 py-3 bg-deep-navy/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-teal transition-colors"/></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 py-3 bg-accent-teal/20 text-accent-teal font-bold rounded-xl hover:bg-accent-teal/30 transition-colors flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">save</span> Save Changes</button>
            <Link to="/profile" className="py-3 px-8 bg-white/5 text-slate-400 font-medium rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border border-white/10"><span className="material-symbols-outlined text-sm">close</span> Cancel</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default EditProfilePage;