import React, { useState } from 'react';
import { Shield, Lock, Mail, User as UserIcon, CheckCircle2, ArrowRight, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../common/Button';

export const AuthPage: React.FC = () => {
  const { login, register } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const [isLoginView, setIsLoginView] = useState(true);
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('admin@leadpulse.com');
  const [loginPassword, setLoginPassword] = useState('password123');
  
  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regRole, setRegRole] = useState<'admin' | 'sales'>('sales');
  const [regPassword, setRegPassword] = useState('password123');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await login(loginEmail.trim());
    } catch (err) {
      setError((err as Error).message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      if (!regName.trim() || !regEmail.trim()) {
        setError('Please provide name and email');
        return;
      }
      await register(regName.trim(), regEmail.trim(), regRole);
    } catch (err) {
      setError((err as Error).message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const selectDemoAccount = (email: string) => {
    setLoginEmail(email);
    setLoginPassword('password123');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Absolute theme toggle button in top right */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={toggleDarkMode}
          className="p-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-105 transition transform cursor-pointer flex items-center gap-2 text-xs font-semibold"
          title="Toggle light and dark mode"
        >
          {isDarkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
          <span className="hidden sm:inline">{isDarkMode ? 'Bright Mode' : 'Dark Mode'}</span>
        </button>
      </div>

      {/* Left side: Premium Branding & Feature showcase */}
      <div className="w-full md:w-5/12 lg:w-1/2 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white p-8 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white font-black text-2xl tracking-wider">
              LP
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight">LeadPulse</span>
              <span className="ml-2 px-2.5 py-0.5 text-[10px] font-black uppercase bg-indigo-500/30 text-indigo-300 rounded-lg border border-indigo-500/40 tracking-wider">
                Enterprise MERN
              </span>
            </div>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black leading-tight tracking-tight mb-6 bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
            Enterprise Lead Management Dashboard
          </h1>
          <p className="text-indigo-200 text-base lg:text-lg mb-10 max-w-xl leading-relaxed">
            Secure, scalable, clean-architecture MERN dashboard built for high-performance sales teams. Filter, qualify, and convert leads with absolute precision.
          </p>

          <div className="space-y-4">
            {[
              'Secure JWT-based Authentication & Password Hashing',
              'Role-Based Access Control (Admin vs Sales User)',
              'Advanced Multi-Filtering & Debounced Regex Search',
              'Backend Pagination Metadata & Instant CSV Export',
              'Local Storage Persistence for Flawless Session Retention',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3.5 text-slate-200 text-sm font-medium">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 pt-12 border-t border-indigo-800/60 mt-12 text-xs text-indigo-300/80 flex items-center justify-between">
          <span>React 19 &bull; TypeScript &bull; Tailwind CSS v4 &bull; Node &bull; MongoDB</span>
          <span>Version 2.0</span>
        </div>
      </div>

      {/* Right side: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16 relative z-10">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-indigo-950/10 dark:shadow-none border border-slate-100 dark:border-slate-800 p-8 lg:p-10 transition-all">
          {/* View Switcher Tabs */}
          <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl mb-8">
            <button
              onClick={() => { setIsLoginView(true); setError(null); }}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition cursor-pointer ${
                isLoginView 
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsLoginView(false); setError(null); }}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition cursor-pointer ${
                !isLoginView 
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-400 text-xs font-semibold rounded-2xl animate-shake">
              {error}
            </div>
          )}

          {isLoginView ? (
            /* ================= LOGIN FORM ================= */
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Welcome back</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Please enter your account details below</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@leadpulse.com"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition font-mono"
                  />
                </div>
              </div>

              {/* Fast One-Click Demo Credentials */}
              <div className="bg-indigo-50/70 dark:bg-indigo-950/40 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-900 text-xs mt-6">
                <span className="font-bold text-indigo-900 dark:text-indigo-200 block mb-2">⚡ Quick 1-Click Demo Accounts:</span>
                <div className="space-y-2 font-mono">
                  <button
                    type="button"
                    onClick={() => selectDemoAccount('admin@leadpulse.com')}
                    className="w-full text-left p-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 rounded-xl border border-indigo-200 dark:border-indigo-800 flex items-center justify-between transition cursor-pointer shadow-2xs"
                  >
                    <span className="flex items-center gap-2">
                      <Shield size={14} className="text-indigo-600 dark:text-indigo-400" />
                      <span>admin@leadpulse.com</span>
                    </span>
                    <span className="text-[10px] bg-indigo-100 dark:bg-indigo-900 font-sans font-bold text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-lg tracking-wider uppercase">Admin</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectDemoAccount('sales@leadpulse.com')}
                    className="w-full text-left p-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between transition cursor-pointer shadow-2xs"
                  >
                    <span className="flex items-center gap-2">
                      <UserIcon size={14} className="text-slate-500 dark:text-slate-400" />
                      <span>sales@leadpulse.com</span>
                    </span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-700 font-sans font-bold text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-lg tracking-wider uppercase">Sales User</span>
                  </button>
                </div>
              </div>

              <Button variant="primary" size="lg" type="submit" isLoading={isLoading} className="w-full mt-4 py-3.5 shadow-md shadow-indigo-600/30 font-bold rounded-2xl">
                <span>Sign In to Dashboard</span>
                <ArrowRight size={18} />
              </Button>
            </form>
          ) : (
            /* ================= REGISTER FORM ================= */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Create your account</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Get instant access to lead tracking tools</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <UserIcon size={18} />
                  </div>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Vikram Malhotra"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="vikram@enterprise.com"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Account Role
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Shield size={18} />
                  </div>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value as 'admin' | 'sales')}
                    className="w-full pl-10 pr-8 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394A3B8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.65rem_auto] bg-[position:right_1rem_center] bg-no-repeat"
                  >
                    <option value="sales">Sales User (Read / Update leads)</option>
                    <option value="admin">Admin (Full Access + Lead Deletion)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition font-mono"
                  />
                </div>
              </div>

              <Button variant="primary" size="lg" type="submit" isLoading={isLoading} className="w-full mt-6 py-3.5 shadow-md shadow-indigo-600/30 font-bold rounded-2xl">
                <span>Complete Registration</span>
                <ArrowRight size={18} />
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
