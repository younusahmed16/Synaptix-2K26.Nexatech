import { Link } from 'react-router-dom';
import { BrainCircuit, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary/20 p-2 rounded-xl">
                <BrainCircuit className="w-6 h-6 text-primary" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">SkillBridge AI</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Smart. Transparent. Skill-First Opportunity Matching. We connect ambitious talent with forward-thinking companies using explainable AI.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary/20 hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary/20 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary/20 hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 tracking-wide uppercase text-sm">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/#how-it-works" className="hover:text-primary transition-colors text-sm">How It Works</Link></li>
              <li><Link to="/discover" className="hover:text-primary transition-colors text-sm">Discover</Link></li>
              <li><Link to="/pricing" className="hover:text-primary transition-colors text-sm">Pricing</Link></li>
              <li><Link to="/security" className="hover:text-primary transition-colors text-sm">Security</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 tracking-wide uppercase text-sm">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-primary transition-colors text-sm">About</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors text-sm">Careers</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors text-sm">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 tracking-wide uppercase text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="/privacy" className="hover:text-primary transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors text-sm">Terms</Link></li>
              <li><Link to="/data-security" className="hover:text-primary transition-colors text-sm">Data Security</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} SkillBridge AI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <span>Made with precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
