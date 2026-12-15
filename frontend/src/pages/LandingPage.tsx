import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Layers,
  Network,
  Shield,
  FileSearch,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Server,
  Code2,
  Sparkles
} from 'lucide-react';
import { APP_CONFIG } from '../utils/constants';
import { useHealthCheck } from '../hooks/useHealthCheck';

export const LandingPage: React.FC = () => {
  const { data: health, loading, error, refetch } = useHealthCheck();
  const [modalOpen, setModalOpen] = useState(false);

  const capabilities = [
    {
      icon: <Bot className="h-6 w-6 text-cyan-400" />,
      title: 'AI Classification & Priority Prediction',
      description:
        'Machine learning models automatically classify inbound complaints, determine urgency, and predict resolution SLAs based on historical incident patterns.',
    },
    {
      icon: <FileSearch className="h-6 w-6 text-blue-400" />,
      title: 'Structure-Aware RAG',
      description:
        'Contextual retrieval-augmented generation cross-references organisational documents, runbooks, and previous resolution histories to guide engineers.',
    },
    {
      icon: <Network className="h-6 w-6 text-indigo-400" />,
      title: 'Intelligent Team Routing',
      description:
        'Semantic duplicate ticket detection and workload-aware routing ensure tickets reach the most relevant support team and engineer without manual triage.',
    },
    {
      icon: <Shield className="h-6 w-6 text-emerald-400" />,
      title: 'Multi-Tenant Enterprise Isolation',
      description:
        'Complete data segregation, organisation-specific administration, and custom SLAs designed for scalable enterprise helpdesks.',
    },
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-slate-950 text-slate-100">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-500/10 via-blue-500/5 to-transparent pointer-events-none blur-3xl" />
      <div className="absolute -top-40 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 flex-1 flex flex-col justify-center">
        
        {/* Top Status & Health Badge */}
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs shadow-inner">
            <span className="flex h-2 w-2 relative">
              {loading ? (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              ) : health?.status === 'healthy' ? (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              ) : (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  loading
                    ? 'bg-amber-400'
                    : health?.status === 'healthy'
                    ? 'bg-emerald-500'
                    : 'bg-rose-500'
                }`}
              />
            </span>
            <span className="text-slate-300 font-medium">
              {loading
                ? 'Connecting to FastAPI Backend...'
                : health?.status === 'healthy'
                ? `Backend Online (v${health.version})`
                : 'Backend API Unreachable'}
            </span>
            <button
              onClick={() => refetch()}
              title="Refresh status"
              className="text-slate-500 hover:text-slate-300 transition-colors ml-1"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-medium mb-6">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Next-Gen Helpdesk Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              {APP_CONFIG.name}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-slate-200 mb-4 tracking-normal">
            {APP_CONFIG.tagline}
          </p>

          <p className="text-base text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {APP_CONFIG.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => setModalOpen(true)}
              type="button"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-600/25 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="http://localhost:8000/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 hover:text-white transition-all"
            >
              <Code2 className="h-4 w-4 text-cyan-400" />
              <span>Explore REST API</span>
            </a>
          </div>
        </div>

        {/* Live Architecture Verification Panel */}
        <div className="max-w-4xl mx-auto w-full mb-16">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">System Architecture Gateway</h3>
                  <p className="text-xs text-slate-400">Live communication test between React frontend and FastAPI backend</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-mono">Endpoint: /api/v1/health</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/60">
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block mb-1">
                  Backend Status
                </span>
                <div className="flex items-center gap-2">
                  {loading ? (
                    <span className="text-sm text-amber-400 font-medium">Checking...</span>
                  ) : health?.status === 'healthy' ? (
                    <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Healthy & Connected</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-sm font-medium text-rose-400">
                      <AlertCircle className="h-4 w-4" />
                      <span>Disconnected</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/60">
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block mb-1">
                  Environment
                </span>
                <span className="text-sm font-mono text-cyan-400">
                  {health ? health.environment : 'development'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/60">
                <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block mb-1">
                  Database & Storage
                </span>
                <span className="text-sm font-mono text-slate-300">
                  MySQL 8.0 (Ready)
                </span>
              </div>
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-lg bg-rose-950/30 border border-rose-800/50 text-xs text-rose-300 flex items-center justify-between">
                <span>Backend communication error: {error}</span>
                <button
                  onClick={() => refetch()}
                  className="underline hover:text-white ml-2"
                >
                  Retry
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Core Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full">
          {capabilities.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/90 transition-all hover:-translate-y-0.5"
            >
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 w-fit mb-4">
                {item.icon}
              </div>
              <h3 className="text-sm font-semibold text-slate-100 mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Get Started Phase Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-600/20 border border-cyan-500/30 text-cyan-400">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Foundation Ready</h3>
                <p className="text-xs text-slate-400">Phase 1 Architecture Initialized</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              The project foundation and core architecture have been cleanly established:
            </p>

            <ul className="text-xs text-slate-400 space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>FastAPI backend with CORS, Pydantic & SQLAlchemy setup</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>React 19 + TypeScript + Vite + Tailwind CSS configured</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Clean directory structure separating AI, Database, and API</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Future AI integration slots prepared for Ollama, Qwen/Llama & Qdrant</span>
              </li>
            </ul>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
