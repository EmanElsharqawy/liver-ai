import { Link } from 'react-router-dom';

const Footer = () => {
  const footerSections = [
    {
      title: 'Ecosystem',
      items: [
        { label: 'Home Page', href: '/', isRouterLink: false },
        { label: 'How It Works', href: '/#engine', isRouterLink: false },
        { label: 'Prediction System', href: '/#prediction', isRouterLink: false }
      ]
    },
    {
      title: 'Research',
      items: [
        { label: 'About Project', href: '/#about', isRouterLink: false },
        { label: 'AI Models', href: '/ai-models', isRouterLink: true },
        { label: 'Medical Methodology', href: '/methodology', isRouterLink: true }
      ]
    },
    {
      title: 'Support',
      items: [
        { label: 'Contact Us', href: '/#contact', isRouterLink: false },
        { label: 'Privacy Policy', href: '/privacy', isRouterLink: true },
        { label: 'Terms & Conditions', href: '/terms', isRouterLink: true }
      ]
    }
  ];

  const linkClassName = 'text-slate-400 hover:text-accent-teal transition-all flex items-center gap-2 text-sm';

  return (
    <footer className="   mt-[8rem] bg-deep-navy border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-teal/5 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-blue/5 blur-[100px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-5">
              <img src="/images/Logo.png" alt="Logo" className="h-16 w-auto object-contain" />
              <div className="h-10 w-px bg-white/10 hidden md:block"></div>
              <div>
                <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                  LiverCare <span className="text-accent-teal">AI</span>
                </h2>
                <p className="text-accent-teal/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Next-Gen Medical AI</p>
              </div>
            </div>
            <p className="text-slate-400 text-base leading-relaxed font-medium">
              We lead the future in the intersection of artificial intelligence and hepatology, creating a world where liver disease is detected and managed with absolute precision and efficiency.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-6">
                <h4 className="text-white font-bold text-lg tracking-tight border-b border-accent-teal/30 pb-2 inline-block">{section.title}</h4>
                <ul className="space-y-4">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      {item.isRouterLink ? (
                        <Link to={item.href} className={linkClassName}>
                          <span className="material-symbols-outlined text-xs">arrow_forward</span> {item.label}
                        </Link>
                      ) : (
                        <a href={item.href} className={linkClassName}>
                          <span className="material-symbols-outlined text-xs">arrow_forward</span> {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col items-center justify-center text-center">
          <p className="text-slate-500 text-xs">&copy; 2026 LiverCare AI System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;