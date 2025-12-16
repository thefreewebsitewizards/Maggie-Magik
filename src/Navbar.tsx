import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-dark bg-background-dark/95 backdrop-blur-md">
      <div className="layout-container flex justify-center">
        <div className="flex w-full max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-4 text-white">
            <Link to="/" className="size-8 text-primary">
              <svg className="size-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C14.1346 4 10.615 5.94478 10.615 5.94478C7.30529 7.32428 6.14419 8.27911 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.9645 4.99695 15.2993 6.14419 16.2427C7.30529 17.1975 8.86463 17.9682 10.615 18.577C14.1346 19.8012 18.867 20.5217 24 20.5217C29.133 20.5217 33.8654 19.8012 37.385 18.577C39.1354 17.9682 40.6947 17.1975 41.8558 16.2427C43.003 15.2993 44 13.9645 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4Z" fill="currentColor"></path>
                <path d="M24 44C29.133 44 33.8654 43.2794 37.385 42.0552C39.1354 41.4464 40.6947 40.6757 41.8558 39.7209C43.003 38.7775 44 37.4427 44 35.7391V12.2609C44 13.9645 43.003 15.2993 41.8558 16.2427C40.6947 17.1975 39.1354 17.9682 37.385 18.577C33.8654 19.8012 29.133 20.5217 24 20.5217C18.867 20.5217 14.1346 19.8012 10.615 18.577C8.86463 17.9682 7.30529 17.1975 6.14419 16.2427C4.99695 15.2993 3.99999 13.9645 3.99999 12.2609V35.7391C3.99999 37.4427 4.99695 38.7775 6.14419 39.7209C7.30529 40.6757 8.86463 41.4464 10.615 42.0552C14.1346 43.2794 18.867 44 24 44Z" fill="currentColor" fillOpacity="0.5"></path>
              </svg>
            </Link>
            <h2 className="text-white text-xl font-bold leading-tight tracking-tight">Maggie Magik</h2>
          </div>
          <div className="hidden md:flex flex-1 justify-center gap-8">
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/">Home</Link>
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/gallery">Gallery</Link>
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/album-details">Albums</Link>
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/about-contact">About</Link>
            <Link className="text-white/80 hover:text-primary transition-colors text-sm font-medium" to="/admin">Admin</Link>
          </div>
          <div className="flex gap-3">
            <Link to="/signup-login" className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-surface-dark px-4 text-white hover:bg-surface-dark/80 border border-border-dark transition-all">
              <span className="text-sm font-bold truncate">Login</span>
            </Link>
            <Link to="/signup-login" className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
              <span className="text-sm font-bold truncate">Join Now</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
