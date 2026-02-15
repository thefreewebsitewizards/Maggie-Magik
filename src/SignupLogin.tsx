import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/useAuth';
import { auth, callFunction } from './firebaseConfig';
import { STORE_ID } from './constants';
import Toast from './components/Toast';

const SignupLogin = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup } = useAuth();
  const ADMIN_EMAIL = 'maggie@admin.com';

  useEffect(() => {
    if (location.state && location.state.mode) {
      setActiveTab(location.state.mode);
    }
  }, [location]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      if (email === ADMIN_EMAIL) {
        try {
          await callFunction('bootstrapAdminClaims', STORE_ID, {});
        } catch (err: unknown) {
          const errorCode = (err as { code?: string })?.code;
          if (errorCode !== 'functions/failed-precondition') {
            throw err;
          }
        }
        await auth.currentUser?.getIdToken(true);
      } else {
        await callFunction('assignCustomerClaims', STORE_ID, {});
        await auth.currentUser?.getIdToken(true);
      }
      setToast({ message: "Welcome back! You are now logged in.", type: 'success' });
      setTimeout(() => navigate(email === ADMIN_EMAIL ? '/admin' : '/gallery'), 1500);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error(err);
      setError('Failed to log in: ' + message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(email, password);
      if (email === ADMIN_EMAIL) {
        try {
          await callFunction('bootstrapAdminClaims', STORE_ID, {});
        } catch (err: unknown) {
          const errorCode = (err as { code?: string })?.code;
          if (errorCode !== 'functions/failed-precondition') {
            throw err;
          }
        }
        await auth.currentUser?.getIdToken(true);
      } else {
        await callFunction('assignCustomerClaims', STORE_ID, {});
        await auth.currentUser?.getIdToken(true);
      }
      setToast({ message: "Account created successfully! Welcome to Saint of San Diego.", type: 'success' });
      setTimeout(() => navigate('/gallery'), 1500);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error(err);
      setError('Failed to create account: ' + message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-dark text-white min-h-screen flex flex-col relative overflow-hidden">
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/90 via-background-dark/80 to-background-dark z-10"></div>
        <img 
          alt="Atmospheric background" 
          className="w-full h-full object-cover opacity-40" 
          data-alt="Abstract artistic silhouette of curves and shadows in red light" 
          src="/WhatsApp Image 2025-12-16 at 19.45.34.jpeg"
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-[480px] glass-panel rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-fade-in-up">
          {/* Headline */}
          <div className="pt-8 pb-4 text-center px-8">
            <h1 className="text-3xl font-bold text-white mb-2">Member Access</h1>
            <p className="text-text-muted text-sm">Enter the sanctuary of exclusive art.</p>
          </div>

          {/* Tabs */}
          <div className="px-8 mb-6">
            <div className="flex border-b border-white/10 relative">
              <button 
                className="flex-1 pb-4 text-center relative group" 
                onClick={() => setActiveTab('login')}
              >
                <span className={activeTab === 'login' 
                  ? "text-white font-bold text-sm tracking-wide" 
                  : "text-text-muted group-hover:text-white transition-colors font-bold text-sm tracking-wide"
                }>
                  Log In
                </span>
                <div className={activeTab === 'login'
                  ? "absolute bottom-0 left-0 w-full h-[2px] bg-primary transition-all duration-300"
                  : "absolute bottom-0 left-0 w-full h-[2px] bg-transparent group-hover:bg-white/20 transition-all duration-300"
                }></div>
              </button>
              <button 
                className="flex-1 pb-4 text-center relative group" 
                onClick={() => setActiveTab('signup')}
              >
                <span className={activeTab === 'signup' 
                  ? "text-white font-bold text-sm tracking-wide" 
                  : "text-text-muted group-hover:text-white transition-colors font-bold text-sm tracking-wide"
                }>
                  Join Now
                </span>
                <div className={activeTab === 'signup'
                  ? "absolute bottom-0 left-0 w-full h-[2px] bg-primary transition-all duration-300"
                  : "absolute bottom-0 left-0 w-full h-[2px] bg-transparent group-hover:bg-white/20 transition-all duration-300"
                }></div>
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mx-8 mb-4 p-3 bg-primary/20 border border-primary/50 rounded text-white text-sm">
              {error}
            </div>
          )}

          {/* Forms Container */}
          <div className="px-8 pb-8">
            {/* LOGIN FORM */}
            <form className={`flex flex-col gap-5 ${activeTab === 'login' ? 'block' : 'hidden'}`} onSubmit={handleLogin}>
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white flex items-center gap-2">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">mail</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-4 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="member@example.com" 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-white flex items-center gap-2">
                    Password
                  </label>
                  <a href="#" className="text-xs text-primary hover:text-primary/80 transition-colors">Forgot Password?</a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">lock</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-4 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="••••••••" 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full h-12 mt-2 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/25 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Logging In...' : 'Log In'}
              </button>
            </form>

            {/* SIGNUP FORM */}
            <form className={`flex flex-col gap-5 ${activeTab === 'signup' ? 'block' : 'hidden'}`} onSubmit={handleSignup}>
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white flex items-center gap-2">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">mail</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-4 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="member@example.com" 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white flex items-center gap-2">
                  Create Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">lock</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-4 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="••••••••" 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3">
                <div className="flex items-center h-5">
                  <input 
                    id="terms" 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-border-dark bg-input-bg text-primary focus:ring-primary focus:ring-offset-background-dark" 
                    required
                  />
                </div>
                <label htmlFor="terms" className="text-xs text-text-muted leading-tight">
                  I certify that I am at least 18 years old and agree to the <a href="#" className="text-white hover:underline">Terms of Service</a>.
                </label>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full h-12 mt-2 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/25 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Join Now'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupLogin;
