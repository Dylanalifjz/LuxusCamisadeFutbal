import React from 'react';
import { Globe } from 'lucide-react';

export const NikeFooter: React.FC = () => {
  return (
    <footer className="bg-black text-gray-400 text-xs pt-12 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Link Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-gray-800">
          
          {/* Column 1: Resources */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#store" className="hover:text-white transition-colors">Find A Store</a></li>
              <li><a href="#member" className="hover:text-white transition-colors">Become A Member</a></li>
              <li><a href="#finder" className="hover:text-white transition-colors">Running Shoe Finder</a></li>
              <li><a href="#coaching" className="hover:text-white transition-colors">Nike Coaching</a></li>
              <li><a href="#discounts" className="hover:text-white transition-colors">Education Discounts</a></li>
              <li><a href="#feedback" className="hover:text-white transition-colors">Send Us Feedback</a></li>
            </ul>
          </div>

          {/* Column 2: Help */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Help
            </h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#help" className="hover:text-white transition-colors">Get Help</a></li>
              <li><a href="#order-status" className="hover:text-white transition-colors">Order Status</a></li>
              <li><a href="#delivery" className="hover:text-white transition-colors">Delivery</a></li>
              <li><a href="#returns" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#payment" className="hover:text-white transition-colors">Payment Options</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#about" className="hover:text-white transition-colors">About Nike</a></li>
              <li><a href="#news" className="hover:text-white transition-colors">News</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#investors" className="hover:text-white transition-colors">Investors</a></li>
              <li><a href="#sustainability" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">Impact</a></li>
              <li><a href="#report" className="hover:text-white transition-colors">Report a Concern</a></li>
            </ul>
          </div>

          {/* Column 4: Location & Language */}
          <div className="flex flex-col justify-start md:items-end">
            <div className="flex items-center gap-2 text-white font-bold cursor-pointer hover:opacity-80">
              <Globe className="w-4 h-4 text-gray-300" />
              <span>Indonesia</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-2">
              Layanan Penjualan Resmi Jersey Premium - Luxus Camisa de fútbol
            </p>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
          <p>© 2026 Luxus Camisa de fútbol. All Rights Reserved. Mitra Resmi Jersey Premium Nike, Adidas & Puma.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#guides" className="hover:text-white">Guides</a>
            <a href="#terms" className="hover:text-white">Terms of Sale</a>
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
