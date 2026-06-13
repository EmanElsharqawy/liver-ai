import { useEffect } from "react";

export default function LoginPage() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.title = "LiverCare AI | Next-Gen Medical Prediction";
  }, []);

  return (
    <div className="bg-deep-navy bg-grid-pattern relative min-h-screen flex items-center justify-center overflow-x-hidden p-4 sm:p-8">
      <style dangerouslySetInnerHTML={{__html: "\n    /* Force dark background and consistent font for autocomplete/autofill */\n    input:-webkit-autofill,\n    input:-webkit-autofill:hover, \n    input:-webkit-autofill:focus, \n    input:-webkit-autofill:active {\n        -webkit-box-shadow: 0 0 0 1000px #0a1628 inset !important;\n        -webkit-text-fill-color: white !important;\n        -webkit-font-smoothing: antialiased;\n        font-size: 0.875rem !important; /* text-sm equivalent */\n        font-family: inherit !important;\n        transition: background-color 5000s ease-in-out 0s;\n    }\n" }} />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-teal/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-pulse" style={{animationDuration: '4s'}} />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-blue/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" style={{animationDuration: '8s'}} />
      {/* Unified Glass Auth Card */}
      <div className="w-full max-w-5xl relative z-10">
        {/* Floating Glass Container */}
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] hover:border-white/20 transition-colors duration-500">
          {/* Visual Branding Pane (Left) */}
          <div className="hidden lg:flex lg:w-[40%] relative p-12 flex-col justify-between bg-gradient-to-br from-accent-teal/[0.08] via-accent-blue/[0.03] to-transparent border-r border-white/5 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-teal/[0.05] to-transparent" />
            <div className="absolute -left-20 -top-20 w-64 h-64 border border-accent-teal/10 rounded-full" />
            <div className="absolute -left-10 -top-10 w-48 h-48 border border-accent-blue/10 rounded-full" />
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
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                  Welcome to the<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">Medical AI</span><br />
                  Era.
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[320px]">
                  Access intelligent predictive models and manage patient liver cases with unparalleled accuracy.
                </p>
              </div>
            </div>
            <div className="relative z-10 mt-auto flex items-center gap-6 text-sm font-medium text-slate-500 pt-8">
              <a href="/privacy" className="hover:text-accent-teal transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-accent-teal transition-colors">Terms</a>
            </div>
          </div>
          {/* Form Pane (Right) */}
          <div className="w-full lg:w-[60%] p-8 sm:p-12 lg:p-14 bg-[#040b17]/60 relative flex flex-col justify-center">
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
            <div className="text-center">
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Sign In</h3>
              <p className="text-slate-400 text-sm mb-8">Enter your credentials to access your dashboard.</p>
            </div>
            {/* Login Form — Posts to PHP API */}
            <form id="loginForm" action="./api/login.php" method="POST" className="space-y-5" autoComplete="off">
              {/* Email Input */}
              <div>
                <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2" htmlFor="user_email_auth">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-lg">mail</span>
                  </div>
                  <input type="email" id="user_email_auth" name="u_mail_key" className="w-full pl-12 pr-4 py-3.5 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="doctor@hospital.org" required />
                </div>
              </div>
              {/* Password Input */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-medium text-slate-400 tracking-wider" htmlFor="user_pass_auth">Password</label>
                  <a href="/forgot-password" className="text-xs font-medium text-accent-teal hover:text-accent-blue transition-colors">Forgot Password?</a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-lg">lock</span>
                  </div>
                  <input type="password" id="user_pass_auth" name="u_pass_key" className="w-full pl-12 pr-12 py-3.5 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner" placeholder="Enter your password" required autoComplete="new-password" />
                  <button type="button" id="togglePassword" className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-lg">visibility</span>
                  </button>
                </div>
              </div>
              {/* Remember Me */}
              <div className="flex items-center gap-3 pt-2">
                <div className="relative flex items-center justify-center w-5 h-5">
                  <input type="checkbox" id="remember" name="remember" className="peer appearance-none w-5 h-5 border border-slate-600 rounded bg-transparent checked:bg-accent-teal checked:border-accent-teal transition-all cursor-pointer" />
                  <span className="material-symbols-outlined text-white text-[12px] absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity font-bold">check</span>
                </div>
                <label htmlFor="remember" className="text-sm font-medium text-slate-400 cursor-pointer select-none">Remember me</label>
              </div>
              {/* Submit Button */}
              <div className="pt-4">
                <button type="submit" id="loginBtn" className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                  Sign In
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </form>
            {/* Sign Up Link */}
            <div className="mt-8 text-center text-sm font-medium">
              <span className="text-slate-500">Don't have an account?</span>
              <a href="/register" className="text-accent-teal hover:text-accent-blue transition-colors ml-1">Create Account</a>
            </div>
          </div>
        </div>
        {/* Bottom Security Note */}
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
