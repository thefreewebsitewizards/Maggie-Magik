import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-border-dark bg-background-dark py-12">
      <div className="layout-container flex justify-center px-6 lg:px-40">
        <div className="flex flex-col items-center gap-8 w-full max-w-[960px]">
          <div className="flex items-center gap-2 text-white opacity-50">
            <div className="size-6">
              <svg className="size-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C14.1346 4 10.615 5.94478 10.615 5.94478C7.30529 7.32428 6.14419 8.27911 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.9645 4.99695 15.2993 6.14419 16.2427C7.30529 17.1975 8.86463 17.9682 10.615 18.577C14.1346 19.8012 18.867 20.5217 24 20.5217C29.133 20.5217 33.8654 19.8012 37.385 18.577C39.1354 17.9682 40.6947 17.1975 41.8558 16.2427C43.003 15.2993 44 13.9645 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4Z" fill="currentColor"></path>
                <path d="M24 44C29.133 44 33.8654 43.2794 37.385 42.0552C39.1354 41.4464 40.6947 40.6757 41.8558 39.7209C43.003 38.7775 44 37.4427 44 35.7391V12.2609C44 13.9645 43.003 15.2993 41.8558 16.2427C40.6947 17.1975 39.1354 17.9682 37.385 18.577C33.8654 19.8012 29.133 20.5217 24 20.5217C18.867 20.5217 14.1346 19.8012 10.615 18.577C8.86463 17.9682 7.30529 17.1975 6.14419 16.2427C4.99695 15.2993 3.99999 13.9645 3.99999 12.2609V35.7391C3.99999 37.4427 4.99695 38.7775 6.14419 39.7209C7.30529 40.6757 8.86463 41.4464 10.615 42.0552C14.1346 43.2794 18.867 44 24 44Z" fill="currentColor" fillOpacity="0.5"></path>
              </svg>
            </div>
            <span className="text-lg font-bold">Maggie Magik</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">Terms of Service</Link>
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">Privacy Policy</Link>
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">2257 Compliance</Link>
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">Support</Link>
          </div>
          <div className="text-center text-xs text-gray-500 max-w-lg">
            <p className="mb-2 uppercase font-bold tracking-widest text-primary/70">18+ Adults Only</p>
            <p>© 2024 Maggie Magik. All rights reserved. All models appearing on this website were 18 years of age or older at the time of photography.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
