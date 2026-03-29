import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ onLoginClick }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const businessLinks = [
    { name: 'Construction', path: '/business/construction' },
    { name: 'Interior Design', path: '/business/interior' },
    { name: 'Software Services', path: '/business/software' },
    { name: 'Digital Marketing', path: '/business/marketing' },
  ];

  return (
    <nav className="bg-white sticky top-0 z-[100] border-b border-lavender-blue/10 shadow-sm py-2">
      <div className="max-w-full px-6 sm:px-12">
        <div className="flex justify-between items-center h-24">
          {/* Left: Logo & Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              {/* Specialized M-Icon Extraction */}
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-lavender-blue/20 bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                <img 
                  src="/image.png" 
                  alt="M Logo" 
                  className="w-full h-full object-cover scale-[2.2] object-center" 
                />
              </div>
              <span className="text-2xl font-bold tracking-tighter uppercase text-text-dark">
                MARMUF
              </span>
            </Link>
          </div>

          {/* Right: Links & Login */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-text-dark hover:text-blossom-pink font-semibold text-sm uppercase tracking-widest transition-all">
              Home
            </Link>
            <a href="#why-choose-us" className="text-text-dark hover:text-blossom-pink font-semibold text-sm uppercase tracking-widest transition-all">
              Why Choose Us
            </a>
            
            <div className="relative group/biz">
              <button 
                onMouseEnter={() => setIsDropdownOpen(true)}
                className="flex items-center gap-2 text-text-dark hover:text-blossom-pink font-semibold text-sm uppercase tracking-widest transition-all"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                What we serve <ChevronDown className="w-4 h-4 text-lavender-blue" />
              </button>
              
              {isDropdownOpen && (
                <div 
                  onMouseLeave={() => setIsDropdownOpen(false)}
                  className="absolute left-0 mt-4 w-64 rounded-3xl bg-white shadow-2xl ring-1 ring-lavender-blue/10 animate-in fade-in slide-in-from-top-4 duration-300 overflow-hidden"
                >
                  <div className="py-3">
                    {businessLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-6 py-4 text-sm font-semibold text-text-dark hover:bg-sky-blue/20 hover:text-blossom-pink transition-all border-l-4 border-transparent hover:border-blossom-pink"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={onLoginClick}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 text-white font-bold text-[12px] tracking-[0.2em] uppercase shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:scale-95 transition-all relative overflow-hidden group/admin"
            >
              <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover/admin:translate-x-[100%] transition-transform duration-1000 skew-x-[-25deg]" />
              <span className="relative z-10">Admin Center</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
