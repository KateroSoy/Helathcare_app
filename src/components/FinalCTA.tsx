import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-32 bg-white px-6">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto bg-primary rounded-[64px] p-16 md:p-32 text-center relative overflow-hidden shadow-[0_60px_120px_-20px_rgba(139,30,63,0.4)]"
      >
        {/* Glow Effect */}
        <div className="absolute top-0 right-0 w-[60%] h-[120%] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-secondary/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-[11px] font-black text-white/60 uppercase tracking-[0.3em] mb-8 inline-block">Join the Research</span>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Mulai edukasi <br /><span className="italic opacity-80">Red Flag Menstruasi</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-16 font-medium leading-relaxed">
            Pelajari tanda bahaya menstruasi melalui alur edukasi singkat, terstruktur, dan mudah dipahami dari smartphone Anda.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="w-full sm:w-auto bg-white hover:bg-surface text-primary px-12 py-6 rounded-full text-xl font-bold transition-all shadow-2xl hover:shadow-white/20 active:scale-95 flex items-center justify-center gap-3 group">
              Mulai Edukasi
              <Play size={24} fill="currentColor" className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white border border-white/30 px-12 py-6 rounded-full text-xl font-bold transition-all active:scale-95">
              Informed Consent
            </button>
          </div>

          <p className="mt-16 text-[10px] uppercase font-black tracking-widest text-white/40 max-w-lg mx-auto leading-relaxed">
            Informasi ini bertujuan sebagai edukasi dan tidak menggantikan konsultasi dengan tenaga kesehatan profesional.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 border-t border-border-accent/40 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
          <div className="lg:col-span-6 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-6 transition-transform hover:scale-105 cursor-pointer">
               <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20">R</div>
               <div className="flex flex-col">
                  <span className="font-black text-primary text-xl tracking-tighter leading-none">Red Flag Menstruasi</span>
                  <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">Research Education Platform</span>
               </div>
            </div>
            <p className="text-sm text-text-muted max-w-sm leading-relaxed font-medium">
              Proyek penelitian akademik Fakultas Kedokteran Universitas Padjadjaran untuk meningkatkan literasi kesehatan reproduksi wanita.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col gap-6">
               <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Navigasi</span>
               <div className="flex flex-col gap-4 text-sm font-bold text-text-main">
                  <a href="#edukasi" className="hover:text-primary transition-colors">Modul Edukasi</a>
                  <a href="#alur" className="hover:text-primary transition-colors">Alur Penelitian</a>
                  <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
               </div>
            </div>
            <div className="flex flex-col gap-6">
               <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Kemitraan</span>
               <div className="flex flex-col gap-4 text-sm font-bold text-text-main">
                  <a href="#" className="hover:text-primary transition-colors">FK Unpad</a>
                  <a href="#" className="hover:text-primary transition-colors">Bimbingan</a>
                  <a href="#" className="hover:text-primary transition-colors">Etika Penelitian</a>
               </div>
            </div>
            <div className="flex flex-col gap-6 col-span-2 sm:col-span-1">
               <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Kontak</span>
               <div className="flex flex-col gap-4 text-sm font-bold text-text-main">
                  <a href="#" className="hover:text-primary transition-colors">Email Peneliti</a>
                  <a href="#" className="hover:text-primary transition-colors">Bantuan Teknis</a>
               </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-black tracking-[0.3em] text-text-muted/40 border-t border-border-accent/10 pt-10 text-center md:text-left">
          <p>© 2026 Red Flag Menstruasi. Academic Project.</p>
          <div className="flex gap-8">
             <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
