import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 sm:py-16" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
          <div>
            <h3 className="font-serif font-black text-2xl sm:text-3xl mb-3 sm:mb-4">Kashmir Wanderlust</h3>
            <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
              Your trusted partner for unforgettable journeys from Bangalore to the paradise of Kashmir.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4 text-blue-400">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/#home" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">
                  Home
                </a>
              </li>
              <li>
                <a href="/#about" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4 text-blue-400">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-400 text-sm sm:text-base">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-400 text-xs sm:text-sm break-all">info@kashmirwanderlust.com</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 text-blue-400 flex-shrink-0" />
                <span className="text-slate-400 text-sm sm:text-base">Bangalore, Karnataka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 sm:pt-8 text-center text-slate-400 text-xs sm:text-sm">
          <p>&copy; 2026 Kashmir Wanderlust Travels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
