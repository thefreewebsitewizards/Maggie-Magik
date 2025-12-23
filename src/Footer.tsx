import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-border-dark bg-background-dark py-12">
      <div className="layout-container flex justify-center px-6 lg:px-40">
        <div className="flex flex-col items-center gap-8 w-full max-w-[960px]">
          <div className="flex items-center gap-2 text-white opacity-50">
            <div className="size-6">
              <img src="/maggie-logo.png" alt="Saint of San Diego Logo" className="size-full object-contain" />
            </div>
            <span className="text-lg font-bold">Saint of San Diego</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">Terms of Service</Link>
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">Privacy Policy</Link>
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">2257 Compliance</Link>
            <Link className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about-contact">Support</Link>
          </div>
          <div className="text-center text-xs text-gray-500 max-w-lg">
            <p className="mb-2 uppercase font-bold tracking-widest text-primary/70">18+ Adults Only</p>
            <p>© 2024 Saint of San Diego. All rights reserved. All models appearing on this website were 18 years of age or older at the time of photography.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
