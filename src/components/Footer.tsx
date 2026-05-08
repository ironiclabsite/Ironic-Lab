import { Link } from 'react-router-dom';
import { Rocket, Mail, Phone, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8" id="main-footer">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white">
                <div className="w-3 h-3 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="text-lg font-display font-bold tracking-tight">Ironic Lab</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              A private AI development team focused on building impactful solutions and training the next generation of builders.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com/ironiclab_site" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors"><Twitter size={20} /></a>
              <a href="https://instagram.com/ironiclab_site" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors"><Instagram size={20} /></a>
              <a href="https://linkedin.com/company/ironiclab-site" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold mb-6 text-sm text-slate-900">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Services</Link></li>
              <li><Link to="/projects" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Projects</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-bold mb-6 text-sm text-slate-900">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Internal Portal</Link></li>
              <li><Link to="/terms" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-slate-500 hover:text-blue-600 text-sm transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold mb-6 text-sm text-slate-900">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-slate-500 text-sm">
                <Mail size={16} className="text-blue-600" />
                <span>hello@ironiclab.site</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500 text-sm">
                <Phone size={16} className="text-blue-600" />
                <span>+250 781822350</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-[10px] text-center md:text-left uppercase tracking-widest font-medium">
            © {currentYear} Ironic Lab Co. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <a href="https://github.com/ironiclab_site" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">GitHub</a>
            <a href="https://linkedin.com/company/ironiclab_site" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">LinkedIn</a>
            <a href="https://instagram.com/ironiclab_site" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
