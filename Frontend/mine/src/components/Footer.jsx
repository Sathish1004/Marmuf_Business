import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-blue/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-full px-6 sm:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-4 mb-8 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 flex items-center justify-center bg-white/5 group-hover:scale-110 transition-transform duration-500">
                <img src="/image.png" alt="M" className="w-full h-full object-cover scale-[2.2] object-center" />
              </div>
              <span className="text-2xl font-bold tracking-tighter uppercase text-white">
                MARMUF
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm mb-10 text-[15px] font-light">
              Designing the future through construction excellence, interior innovation, and cutting-edge software solutions. Your strategic partner in digital and physical growth.
            </p>
            <div className="flex gap-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all shadow-sm">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-8">Strategic Segments</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-sky-blue transition-all text-[15px]">Intelligence Hub</Link></li>
              <li><Link to="/business/construction" className="text-gray-400 hover:text-sky-blue transition-all text-[15px]">Construction</Link></li>
              <li><Link to="/business/interior" className="text-gray-400 hover:text-sky-blue transition-all text-[15px]">Interior Design</Link></li>
              <li><Link to="/business/software" className="text-gray-400 hover:text-sky-blue transition-all text-[15px]">Software Services</Link></li>
              <li><Link to="/business/marketing" className="text-gray-400 hover:text-sky-blue transition-all text-[15px]">Growth Marketing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-8">Direct Outreach</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin className="w-5 h-5 text-sky-blue flex-shrink-0 mt-0.5" />
                <span className="text-[14px]">123 Business Avenue, Strategic Park, Corporate Hub</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Phone className="w-5 h-5 text-sky-blue flex-shrink-0" />
                <span className="text-[14px]">+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400">
                <Mail className="w-5 h-5 text-sky-blue flex-shrink-0" />
                <span className="text-[14px]">strategy@marmuf.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-[13px] text-gray-500 font-medium">
          <p>© 2026 Marmuf Enterprise. All rights reserved.</p>
          <div className="flex gap-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-all">Privacy Protocol</a>
            <a href="#" className="hover:text-white transition-all">Service Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
