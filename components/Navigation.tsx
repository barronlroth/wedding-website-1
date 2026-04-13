import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, COUPLE_NAME } from '../constants';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen ? 'py-4' : 'py-6'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-8">
        <div className={`px-2 py-3 transition-all duration-500 flex w-full items-center justify-between ${
          isScrolled || isMobileMenuOpen ? 'backdrop-blur-md' : ''
        }`}>
          <a href="#" className={`font-serif text-xl tracking-[0.24em] uppercase transition-colors duration-300 md:text-2xl ${
            isScrolled || isMobileMenuOpen ? 'text-stone-800' : 'text-white'
          }`}>
            {COUPLE_NAME}
          </a>

          <div className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-[11px] font-medium uppercase tracking-[0.24em] transition-colors ${
                  isScrolled || isMobileMenuOpen ? 'text-stone-600 hover:text-stone-900' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <button 
            className={`lg:hidden transition-colors ${isScrolled || isMobileMenuOpen ? 'text-stone-800' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mx-auto mt-3 max-w-6xl px-6 md:px-8 lg:hidden">
          <div className="rounded-[1.5rem] border border-white/50 bg-white/85 p-6 shadow-[0_24px_60px_rgba(56,41,30,0.14)] backdrop-blur-xl">
            <div className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-center text-sm uppercase tracking-[0.24em] text-stone-600 transition-colors hover:text-stone-900"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;