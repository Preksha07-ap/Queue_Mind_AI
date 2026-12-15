import React from 'react';
import { Cpu, Terminal, ArrowRight } from 'lucide-react';
import { APP_CONFIG } from '../../utils/constants';

interface NavbarProps {
  onGetStartedClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onGetStartedClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Cpu className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              {APP_CONFIG.name}
              <span className="text-[10px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-800/80 text-cyan-400">
                v{APP_CONFIG.version}
              </span>
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Enterprise IT Intelligence
            </span>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center space-x-4">
          <a
            href="http://localhost:8000/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/50 transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            FastAPI Swagger Docs
          </a>

          <button
            onClick={onGetStartedClick}
            type="button"
            className="inline-flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-lg transition-all shadow-md shadow-cyan-600/20 active:scale-[0.98] cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
