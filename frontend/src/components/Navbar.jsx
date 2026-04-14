import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, History, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-brand-400 flex items-center justify-center group-hover:bg-brand-300 transition-colors">
              <Zap size={16} className="text-zinc-950" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-lg text-zinc-100">
              SkillScan <span className="text-brand-400">AI</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className={`nav-link flex items-center gap-1.5 ${isActive('/dashboard') ? 'nav-link-active' : ''}`}
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
                <Link
                  to="/history"
                  className={`nav-link flex items-center gap-1.5 ${isActive('/history') ? 'nav-link-active' : ''}`}
                >
                  <History size={15} />
                  History
                </Link>
                <div className="flex items-center gap-3 ml-2 pl-4 border-l border-zinc-800">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-medium text-zinc-300">{user.name}</span>
                    <span className="text-xs text-zinc-500 font-mono">{user.analysisCount} analyses</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-all"
                    title="Log out"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Log in</Link>
                <Link
                  to="/register"
                  className="bg-brand-400 hover:bg-brand-300 text-zinc-950 font-semibold font-display text-sm px-4 py-2 rounded-lg transition-colors"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
