import { useEffect, useRef, useState } from "react";

export default function RegisterPage() {
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");
  const countryDropdownRef = useRef(null);

  const countryOptions = [
    { value: "EG", label: "Egypt" },
    { value: "SA", label: "Saudi Arabia" },
    { value: "AE", label: "United Arab Emirates" },
    { value: "KW", label: "Kuwait" },
  ];

  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.title = "LiverCare AI | Next-Gen Medical Prediction";
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
        setIsCountryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-deep-navy bg-grid-pattern relative min-h-screen flex items-center justify-center overflow-x-hidden p-4 sm:p-8">
      <style dangerouslySetInnerHTML={{__html: "\n    /* Force dark background and consistent font for autocomplete/autofill */\n    input:-webkit-autofill,\n    input:-webkit-autofill:hover,\n    input:-webkit-autofill:focus,\n    input:-webkit-autofill:active {\n        -webkit-box-shadow: 0 0 0 1000px #0a1628 inset !important;\n        -webkit-text-fill-color: white !important;\n        -webkit-font-smoothing: antialiased;\n        font-size: 0.875rem !important;\n        font-family: inherit !important;\n        transition: background-color 5000s ease-in-out 0s;\n    }\n\n    /* Style for selected country option */\n    .option.selected {\n        background: rgba(59, 130, 246, 0.15) !important;\n        color: #3b82f6 !important;\n        border-left: 3px solid #3b82f6 !important;\n    }\n" }} />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent-teal/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none">
      </div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-accent-blue/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none">
      </div>
      <div className="w-full max-w-5xl relative z-10">
        {/* Stepper Progress (Outside Card) */}
        <div className="mb-14 max-w-md mx-auto w-full relative">
          <div className="flex items-center justify-between relative px-2">
            {/* Progress Line */}
            <div className="absolute left-0 top-[1.25rem] w-full h-1 bg-white/10 rounded-full z-0" />
            <div className="absolute left-0 top-[1.25rem] w-[0%] h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full z-0 transition-all duration-500" />
            {/* Step 1 (Active) */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-teal text-deep-navy flex items-center justify-center font-bold shadow-[0_0_20px_rgba(20,184,166,0.4)] border-2 border-accent-teal/50">
                1
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-accent-teal uppercase tracking-widest">Account</span>
            </div>
            {/* Step 2 (Pending) */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/20 text-slate-500 flex items-center justify-center font-bold backdrop-blur-md">
                2
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Verify</span>
            </div>
            {/* Step 3 (Pending) */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/20 text-slate-500 flex items-center justify-center font-bold backdrop-blur-md">
                3
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Profile</span>
            </div>
          </div>
        </div>
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] hover:border-white/20 transition-colors duration-500">
          {/* Visual Branding Pane */}
          <div className="hidden lg:flex lg:w-[40%] relative p-12 flex-col justify-between bg-gradient-to-br from-accent-blue/[0.08] via-accent-teal/[0.03] to-transparent border-r border-white/5 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-blue/[0.05] to-transparent">
            </div>
            <div className="absolute -right-20 -top-20 w-64 h-64 border border-accent-teal/10 rounded-full" />
            <div className="absolute -right-10 -bottom-10 w-48 h-48 border border-accent-blue/10 rounded-full" />
            <div className="relative z-10 flex-grow flex flex-col justify-center">
              <div className="mb-10 flex flex-col gap-6">
                {/* Back to Home Button */}
                <a href="/" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-300 hover:text-white bg-white/5 px-4 py-2 rounded-full border border-white/10 transition-all hover:bg-white/10 hover:border-accent-teal/30 backdrop-blur-md w-fit">
                  <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                  Back To Home
                </a>
                <a href="/" className="inline-flex items-center gap-3">
                  <img src="/images/Logo.png" alt="LiverCare" className="h-14 object-contain" />
                  <span className="text-2xl font-display font-bold text-white tracking-tight">LiverCare <span className="text-accent-teal">AI</span></span>
                </a>
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                    Join the<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">Revolution</span><br />
                    in Care.
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-[320px]">
                    Create your account to unlock powerful AI predictive models and secure case management.
                  </p>
                </div>
                {/* Added Decorative Elements to Fill Space */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="material-symbols-outlined text-accent-teal text-xl">analytics</span>
                    <span className="text-sm font-medium">Advanced Predictive Analysis</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="material-symbols-outlined text-accent-blue text-xl">security</span>
                    <span className="text-sm font-medium">Secure Case Management</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="material-symbols-outlined text-accent-teal text-xl">verified</span>
                    <span className="text-sm font-medium">HIPAA Compliant Gateway</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative z-10 mt-auto flex items-center gap-6 text-sm font-medium text-slate-500 pt-8">
              <a href="/privacy" className="hover:text-accent-teal transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-accent-teal transition-colors">Terms</a>
            </div>
          </div>
          {/* Form Pane */}
          <div className="w-full lg:w-[60%] p-6 sm:p-8 lg:p-10 bg-[#040b17]/60 relative flex flex-col justify-center">
            {/* Mobile header */}
            <div className="lg:hidden flex items-center justify-between mb-8">
              <a href="/" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-sm">arrow_back</span>
              </a>
              <div className="flex items-center gap-2.5">
                <img src="/images/Logo.png" alt="Logo" className="h-10 object-contain" />
                <span className="text-sm font-display font-medium text-white">LiverCare <span className="text-accent-teal">AI</span></span>
              </div>
            </div>
            <div className="mb-8 text-center mt-2">
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Create Account</h3>
              <p className="text-slate-400 text-sm">Step 1: Enter your primary account details.</p>
            </div>
            {/* Registration Form — Posts to PHP API */}
            <form id="registerForm" action="./api/register.php" method="POST" className="space-y-5" autoComplete="off">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">First Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">person</span>
                    </div>
                    <input type="text" name="r_f_name" className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="Ali" required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Last Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">person</span>
                    </div>
                    <input type="text" name="r_l_name" className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="Mohamed" required />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Email
                    Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">mail</span>
                    </div>
                    <input type="email" name="r_u_email" className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="doctor@hospital.org" required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Country</label>
                  <div
                    className="relative custom-dropdown group"
                    id="countryDropdown"
                    ref={countryDropdownRef}
                  >
                    <button
                      type="button"
                      className="dropdown-trigger w-full bg-[#0a1628] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm flex items-center justify-between hover:border-accent-blue focus:border-accent-blue transition-all shadow-inner outline-none"
                      onClick={() => setIsCountryOpen((prev) => !prev)}
                    >
                      <span className={`selected-value ${selectedCountry ? "text-white" : "text-gray-500"}`}>
                        {countryOptions.find((option) => option.value === selectedCountry)?.label || "Select Country"}
                      </span>
                      <span
                        className={`material-symbols-outlined transition-transform duration-300 ${isCountryOpen ? "rotate-180" : ""}`}
                      >
                        expand_more
                      </span>
                    </button>
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-hover:text-accent-teal group-focus-within:text-accent-teal transition-colors text-[18px]">location_on</span>
                    </div>
                    {isCountryOpen && (
                      <div className="dropdown-options absolute top-full left-0 w-full mt-2 bg-[#0d1b2e] border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl">
                        {countryOptions.map((option) => (
                          <div
                            key={option.value}
                            className={`option px-4 py-3 hover:bg-accent-blue/10 hover:text-accent-blue cursor-pointer transition-colors text-sm ${
                              selectedCountry === option.value ? "selected" : ""
                            }`}
                            data-value={option.value}
                            onClick={() => {
                              setSelectedCountry(option.value);
                              setIsCountryOpen(false);
                            }}
                          >
                            {option.label}
                          </div>
                        ))}
                      </div>
                    )}
                    <input type="hidden" name="r_u_country" id="patientCountry" value={selectedCountry} required />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Date of Birth</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">calendar_today</span>
                    </div>
                    <input type="date" name="r_u_dob" max className="w-full pl-11 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner [color-scheme:dark]" required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Gender</label>
                  <div className="flex items-center gap-6 py-2 h-[46px]">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="r_u_gender" defaultValue="Male" className="appearance-none w-5 h-5 rounded-full border border-white/20 checked:border-[5px] checked:border-accent-teal bg-transparent transition-all cursor-pointer" required />
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Male</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="r_u_gender" defaultValue="Female" className="appearance-none w-5 h-5 rounded-full border border-white/20 checked:border-[5px] checked:border-accent-teal bg-transparent transition-all cursor-pointer" required />
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Female</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Password</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">lock</span>
                    </div>
                    <input type="password" name="r_u_pass" id="regPassword" className="w-full pl-11 pr-12 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="Min 8 characters" minLength={8} required autoComplete="new-password" />
                    <button type="button" className="toggle-password absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors" data-target="regPassword">
                      <span className="material-symbols-outlined text-lg">visibility</span>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2">Confirm
                    Password</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-[18px]">lock_reset</span>
                    </div>
                    <input type="password" name="r_u_confirm" id="regConfirmPassword" className="w-full pl-11 pr-12 py-3 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="Re-enter password" required autoComplete="new-password" />
                    <button type="button" className="toggle-password absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors" data-target="regConfirmPassword">
                      <span className="material-symbols-outlined text-lg">visibility</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="pt-2 space-y-3">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 flex-shrink-0 mt-0.5">
                    <input type="checkbox" name="agree_terms" className="peer appearance-none w-5 h-5 border border-slate-600 rounded bg-transparent checked:bg-accent-teal checked:border-accent-teal transition-all cursor-pointer" required />
                    <span className="material-symbols-outlined text-white text-[12px] absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity font-bold">check</span>
                  </div>
                  <span className="text-sm font-medium text-slate-400 select-none group-hover:text-slate-300 transition-colors">
                    I agree to the <a href="/terms" className="text-accent-teal hover:text-accent-blue transition-colors">Terms of Service</a> &amp;
                    <a href="/privacy" className="text-accent-teal hover:text-accent-blue transition-colors">Privacy Policy</a>
                  </span>
                </label>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                  Create Account
                  <span className="material-symbols-outlined text-sm">person_add</span>
                </button>
              </div>
            </form>
            <div className="mt-8 pt-6 border-t border-white/10 text-center flex flex-col sm:flex-row justify-center items-center gap-4">
              <span className="text-sm font-medium text-slate-500">Already have an account?</span>
              <a href="/login" className="text-accent-teal hover:text-accent-blue transition-colors text-sm font-medium">Sign In</a>
            </div>
          </div>
        </div>
        <div className="text-center mt-8">
          <div className="flex justify-center items-center gap-2 text-xs font-medium text-slate-500">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            <span>HIPAA Compliant • End-to-End Encrypted Secure Gateway</span>
          </div>
        </div>
      </div>
    </div>
    
  );
}
