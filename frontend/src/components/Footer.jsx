import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-sky-400">ABS</span>
              <span className="text-white"> Meditech</span>
            </div>
            <p className="text-sm mb-4">
              Expert service and repair for all major ophthalmic equipment brands. 15+ years of trusted service.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-sky-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-sky-400 transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/equipment" className="text-sm hover:text-sky-400 transition-colors">Equipment Store</Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-sky-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-sky-400 transition-colors">Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-sky-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-sm">Zeiss Equipment Service</li>
              <li className="text-sm">Nidek Repair & Maintenance</li>
              <li className="text-sm">Topcon Equipment Service</li>
              <li className="text-sm">Refurbished Equipment</li>
              <li className="text-sm">Genuine Parts Supply</li>
              <li className="text-sm">AMC Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-sky-400 mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:8810361693" className="text-sm hover:text-sky-400 transition-colors">
                    8810361693
                  </a>
                  <p className="text-xs text-slate-400">Mon-Sat: 9 AM - 6 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-sky-400 mt-1 flex-shrink-0" />
                <a href="mailto:abs.meditech2021@gmail.com" className="text-sm hover:text-sky-400 transition-colors break-all">
                  abs.meditech2021@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-sky-400 mt-1 flex-shrink-0" />
                <span className="text-sm">New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2024 ABS Meditech. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="hover:text-sky-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-sky-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
