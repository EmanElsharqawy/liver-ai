import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(120); // seconds
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef([]);

  // Handle OTP change
  const handleChange = (index, value) => {
    // Allow only digits
    const cleanValue = value.replace(/[^0-9]/g, '');
    if (cleanValue.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = cleanValue;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (cleanValue && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '');
    if (pasted.length) {
      const newOtp = [...otp];
      for (let i = 0; i < Math.min(pasted.length, 6); i++) {
        newOtp[i] = pasted[i];
      }
      setOtp(newOtp);
      const lastIndex = Math.min(pasted.length, 5);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  const getFullCode = () => otp.join('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = getFullCode();
    if (code.length !== 6) return;
    
    setIsLoading(true);
    // Demo mode: accept "123456"
    if (code === '123456') {
      setTimeout(() => {
        setIsLoading(false);
        navigate('/complete-profile');
      }, 500);
    } else {
      alert('Invalid verification code. Use 123456 for demo.');
      setIsLoading(false);
    }
  };

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleResend = () => {
    if (!canResend) return;
    // In real app, call API to resend code
    setTimeLeft(120);
    setCanResend(false);
    alert('Verification code resent to your email (demo: 123456)');
  };

  const formatTime = () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <div className="fixed top-0 right-1/4 w-[500px] h-[500px] bg-accent-teal/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-pulse" style={{animationDuration: '4s'}}></div>
      <div className="fixed bottom-0 left-1/4 w-[500px] h-[500px] bg-accent-blue/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" style={{animationDuration: '8s'}}></div>

      <div className="w-full max-w-6xl relative z-10 mx-auto py-8 px-4 sm:p-8">
        {/* Stepper */}
        <div className="mb-10 sm:mb-14 max-w-md mx-auto w-full relative">
          <div className="flex items-center justify-between relative px-2">
            <div className="absolute left-0 top-[1.25rem] w-full h-1 bg-white/10 rounded-full z-0"></div>
            <div className="absolute left-0 top-[1.25rem] w-[50%] h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full z-0 transition-all duration-500"></div>
            
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-teal text-deep-navy flex items-center justify-center font-bold shadow-[0_0_20px_rgba(20,184,166,0.3)] border-2 border-accent-teal/50">
                <span className="material-symbols-outlined text-sm font-bold">check</span>
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-accent-teal uppercase tracking-widest">Account</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-blue text-white flex items-center justify-center font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] border-2 border-accent-blue/50 animate-pulse" style={{animationDuration: '2s'}}>2</div>
              <span className="text-[10px] sm:text-xs font-bold text-accent-blue uppercase tracking-widest">Verify</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/20 text-slate-500 flex items-center justify-center font-bold backdrop-blur-md">3</div>
              <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Profile</span>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">
          {/* Left Branding */}
          <div className="hidden lg:flex lg:w-[40%] relative p-12 flex-col justify-between bg-gradient-to-br from-accent-blue/[0.08] via-accent-teal/[0.03] to-transparent border-r border-white/5 overflow-hidden">
            <div className="relative z-10 flex-grow flex flex-col justify-center">
              <div className="mb-10 flex flex-col gap-6">
                <Link to="/register" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-300 hover:text-white bg-white/5 px-4 py-2 rounded-full border border-white/10 transition-all hover:bg-white/10 hover:border-accent-teal/30 backdrop-blur-md w-fit">
                  <span className="material-symbols-outlined text-[14px]">arrow_back</span> Back To Register
                </Link>
                <Link to="/" className="inline-flex items-center gap-3">
                  <img src="/images/Logo.png" alt="LiverCare" className="h-14 object-contain" />
                  <span className="text-2xl font-display font-bold text-white tracking-tight">LiverCare <span className="text-accent-teal">AI</span></span>
                </Link>
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                  Check your<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">Email Inbox</span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[320px]">We've sent a 6-digit verification code to your email address to ensure your account security.</p>
              </div>
              <div className="space-y-4 pt-2 mt-6">
                <div className="flex items-center gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-xl">shield</span><span className="text-sm font-medium">Identity Verification</span></div>
                <div className="flex items-center gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-blue text-xl">mark_email_read</span><span className="text-sm font-medium">Secure Code Delivery</span></div>
                <div className="flex items-center gap-3 text-slate-300"><span className="material-symbols-outlined text-accent-teal text-xl">verified</span><span className="text-sm font-medium">One-Time Verification</span></div>
              </div>
            </div>
            <div className="relative z-10 mt-auto flex items-center gap-6 text-sm font-medium text-slate-500 pt-8">
              <Link to="/privacy" className="hover:text-accent-teal transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-accent-teal transition-colors">Terms</Link>
            </div>
          </div>

          {/* Right Form */}
          <div className="w-full lg:w-[60%] p-6 sm:p-10 lg:p-14 bg-[#040b17]/60 relative flex flex-col justify-center">
            <div className="lg:hidden flex items-center justify-between mb-8">
              <Link to="/" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white">
                <span className="material-symbols-outlined text-sm">arrow_back</span>
              </Link>
              <div className="flex items-center gap-2.5"><img src="/images/Logo.png" alt="Logo" className="h-10 object-contain" /><span className="text-sm font-display font-medium text-white">LiverCare <span className="text-accent-teal">AI</span></span></div>
            </div>

            <div className="mb-8 text-center mt-2">
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Verify Account</h3>
              <p className="text-slate-400 text-sm">Step 2: Enter the 6-digit verification code sent to your email.</p>
            </div>

            <div className="mb-8 p-4 rounded-xl bg-accent-blue/5 border border-accent-blue/20 flex gap-4 items-center">
              <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0"><span className="material-symbols-outlined text-accent-blue">info</span></div>
              <p className="text-xs text-slate-300 leading-relaxed">Demo Mode: Use the code <strong className="text-accent-blue tracking-widest bg-accent-blue/10 px-2 py-0.5 rounded font-display">123456</strong> to proceed with the registration flow.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <label className="block text-xs font-medium text-slate-400 tracking-wider uppercase text-center">Verification Code</label>
                <div className="flex items-center justify-center gap-2 sm:gap-3" onPaste={handlePaste}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={el => inputRefs.current[idx] = el}
                      type="text"
                      maxLength="1"
                      className="otp-input font-display w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl sm:text-3xl font-bold rounded-xl border border-white/10 bg-[#0a1628] text-white focus:border-accent-blue focus:bg-[#0f1f38] focus:outline-none transition-all"
                      inputMode="numeric"
                      autoFocus={idx === 0}
                      value={digit}
                      onChange={(e) => handleChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                    />
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={getFullCode().length !== 6 || isLoading}
                className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Verifying...' : 'Confirm Verification'}
                <span className="material-symbols-outlined text-sm">verified</span>
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10 text-center flex flex-col sm:flex-row justify-center items-center gap-4">
              <span className="text-sm font-medium text-slate-500">Didn't receive the code?</span>
              <button
                onClick={handleResend}
                disabled={!canResend}
                className={`text-accent-teal hover:text-accent-blue transition-colors text-sm font-medium ${!canResend ? 'text-slate-600 cursor-not-allowed' : ''}`}
              >
                Resend {!canResend && <span>in {formatTime()}</span>}
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <div className="flex justify-center items-center gap-2 text-xs font-medium text-slate-500">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            <span>HIPAA Compliant &bull; End-to-End Encrypted Secure Gateway</span>
          </div>
        </div>
      </div>

      {/* Inject custom CSS for OTP inputs (you can move to global CSS if preferred) */}
      <style>{`
        .otp-input {
          transition: all 0.3s ease;
          caret-color: #14B8A6;
        }
        .otp-input:focus {
          border-color: #3B82F6;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.15), 0 0 20px rgba(59,130,246,0.1);
        }
        @media (max-width: 400px) {
          .otp-input { width: 2.75rem; height: 3.25rem; font-size: 1.25rem; }
        }
      `}</style>
    </>
  );
};

export default VerifyEmailPage;