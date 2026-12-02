import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sparkles, FileText, LogIn, ArrowLeft, ChevronRight, ShieldCheck, CalendarPlus } from 'lucide-react';
import { HillgroveGPTView } from './HillgroveGPTView';
import { ConsentFormGeneratorView } from './ConsentFormGeneratorView';
import { RamsWriterView } from './RamsWriterView';
import { CreateProgrammeModal } from './CreateProgrammeModal';

type PublicTool = 'plan' | 'rams' | 'pg-letter' | 'social';

const TOOL_TITLES: Record<PublicTool, string> = {
  plan: 'Plan a programme',
  rams: 'RAMS Writer',
  'pg-letter': 'PG Letter Writer',
  social: 'Social Media Writer',
};

// Public landing page: anyone can use the RAMS, PG Letter and Social Media writers without
// signing in. Student Leadership Committee members log in for the full planner.
// Prototype sign-in: the login button does not check anything yet; real Google sign-in
// will be connected closer to launch.
export const LoginScreen: React.FC = () => {
  const { signIn } = useAuth();
  const [activeTool, setActiveTool] = useState<PublicTool | null>(null);

  if (activeTool) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
            <button
              onClick={() => setActiveTool(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-emerald-700 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Helpful Hillgrover</span>
            </button>
            <span className="text-sm font-bold text-slate-900 truncate">{TOOL_TITLES[activeTool]}</span>
          </div>
        </header>
        <main className="flex-1">
          {activeTool === 'plan' && (
            <CreateProgrammeModal isOpen publicMode onClose={() => setActiveTool(null)} onCreated={() => setActiveTool(null)} />
          )}
          {activeTool === 'rams' && <RamsWriterView />}
          {activeTool === 'pg-letter' && <ConsentFormGeneratorView />}
          {activeTool === 'social' && <HillgroveGPTView />}
        </main>
      </div>
    );
  }

  const choices = [
    { key: 'rams', label: 'RAMS Writer', hint: 'Risk assessments for programmes', icon: ShieldCheck, onClick: () => setActiveTool('rams') },
    { key: 'pg-letter', label: 'PG Letter Writer', hint: 'Parents Gateway letters on the school template', icon: FileText, onClick: () => setActiveTool('pg-letter') },
    { key: 'social', label: 'Social Media Writer', hint: 'Posts and captions for school channels', icon: Sparkles, onClick: () => setActiveTool('social') },
    { key: 'login', label: 'Login', hint: 'For allowlisted users only', icon: LogIn, onClick: signIn },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl text-center">
        {/* Helpful Hillgrover brand (bear and name) is the page heading */}
        <h1>
          <img
            src="/helpful_hillgrover_brand.png"
            alt="Helpful Hillgrover, Programme Planner"
            className="w-full max-w-md sm:max-w-lg mx-auto"
          />
        </h1>
        <p className="mt-3 text-sm text-slate-600 max-w-md mx-auto">
          Helping Hillgrove teachers to write risk assessments, parent letters and social media posts.
        </p>

        <div className="mt-8 space-y-2.5 max-w-md mx-auto">
          {/* Plan a programme: drafts the RAMS, PG letter and social media post together */}
          <button
            onClick={() => setActiveTool('plan')}
            className="w-full flex items-center gap-3 px-5 py-5 rounded-2xl text-left transition shadow-sm bg-emerald-700 hover:bg-emerald-800 text-white"
          >
            <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <CalendarPlus className="w-6 h-6" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-[17px] font-bold">Plan a programme</span>
              <span className="block text-[13px] text-emerald-50">Drafts the RAMS, PG letter and social media post together</span>
            </span>
            <ChevronRight className="w-5 h-5 shrink-0 text-emerald-100" />
          </button>

          <p className="pt-2 text-[12px] font-semibold uppercase tracking-wider text-slate-400">Or write one document</p>
          {choices.filter(c => c.key !== 'login').map(({ key, label, hint, icon: Icon, onClick }) => (
            <button
              key={key}
              onClick={onClick}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition border bg-white border-slate-200 text-slate-900 hover:border-emerald-400 hover:bg-emerald-50"
            >
              <Icon className="w-[18px] h-[18px] shrink-0 text-emerald-600" />
              <span className="flex-1 min-w-0 flex items-baseline gap-2">
                <span className="font-semibold text-[14px] whitespace-nowrap">{label}</span>
                <span className="hidden sm:block text-[12px] text-slate-500 truncate">{hint}</span>
              </span>
              <ChevronRight className="w-4 h-4 shrink-0 text-slate-300" />
            </button>
          ))}

          {choices.filter(c => c.key === 'login').map(({ key, label, hint, icon: Icon, onClick }) => (
            <button
              key={key}
              onClick={onClick}
              className="w-full mt-3 flex items-center gap-3 px-5 py-3.5 rounded-2xl text-left transition shadow-2xs border bg-slate-900 border-slate-900 text-white hover:bg-slate-800"
            >
              <Icon className="w-5 h-5 shrink-0 text-emerald-300" />
              <span className="flex-1 min-w-0">
                <span className="block font-semibold">{label}</span>
                <span className="block text-xs text-slate-300">{hint}</span>
              </span>
              <ChevronRight className="w-4 h-4 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
