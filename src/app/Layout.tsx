import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Info, CloudCheck, Cloud } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar, cn } from './ui/core';

const STEPS = [
  { id: '/', label: 'Mulai' },
  { id: '/consent', label: 'Persetujuan' },
  { id: '/pretest', label: 'Pretest' },
  { id: '/education', label: 'Materi' },
  { id: '/posttest', label: 'Posttest' },
  { id: '/evaluation', label: 'Evaluasi' },
  { id: '/thank-you', label: 'Selesai' },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isSaving } = useProgress();

  const currentStepIndex = STEPS.findIndex(s => s.id === pathname || pathname.startsWith(s.id + '/'));
  const progress = ((currentStepIndex + 1) / STEPS.length) * 100;
  const showBack = currentStepIndex > 0 && currentStepIndex < STEPS.length - 1;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border-soft">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button 
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-medical-maroon hover:bg-soft-pink rounded-full transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-medical-maroon flex items-center justify-center text-white font-bold text-xs">
                FK
              </div>
              <div className="w-8 h-8 rounded-lg border border-medical-maroon flex items-center justify-center text-medical-maroon font-bold text-xs italic">
                RF
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
           <div className={cn(
             "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-medium transition-all",
             isSaving ? "text-muted-text" : "text-green-600 bg-green-50"
           )}>
             {isSaving ? <Cloud size={12} className="animate-pulse" /> : <CloudCheck size={12} />}
             <span>{isSaving ? 'Menyimpan...' : 'Tersimpan'}</span>
           </div>
           <button className="p-2 text-medical-maroon hover:bg-soft-pink rounded-full transition-colors">
              <Info size={20} />
           </button>
        </div>
      </div>
      <ProgressBar progress={progress} />
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 py-8 bg-surface border-t border-border-soft">
      <div className="max-w-md mx-auto px-6 text-center">
        <div className="flex justify-center gap-6 mb-6 opacity-30 grayscale contrast-125">
          <div className="text-sm font-bold uppercase tracking-widest">FK UNPAD</div>
          <div className="text-sm font-bold uppercase tracking-widest">RESEARCH 2026</div>
        </div>
        <p className="text-xs text-muted-text leading-relaxed mt-4">
          Penelitian tesis Fakultas Kedokteran<br/>
          Universitas Padjadjaran<br/>
          © 2026 Tim Peneliti Red Flag Menstruasi
        </p>
      </div>
    </footer>
  );
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-hidden">
      <Header />
      <main className="flex-1 w-full max-w-md mx-auto px-5 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={useLocation().pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};
