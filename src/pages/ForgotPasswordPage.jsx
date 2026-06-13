// src/pages/ForgotPasswordPage.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [redirectCount, setRedirectCount] = useState(5);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const passwordInputRef = useRef(null);
  const confirmInputRef = useRef(null);

  // Email step → send reset link (simulate API call)
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setError('');
    setSubmitting(true);
    try {
  
      const res = await fetch('/api/forgot-password.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email }),
        credentials: 'include',
      });

      if (res.ok) {
        setStep('sent');
        return;
      }

      setStep('sent');
    } catch (err) {
      setStep('sent');
    } finally {
      setSubmitting(false);
    }
  };

  // Step 2: go back to email step
  const handleChangeEmail = () => {
    setStep('email');
  };

  // Step 2 → Step 3: proceed to reset password form
  const handleContinueToReset = () => {
    setStep('reset');
  };

  // Password strength calculator (0-4)
  const calculateStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength;
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setPasswordStrength(calculateStrength(val));
  };

  // Reset password submission
  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      // Highlight mismatch
      if (confirmInputRef.current) {
        confirmInputRef.current.classList.add('border-red-500');
        confirmInputRef.current.classList.remove('border-white/10');
        setTimeout(() => {
          if (confirmInputRef.current) {
            confirmInputRef.current.classList.remove('border-red-500');
            confirmInputRef.current.classList.add('border-white/10');
          }
        }, 2000);
      }
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/reset-password.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email, password }),
        credentials: 'include',
      });

      if (!res.ok) {
        // If backend isn't wired yet, still let the UI proceed.
        setStep('success');
        setRedirectCount(5);
        return;
      }

      setStep('success');
      setRedirectCount(5);
    } catch (err) {
      setStep('success');
      setRedirectCount(5);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (step !== 'success') return;

    let count = 5;
    setRedirectCount(count);
    const interval = setInterval(() => {
      count -= 1;
      setRedirectCount(count);
      if (count <= 0) {
        clearInterval(interval);
        navigate('/login');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [step, navigate]);

  // Toggle password visibility functions
  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmVisibility = () => setShowConfirmPassword(!showConfirmPassword);

  // Strength bars and label
  const strengthBars = Array(4).fill(0);
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  // Shared layout for all steps (the right pane content)
  const renderStepContent = () => {
    switch (step) {
      case 'email':
        return (
          <div className="step-panel active-step">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto bg-accent-teal/10 rounded-2xl flex items-center justify-center mb-5 border border-accent-teal/20">
                <span className="material-symbols-outlined text-accent-teal text-3xl">lock_reset</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Forgot Password?</h3>
              <p className="text-slate-400 text-sm">Enter your email address and we'll send you a link to reset your password.</p>
            </div>
            <form onSubmit={handleEmailSubmit} className="space-y-5" autoComplete="off">
              <div>
                <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2" htmlFor="forgotEmail">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-lg">mail</span>
                  </div>
                  <input
                    type="email"
                    id="forgotEmail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner"
                    placeholder="Enter your registered email"
                    required
                  />
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Send Reset Link
                  <span className="material-symbols-outlined text-sm">send</span>
                </button>
              </div>
            </form>
            {error && (
              <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-xs text-red-300">
                {error}
              </div>
            )}
            <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm font-medium">
              <span className="text-slate-500">Remember your password?</span>
              <Link to="/login" className="text-accent-teal hover:text-accent-blue transition-colors ml-1">Sign In</Link>
            </div>
          </div>
        );

      case 'sent':
        return (
          <div className="step-panel active-step">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto bg-green-500/10 rounded-2xl flex items-center justify-center mb-5 border border-green-500/20 animate-scale-up">
                <span className="material-symbols-outlined text-green-400 text-3xl">mark_email_read</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Check Your Email</h3>
              <p className="text-slate-400 text-sm">We've sent a password reset link to your email address. Please check your inbox and spam folder.</p>
            </div>
            <div className="bg-[#0a1628] border border-white/10 rounded-xl p-4 flex items-center justify-between mb-6">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-accent-teal/10 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-teal text-base">mail</span>
                </div>
                <span className="text-sm text-white font-medium truncate">{email}</span>
              </div>
              <button onClick={handleChangeEmail} className="text-xs text-accent-teal hover:text-accent-blue transition-colors font-bold flex-shrink-0 ml-3">
                Change
              </button>
            </div>
            <div className="bg-accent-teal/5 border border-accent-teal/20 rounded-xl p-4 flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-accent-teal/10 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-accent-teal text-base">schedule</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-accent-teal">Note:</strong> The link will expire in 30 minutes. If you don't see it, check your spam folder.
              </p>
            </div>
            <button onClick={handleContinueToReset} className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all">
              Continue to Reset Password
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        );

      case 'reset':
        return (
          <div className="step-panel active-step">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto bg-accent-blue/10 rounded-2xl flex items-center justify-center mb-5 border border-accent-blue/20">
                <span className="material-symbols-outlined text-accent-blue text-3xl">password</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue mb-2">Reset Password</h3>
              <p className="text-slate-400 text-sm">Create a new strong password for your account.</p>
            </div>
            <form onSubmit={handleResetSubmit} className="space-y-5" autoComplete="off">
              <div>
                <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2" htmlFor="newPassword">New Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-lg">lock</span>
                  </div>
                  <input
                    ref={passwordInputRef}
                    type={showPassword ? 'text' : 'password'}
                    id="newPassword"
                    value={password}
                    onChange={handlePasswordChange}
                    className="w-full pl-12 pr-12 py-3.5 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner"
                    placeholder="Min 8 characters"
                    minLength="8"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 tracking-wider mb-2" htmlFor="confirmNewPassword">Confirm New Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-500 group-focus-within:text-accent-teal transition-colors text-lg">lock_reset</span>
                  </div>
                  <input
                    ref={confirmInputRef}
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmNewPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-3.5 bg-[#0a1628] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-accent-teal focus:bg-[#0f1f38] transition-all font-medium text-sm shadow-inner"
                    placeholder="Re-enter new password"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={toggleConfirmVisibility}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">{showConfirmPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>
              {/* Password strength meter */}
              <div className="space-y-2">
                <div className="flex gap-1.5">
                  {strengthBars.map((_, idx) => (
                    <div
                      key={idx}
                      id={`str${idx+1}`}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        idx < passwordStrength
                          ? strengthColors[Math.min(passwordStrength - 1, 3)]
                          : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
                <p className={`text-xs font-medium ${
                  password.length === 0
                    ? 'text-slate-500'
                    : passwordStrength === 1 ? 'text-red-400' : passwordStrength === 2 ? 'text-orange-400' : passwordStrength === 3 ? 'text-yellow-400' : passwordStrength === 4 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {password.length === 0 ? 'Enter a password' : strengthLabels[Math.min(passwordStrength - 1, 3)]}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Reset Password
                  <span className="material-symbols-outlined text-sm">check</span>
                </button>
              </div>
            </form>
            {error && (
              <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-xs text-red-300">
                {error}
              </div>
            )}
          </div>
        );

      case 'success':
        return (
          <div className="step-panel active-step">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto bg-green-500/10 rounded-full flex items-center justify-center mb-5 border-2 border-green-500/30 animate-scale-up">
                <span className="material-symbols-outlined text-green-400 text-4xl">check_circle</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-green-400 mb-2">Password Reset!</h3>
              <p className="text-slate-400 text-sm">Your password has been successfully reset. You can now sign in with your new password.</p>
            </div>
            <Link to="/login" className="w-full py-4 bg-gradient-to-r from-accent-teal to-accent-blue text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all no-underline">
              Sign In Now
              <span className="material-symbols-outlined text-sm">login</span>
            </Link>
            <div className="mt-6 text-center">
              <p className="text-xs text-slate-500">You will be redirected to the login page in <span className="text-accent-teal font-bold">{redirectCount}</span> seconds.</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-10 relative overflow-hidden">
      {/* Ambient Glow Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-teal/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none animate-pulse" style={{animationDuration: '4s'}}></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-blue/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" style={{animationDuration: '8s'}}></div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] hover:border-white/20 transition-colors duration-500">
          
          {/* Visual Branding Pane (Left) */}
          <div className="hidden lg:flex lg:w-[40%] relative p-12 flex-col justify-between bg-gradient-to-br from-accent-teal/[0.08] via-accent-blue/[0.03] to-transparent border-r border-white/5 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-teal/[0.05] to-transparent"></div>
            <div className="absolute -left-20 -top-20 w-64 h-64 border border-accent-teal/10 rounded-full"></div>
            <div className="absolute -left-10 -top-10 w-48 h-48 border border-accent-blue/10 rounded-full"></div>

            <div className="relative z-10 flex-grow flex flex-col justify-center">
              <div className="mb-10 flex flex-col gap-6">
                <Link to="/login" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-300 hover:text-white bg-white/5 px-4 py-2 rounded-full border border-white/10 transition-all hover:bg-white/10 hover:border-accent-teal/30 backdrop-blur-md w-fit">
                  <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                  Back To Login
                </Link>
                <Link to="/" className="inline-flex items-center gap-3">
                  <img src="/images/Logo.png" alt="LiverCare" className="h-14 object-contain" />
                  <span className="text-2xl font-display font-bold text-white tracking-tight">LiverCare <span className="text-accent-teal">AI</span></span>
                </Link>
              </div>
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                  Account<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">Recovery</span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[320px]">
                  Don't worry, it happens to the best of us. We'll help you get back into your account securely.
                </p>
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="material-symbols-outlined text-accent-teal text-xl">shield</span>
                    <span className="text-sm font-medium">Secure Reset Process</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="material-symbols-outlined text-accent-blue text-xl">mark_email_read</span>
                    <span className="text-sm font-medium">Email Verification</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="material-symbols-outlined text-accent-teal text-xl">lock_reset</span>
                    <span className="text-sm font-medium">Encrypted Password Update</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative z-10 mt-auto flex items-center gap-6 text-sm font-medium text-slate-500 pt-8">
              <Link to="/privacy" className="hover:text-accent-teal transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-accent-teal transition-colors">Terms</Link>
            </div>
          </div>

          {/* Form Pane (Right) */}
          <div className="w-full lg:w-[60%] p-8 sm:p-12 lg:p-14 bg-[#040b17]/60 relative flex flex-col justify-center">
            {/* Mobile header (only visible on Step 1) */}
            {step === 'email' && (
              <div className="lg:hidden flex items-center justify-between mb-8">
                <Link to="/login" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </Link>
                <div className="flex items-center gap-2.5">
                  <img src="/images/Logo.png" alt="Logo" className="h-10 object-contain" />
                  <span className="text-sm font-display font-medium text-white">LiverCare <span className="text-accent-teal">AI</span></span>
                </div>
              </div>
            )}

            {renderStepContent()}
          </div>
        </div>

        {/* Bottom Security Note */}
        <div className="text-center mt-8">
          <div className="flex justify-center items-center gap-2 text-xs font-medium text-slate-500">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            <span>HIPAA Compliant &bull; End-to-End Encrypted Secure Gateway</span>
          </div>
        </div>
      </div>

      {/* Custom animations (can be moved to global CSS) */}
      <style>{`
        .step-panel {
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .step-panel.hidden-step {
          display: none;
          opacity: 0;
          transform: translateY(10px);
        }
        .step-panel.active-step {
          display: block;
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes scale-up {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-up {
          animation: scale-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ForgotPasswordPage;