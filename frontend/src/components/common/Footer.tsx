import React from 'react';
import { Cpu, ShieldCheck } from 'lucide-react';
import { APP_CONFIG } from '../../utils/constants';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Cpu className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">
                {APP_CONFIG.name}
              </p>
              <p className="text-xs text-slate-500">
                {APP_CONFIG.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Multi-Tenant Architecture
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span>FastAPI + React + MySQL</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span>RAG & LLM Ready</span>
          </div>

          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {APP_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
