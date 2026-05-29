import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    return location.pathname.startsWith(path) && path !== '/';
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-secondary shadow-lg">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-6 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/brand/wild-sports-nutrition-logo.png"
              alt="Wild Sports Nutrition"
              className="h-auto w-[160px] max-w-full shrink-0 rounded-sm object-contain invert sm:w-[190px] lg:w-[220px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="ml-auto hidden items-center justify-end gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`font-body font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'border-b-2 border-accent pb-1 text-white'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          {/* <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/admin/login"
              className="flex items-center space-x-1 text-neutral-600 hover:text-primary transition-colors"
            >
              <User className="h-5 w-5" />
              <span className="font-body text-sm"></span>
            </Link>
          </div> */}

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden rounded-md p-2 text-neutral-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-secondary">
          <div className="px-4 py-3 space-y-3">
             {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-body font-medium py-2 transition-colors ${
                  isActive(item.href)
                    ? 'font-semibold text-white'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))} 
            <hr className="my-3 border-white/10" />
            <Link
              to="/admin/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-2 py-2 text-neutral-600 hover:text-primary transition-colors"
            >
              {/* <User className="h-5 w-5" />
              <span className="font-body">Admin Login</span> */}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
