import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const navLinks = ['Home', 'About', 'Services', 'Contact'];

  const goToDashboard = () => {
    if (role) navigate(`/${role}`);
    setOpen(false);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setOpen(false);
    navigate('/login');
  };

  return (
    <nav className={`relative z-50 w-full px-3 sm:px-4 transition-all duration-500 ${scrolled ? 'py-3 sm:py-4' : 'py-4 sm:py-8'}`}>
      <div className={`max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-3 flex justify-between items-center gap-3 rounded-[2rem] sm:rounded-[2.5rem] border transition-all duration-500 perspective-1000 ${
        scrolled
          ? 'bg-white/40 backdrop-blur-2xl border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.1)]'
          : 'bg-blue-600/5 backdrop-blur-md border-white/20 shadow-none'
      }`}>
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-400 blur-xl rounded-full opacity-40"></div>
            <img src="/assets/betterlife-logo.png" alt="BetterLife" className="h-11 w-11 rounded-full object-contain relative z-10 filter drop-shadow-md" />
          </div>
          <span className={`text-xl sm:text-2xl font-black tracking-tighter transition-colors duration-300 ${scrolled ? 'text-slate-800' : 'text-white'}`}>
            Better<span className="text-blue-500 group-hover:text-blue-400 transition-colors">Life</span>
          </span>
        </Link>

        <div className="hidden md:flex gap-1 items-center">
          {navLinks.map(item => (
            <Link
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={`min-h-11 inline-flex items-center px-5 py-2 rounded-full text-sm font-bold transition-all relative group ${scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white/80 hover:text-white'}`}
            >
              <span className="relative z-10">{item}</span>
              <span className="absolute inset-0 bg-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
            </Link>
          ))}

          <div className="w-[1px] h-6 bg-slate-400/20 mx-4"></div>

          {!token ? (
            <Link
              to="/login"
              className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border ${scrolled ? 'bg-slate-900 text-white border-transparent shadow-lg' : 'bg-white/10 text-white border-white/20 backdrop-blur-md'}`}
            >
              Sign In
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={goToDashboard}
                className="flex items-center gap-2 bg-slate-900/90 hover:bg-black text-white px-6 py-2.5 rounded-2xl font-bold backdrop-blur-xl transition-all border border-white/10"
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                Dashboard
              </button>
              <button
                onClick={logout}
                className="px-4 py-2.5 rounded-2xl text-sm font-bold transition-all text-slate-500 border border-transparent hover:border-red-500/20 hover:text-red-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          className={`md:hidden shrink-0 w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-xl border transition-all ${scrolled ? 'bg-white border-slate-200' : 'bg-white/10 border-white/20'}`}
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {[
            open ? 'translateY(8px) rotate(45deg)' : 'none',
            null,
            open ? 'translateY(-8px) rotate(-45deg)' : 'none',
          ].map((transform, i) => (
            i === 1
              ? <span key={i} className={`w-6 h-0.5 rounded-full transition-all ${scrolled ? 'bg-slate-800' : 'bg-white'}`} style={{ opacity: open ? 0 : 1 }}></span>
              : <span key={i} className={`w-6 h-0.5 rounded-full transition-all ${scrolled ? 'bg-slate-800' : 'bg-white'}`} style={{ transform }}></span>
          ))}
        </button>
      </div>

      {open && (
        <div className="absolute top-full mt-2 left-4 right-4 md:hidden rounded-[2rem] bg-white/90 backdrop-blur-3xl border border-white/50 p-5 sm:p-8 shadow-2xl shadow-blue-900/10">
          <div className="flex flex-col gap-4">
            {navLinks.map(item => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="min-h-11 text-xl sm:text-2xl font-black text-slate-800 hover:text-blue-600 transition-colors flex items-center"
                onClick={() => setOpen(false)}
              >
                {item}
              </Link>
            ))}
            <div className="h-[1px] bg-slate-200/50 my-2"></div>
            {!token ? (
              <Link
                to="/login"
                className="flex items-center justify-center w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-600/30"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            ) : (
              <div className="flex flex-col gap-3">
                <button
                  onClick={goToDashboard}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold"
                >
                  Dashboard
                </button>
                <button
                  onClick={logout}
                  className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-bold border border-red-100"
                >
                  Logout Account
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
