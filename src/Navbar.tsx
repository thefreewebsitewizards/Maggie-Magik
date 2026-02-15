import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/useAuth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const { user, logout, hasAccess, membershipLoading } = useAuth();
  const isAdmin = user?.email === 'maggie@admin.com';
  const galleryHref = user && !membershipLoading && (isAdmin || hasAccess) ? '/gallery' : '/#plans';

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const handlePlansNav = (event: React.MouseEvent) => {
    handleNavClick();
    if (galleryHref === '/#plans' && window.location.pathname === '/') {
      event.preventDefault();
      const section = document.getElementById('subscription-plans');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate('/#plans');
      }
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-dark bg-background-dark/95 backdrop-blur-md">
      <div className="layout-container flex justify-center">
        <div className="flex w-full max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-4 text-white">
            <Link to="/" className="size-12">
              <img src="/maggie-logo.png" alt="Saint of San Diego Logo" className="size-full object-contain" />
            </Link>
            <h2 className="text-white text-xl font-bold leading-tight tracking-tight">Saint of San Diego</h2>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-center gap-8">
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/" onClick={handleNavClick}>Home</Link>
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to={galleryHref} onClick={handlePlansNav}>Gallery</Link>
            {/* <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/album-details">Albums</Link> */}
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/about-contact" onClick={handleNavClick}>About</Link>
            {isAdmin && <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/admin" onClick={handleNavClick}>Admin</Link>}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex gap-3 items-center">
            {user ? (
              <>
                <span className="text-sm text-gray-300">{user.email}</span>
                <button onClick={handleLogout} className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-surface-dark px-4 text-white hover:bg-surface-dark/80 border border-border-dark transition-all">
                  <span className="text-sm font-bold truncate">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/signup-login" state={{ mode: 'login' }} className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-surface-dark px-4 text-white hover:bg-surface-dark/80 border border-border-dark transition-all">
                  <span className="text-sm font-bold truncate">Login</span>
                </Link>
                <Link to="/signup-login" state={{ mode: 'signup' }} className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
                  <span className="text-sm font-bold truncate">Join Now</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={buttonRef}
            className="md:hidden text-white p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <span className="material-symbols-outlined text-2xl">close</span>
            ) : (
              <span className="material-symbols-outlined text-2xl">menu</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 w-full bg-background-dark/95 backdrop-blur-md border-b border-border-dark shadow-xl md:hidden flex flex-col p-4 gap-4"
        >
          <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium py-2 border-b border-white/10" to="/" onClick={handleNavClick}>Home</Link>
          <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium py-2 border-b border-white/10" to={galleryHref} onClick={handlePlansNav}>Gallery</Link>
          {/* <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium py-2 border-b border-white/10" to="/album-details">Albums</Link> */}
          <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium py-2 border-b border-white/10" to="/about-contact" onClick={handleNavClick}>About</Link>
          {isAdmin && <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium py-2 border-b border-white/10" to="/admin" onClick={handleNavClick}>Admin</Link>}
          
          <div className="flex flex-col gap-3 mt-2">
            {user ? (
              <button onClick={handleLogout} className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-surface-dark px-4 text-white hover:bg-surface-dark/80 border border-border-dark transition-all">
                <span className="text-base font-bold truncate">Logout ({user.email})</span>
              </button>
            ) : (
              <>
                <Link to="/signup-login" state={{ mode: 'login' }} onClick={handleNavClick} className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-surface-dark px-4 text-white hover:bg-surface-dark/80 border border-border-dark transition-all">
                  <span className="text-base font-bold truncate">Login</span>
                </Link>
                <Link to="/signup-login" state={{ mode: 'signup' }} onClick={handleNavClick} className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
                  <span className="text-base font-bold truncate">Join Now</span>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
