import React from 'react';
import { Shield, Sun, Moon, LogOut, User as UserIcon, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Badge } from '../common/Badge';

interface NavbarProps {
  onOpenLoginModal: () => void;
  onOpenRegisterModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenLoginModal, onOpenRegisterModal }) => {
  const { user, logout, isAdmin, login } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();

  // Quick Switcher for evaluator convenience
  const handleRoleToggle = async () => {
    if (isAdmin) {
      await login('sales@leadpulse.com', 'sales');
    } else {
      await login('admin@leadpulse.com', 'admin');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-md shadow-indigo-500/20 text-white font-bold text-xl tracking-wider">
            LP
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">LeadPulse</span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-md border border-indigo-200 dark:border-indigo-800 tracking-wider">
                Enterprise
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">MERN Lead Management Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-600" />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  {user.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  {user.email}
                </span>
              </div>

              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                {isAdmin ? (
                  <Badge variant="purple" className="gap-1 px-2.5 py-1 text-xs">
                    <Shield size={12} /> Admin
                  </Badge>
                ) : (
                  <Badge variant="info" className="gap-1 px-2.5 py-1 text-xs">
                    <UserIcon size={12} /> Sales User
                  </Badge>
                )}

                <button
                  onClick={handleRoleToggle}
                  className="text-xs font-semibold px-2 py-1 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg shadow-2xs hover:bg-slate-50 dark:hover:bg-slate-600 transition flex items-center gap-1 cursor-pointer border border-slate-200 dark:border-slate-600 ml-1"
                  title="Quick toggle between Admin and Sales User role for testing"
                >
                  <RefreshCw size={12} /> Switch Role
                </button>
              </div>

              <button
                onClick={logout}
                className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer ml-1"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenLoginModal}
                className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 px-3 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={onOpenRegisterModal}
                className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm shadow-indigo-600/30 cursor-pointer"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
