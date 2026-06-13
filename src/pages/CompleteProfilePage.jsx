import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CompleteProfilePage = () => {
  const [phoneCode, setPhoneCode] = useState('+20');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const countries = [
    { code: '+20', name: 'Egypt' },
    { code: '+966', name: 'Saudi Arabia' },
    { code: '+971', name: 'UAE' },
    { code: '+965', name: 'Kuwait' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted');
  };

  return (
    <div className="bg-deep-navy bg-grid-pattern relative min-h-screen flex items-center justify-center overflow-x-hidden p-4 sm:p-8">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-teal/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-pulse" style={{animationDuration: '4s'}}></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-blue/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" style={{animationDuration: '8s'}}></div>

      <div className="w-full max-w-6xl relative z-10">
        {/* Stepper */}
        <div className="mb-10 sm:mb-14 max-w-md mx-auto w-full relative">
          <div className="flex items-center justify-between relative px-2">
            <div className="absolute left-0 top-[1.25rem] w-full h-1 bg-white/10 rounded-full z-0"></div>
            <div className="absolute left-0 top-[1.25rem] w-[100%] h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full z-0 transition-all duration-500"></div>
            <div className="relative z-10 flex flex-col items-center gap-3"><div className="w-10 h-10 rounded-full bg-accent-teal text-deep-navy flex items-center justify-center font-bold shadow-[0_0_20px_rgba(20,184,166,0.3)] border-2 border-accent-teal/50"><span className="material-symbols-outlined text-sm font-bold">check</span></div><span className="text-[10px] sm:text-xs font-bold text-accent-teal uppercase tracking-widest">Account</span></div>
            <div className="relative z-10 flex flex-col items-center gap-3"><div className="w-10 h-10 rounded-full bg-accent-teal text-deep-navy flex items-center justify-center font-bold shadow-[0_0_20px_rgba(20,184,166,0.3)] border-2 border-accent-teal/50"><span className="material-symbols-outlined text-sm font-bold">check</span></div><span className="text-[10px] sm:text-xs font-bold text-accent-teal uppercase tracking-widest">Verify</span></div>
            <div className="relative z-10 flex flex-col items-center gap-3"><div className="w-10 h-10 rounded-full bg-accent-blue text-white flex items-center justify-center font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] border-2 border-accent-blue/50 animate-pulse" style={{animationDuration: '2s'}}>3</div><span className="text-[10px] sm:text-xs font-bold text-accent-blue uppercase tracking-widest">Profile</span></div>
          </div>
        </div>

        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">
          {/* Left branding */}
          <div className="hidden lg:flex lg:w-[40%] relative p-12 flex-col justify-between bg-gradient-to-br from-accent-blue/[0.08] via-accent-teal/[0.03] to-transparent border-r border-white/5 overflow-hidden">
            <div className="relative z-10 flex-grow flex flex-col justify-center">
              <div className="mb-10"><Link to="/" className="inline-flex items-center gap-3"><img src="/images/Logo.png" alt="LiverCare" className="h-14 object-contain"/><span className="text-2xl font-display font-bold text-white tracking-tight">LiverCare <span className="text-accent-teal">AI</span></span></Link></div>
              <div><h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">Personalize<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">Your Experience</span></h2><p className="text-slate-400 text-sm leading-relaxed max-w-[320px]">Adding these details helps us tailor the platform to your needs and secure your patient data more effectively.</p></div>
              <div className="space-y-4 pt-2"><div className="flex items-center gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-xl">tune</span><span className="text-sm font-medium">Personalized Dashboard</span></div><div className="flex items-center gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-blue text-xl">contact_mail</span><span className="text-sm font-medium">Professional Contact Info</span></div><div className="flex items-center gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-xl">badge</span><span className="text-sm font-medium">Complete Medical Profile</span></div></div>
            </div>
            <div className="relative z-10 mt-auto flex items-center gap-6 text-sm font-medium text-slate-500 pt-8"><Link to="/privacy" className="hover:text-accent-teal transition-colors">Privacy Policy</Link><Link to="/terms" className="hover:text-accent-teal transition-colors">Terms</Link></div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-[60%] p-6 sm:p-10 lg:p-14 bg-[#040b17]/60 relative flex flex-col justify-center">
            <div className="lg:hidden flex items-center justify-between mb-8"><Link to="/" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white"><span className="material-symbols-outlined text-sm">arrow_back</span></Link><div className="flex items-center gap-2.5"><img src="/images/Logo.png" alt="Logo" className="h-10 object-contain"/><span className="text-sm font-display font-medium text-white">LiverCare <span className="text-accent-teal">AI</span></span></div></div>
            <div className="mb-8 text-center mt-2"><h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Complete Profile</h3><p className="text-slate-400 text-sm">Step 3: Tell us more about yourself (Optional).</p></div>
            <div className="mb-6 p-3 rounded-xl bg-accent-teal/5 border border-accent-teal/15 flex gap-3 items-center"><div className="w-8 h-8 rounded-lg bg-accent-teal/10 flex items-center justify-center flex-shrink-0"><span className="material-symbols-outlined text-accent-teal text-base">lightbulb</span></div><p className="text-xs text-slate-400 leading-relaxed">This step is <strong className="text-accent-teal">optional</strong>. You can skip and complete your profile later from your dashboard settings.</p></div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group"><label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">City / Location</label><div className="relative"><div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">location_city</span></div><input type="text" name="city" className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="e.g. Cairo"/></div></div>
                <div className="group"><label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Phone Number</label><div className="relative flex"><div className="relative"><button type="button" onClick={() => setDropdownOpen(!dropdownOpen)} className="h-full px-4 bg-[#0a1628] border border-white/10 border-r-0 rounded-l-xl text-white text-sm flex items-center gap-2 hover:bg-[#0f1f38] transition-all"><span className="selected-code text-white font-bold">{phoneCode}</span><span className="material-symbols-outlined text-xs transition-transform" style={{transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)'}}>expand_more</span></button>{dropdownOpen && (<div className="absolute top-full left-0 w-48 mt-2 bg-[#0d1b2e] border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl">{countries.map(c => (<div key={c.code} onClick={() => { setPhoneCode(c.code); setDropdownOpen(false); }} className="px-4 py-3 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer transition-colors text-sm flex items-center justify-between"><span>{c.name}</span><span className="text-xs text-slate-500">{c.code}</span></div>))}</div>)}</div><input type="text" name="phone" className="w-full pl-4 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-r-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="123 456 7890"/><input type="hidden" name="phone_code" value={phoneCode} /></div></div>
              </div>
              <div className="group"><label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Street Address</label><div className="relative"><div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">home</span></div><input type="text" name="address" className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="Your street address"/></div></div>
              <div className="group"><label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Bio / Description</label><div className="relative"><div className="absolute top-3.5 left-4 pointer-events-none"><span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">edit_note</span></div><textarea name="bio" rows="3" className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner resize-none custom-scrollbar" placeholder="Brief professional or personal bio..."></textarea></div></div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4"><Link to="/profile" className="flex-1 py-4 bg-white/5 text-slate-300 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 hover:text-white transition-all border border-white/10 text-sm"><span className="material-symbols-outlined text-sm">skip_next</span> Skip This Step</Link><button type="submit" className="flex-1 py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all">Finish & Join <span className="material-symbols-outlined text-sm">rocket_launch</span></button></div>
            </form>
            <div className="mt-8 pt-6 border-t border-white/10 text-center flex flex-col sm:flex-row justify-center items-center gap-4"><span className="text-sm font-medium text-slate-500">Already have an account?</span><Link to="/login" className="text-accent-teal hover:text-accent-blue transition-colors text-sm font-medium">Sign In</Link></div>
          </div>
        </div>
        <div className="text-center mt-8"><div className="flex justify-center items-center gap-2 text-xs font-medium text-slate-500"><span className="material-symbols-outlined text-[16px]">verified_user</span><span>HIPAA Compliant &bull; End-to-End Encrypted Secure Gateway</span></div></div>
      </div>
    </div>
  );
};

export default CompleteProfilePage;