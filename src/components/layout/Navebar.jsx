import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLoggedIn, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'How it works', path: '/#engine' },
    { name: 'Prediction', path: '/#prediction' },
    { name: 'About Project', path: '/#about' },
    { name: 'Contact', path: '/#contact' }
  ];
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  useEffect(() => {
    closeMobileMenu();
  }, [location]);

  return (
    <header className="fixed top-0 w-full z-50 px-3 sm:px-6 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-card px-4 sm:px-6 lg:px-8 py-3 rounded-2xl">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <img src="/images/Logo.png" alt="LiverCare AI Logo" className="h-8 sm:h-10 lg:h-12 w-auto object-contain" />
            <span className="text-base sm:text-lg lg:text-xl font-display font-bold text-white tracking-tight whitespace-nowrap">
              LiverCare <span className="text-accent-teal">AI</span>
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.path} className="nav-link text-[13px] xl:text-sm font-medium hover:text-accent-teal transition-colors whitespace-nowrap">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-4 shrink-0">
          {!isLoggedIn ? (
            <Link to="/login" className="hidden lg:inline-flex bg-accent-teal text-deep-navy font-bold px-5 py-2 rounded-full hover:bg-accent-teal/80 transition-colors text-sm neon-border no-underline">
              LOGIN
            </Link>
          ) : (
            <button onClick={logout} className="hidden lg:inline-flex text-red-400 hover:text-red-300 text-sm font-medium">
              Logout
            </button>
          )}
          <button onClick={toggleMobileMenu} className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full px-3 sm:px-6 mt-2 pb-4">
          <div className="glass-card flex flex-col p-4 rounded-2xl gap-4">
            {navLinks.map(link => (
              <a key={link.name} href={link.path} className="nav-link text-sm font-medium hover:text-accent-teal transition-colors">
                {link.name}
              </a>
            ))}
            <div className="h-px bg-white/10 my-1"></div>
            {!isLoggedIn ? (
              <Link to="/login" className="flex items-center justify-center gap-2 bg-accent-teal text-deep-navy font-bold px-5 py-3 rounded-xl text-sm neon-border">
                <span className="material-symbols-outlined text-base">login</span> LOGIN
              </Link>
            ) : (
              <>
                <Link to="/profile" className="flex items-center gap-3 text-sm font-medium hover:text-accent-teal">
                  <span className="material-symbols-outlined text-base">account_circle</span> My Profile
                </Link>
                <button onClick={logout} className="flex items-center gap-3 text-sm font-medium text-red-400 hover:text-red-300">
                  <span className="material-symbols-outlined text-base">logout</span> Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;