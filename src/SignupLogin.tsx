import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SignupLogin = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.mode) {
      setActiveTab(location.state.mode);
    }
  }, [location]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Welcome back! You are now logged in.");
    navigate('/gallery');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Account created successfully! Welcome to Maggie Magik.");
    navigate('/gallery');
  };

  return (
    <div className="font-display bg-background-dark text-white min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#181112]/90 via-[#181112]/80 to-[#181112] z-10"></div>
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
                  />
                </div>
              </div>
              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-white">Password</label>
                  <a className="text-xs text-primary hover:text-red-400 font-medium transition-colors" href="#">Forgot password?</a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">lock</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-10 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="••••••••" 
                    type="password"
                  />
                  <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-white" type="button">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </button>
                </div>
              </div>
              {/* Submit Button */}
              <button className="w-full h-12 bg-primary hover:bg-red-700 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mt-2">
                <span>Enter Gallery</span>
                <span className="material-symbols-outlined text-[20px]">login</span>
              </button>
            </form>

            {/* SIGNUP FORM */}
            <form className={`flex flex-col gap-5 ${activeTab === 'signup' ? 'block' : 'hidden'}`} onSubmit={handleSignup}>
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">mail</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-4 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="you@example.com" 
                    type="email"
                  />
                </div>
              </div>
              {/* Create Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Create Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">lock</span>
                  </div>
                  <input 
                    className="w-full h-12 bg-input-bg border border-transparent rounded-lg pl-11 pr-4 text-white placeholder-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                    placeholder="Min. 8 characters" 
                    type="password"
                  />
                </div>
              </div>
              {/* Age Verification Checkbox */}
              <div className="flex items-start gap-3 p-3 rounded-lg bg-input-bg/50 border border-white/5">
                <div className="flex items-center h-5">
                  <input 
                    className="w-4 h-4 rounded border-gray-600 bg-[#261a1c] text-primary focus:ring-primary focus:ring-offset-gray-900" 
                    id="age-check" 
                    type="checkbox"
                  />
                </div>
                <div className="text-xs text-text-muted">
                  <label className="font-medium text-white" htmlFor="age-check">I confirm I am over 18 years of age.</label>
                  <p className="mt-1">By joining, you agree to our Terms of Service and Privacy Policy.</p>
                </div>
              </div>
              {/* Submit Button */}
              <button className="w-full h-12 bg-primary hover:bg-red-700 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mt-1">
                <span>Create Account</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </form>

            {/* Social Login Divider */}
            <div className="relative flex py-6 items-center">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="flex-shrink-0 mx-4 text-xs text-text-muted font-medium uppercase tracking-wider">Or continue with</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 h-10 bg-[#38292b] hover:bg-[#4d3a3d] border border-[#38292b] rounded-lg transition-colors text-white text-sm font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"></path>
                </svg>
                <span>Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 h-10 bg-[#38292b] hover:bg-[#4d3a3d] border border-[#38292b] rounded-lg transition-colors text-white text-sm font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.392.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.592 1.25-3.598 1.995-5.76 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.093 7.14 2.093 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z"></path>
                </svg>
                <span>Twitter</span>
              </button>
            </div>
          </div>

          {/* Security Footer */}
          <div className="px-8 py-4 bg-[#1f1517] text-center border-t border-white/5">
            <div className="flex items-center justify-center gap-2 text-text-muted text-xs">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              <span>256-bit SSL Encrypted Connection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupLogin;
