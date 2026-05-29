import { motion } from 'framer-motion';
import { Smartphone, Zap, Heart, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Features() {
  return (
    <div className="space-y-48 py-32 overflow-hidden">
      {/* Section 6 - Easy to use. Mobile optimized. */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Viedoc Style Visual: Image inside very rounded frame with floating UI */}
          <div className="aspect-[4/5] md:aspect-square bg-surface rounded-[64px] relative overflow-hidden shadow-2xl">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160550-217359f42f8c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-multiply transition-transform duration-1000 hover:scale-105" />
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />

             {/* Floating UI Elements */}
             <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-12 right-12 bg-white/90 backdrop-blur pb-8 pt-8 px-10 rounded-[32px] shadow-2xl z-10 border border-white/50"
             >
               <div className="flex flex-col items-center gap-3">
                 <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                   <Zap size={24} fill="white" />
                 </div>
                 <div className="text-center">
                    <span className="block text-2xl font-black text-text-main leading-none mb-1">5–10m</span>
                    <span className="text-[10px] text-text-muted font-black uppercase tracking-[0.2em]">Selesai</span>
                 </div>
               </div>
             </motion.div>

             <motion.div 
               animate={{ y: [0, 20, 0] }}
               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
               className="absolute bottom-12 left-12 glass-card p-6 rounded-[32px] shadow-2xl z-10"
             >
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                   <Heart size={24} fill="currentColor" />
                 </div>
                 <div>
                   <span className="block text-sm font-black text-text-main">Bahasa Empati</span>
                   <span className="text-[10px] text-text-muted font-bold">Mudah dipahami publik</span>
                 </div>
               </div>
             </motion.div>
          </div>
          
          {/* Subtle decoration elements */}
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-secondary/20 rounded-full blur-3xl -z-10" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col"
        >
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-6 inline-block">Mobile Experience</span>
          <h2 className="text-4xl md:text-6xl font-black text-text-main mb-8 leading-[1.1] tracking-tight">Mudah dipahami.<br/>Cepat diselesaikan.</h2>
          <p className="text-xl text-text-muted mb-12 leading-relaxed font-normal">
            Setiap bagian dirancang agar peserta dapat membaca, memahami, dan menyelesaikan rangkaian edukasi tanpa kebingungan, langsung dari perangkat mobile masing-masing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[
              { title: "Gaya Bahasa Sederhana", desc: "Instruksi yang jelas tanpa jargon medis yang rumit." },
              { title: "Navigasi Satu Alur", desc: "Proses linear dari awal hingga posttest selesai." },
              { title: "Target Sentuh Besar", desc: "Tombol yang nyaman untuk layar smartphone kecil." },
              { title: "Visibilitas Progres", desc: "Transparansi langkah yang telah dan akan dilalui." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <CheckCircle2 size={20} />
                </div>
                <h4 className="text-lg font-black text-text-main tracking-tight">{feature.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Section 7 - Built for academic excellence. */}
      <section id="keamanan" className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-12 xl:col-span-7 order-2 lg:order-1 flex flex-col"
        >
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-6 inline-block">Research Integrity</span>
          <h2 className="text-4xl md:text-6xl font-black text-text-main mb-10 leading-[1.1] tracking-tight">Siap untuk kebutuhan penelitian akademik.</h2>
          <p className="text-xl text-text-muted mb-12 leading-relaxed max-w-3xl font-normal">
            Kami memahami pentingnya integritas data. Alur edukasi ini dirancang untuk mendukung partisipasi yang etis, terstruktur, dan mudah dilacak sesuai standar penelitian medis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                title: "Informed Consent Terintegrasi", 
                desc: "Peserta memberikan persetujuan sadar (informed consent) secara digital sebelum memulai proses edukasi.",
                icon: ShieldCheck
              },
              { 
                title: "Kapasitas Tracking Real-time", 
                desc: "Menyediakan data partisipasi yang akurat untuk dianalisis oleh tim peneliti secara kolektif.",
                icon: Zap
              },
              { 
                title: "Enkripsi & Kerahasiaan", 
                desc: "Seluruh data peserta diperlakukan secara rahasia dan anonim untuk kepentingan penelitian saja.",
                icon: Smartphone
              },
              {
                title: "High-Quality Evidence",
                desc: "Menghasilkan data edukasi yang kredibel untuk mendukung temuan penelitian akademik.",
                icon: Heart
              }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-[40px] bg-surface/50 border border-transparent hover:border-border-accent/40 hover:bg-white hover:shadow-viedoc transition-all duration-300 group">
                <div className="w-12 h-12 bg-white shadow-sm border border-border-accent/20 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-6">
                  <item.icon size={24} />
                </div>
                <h4 className="font-black text-text-main text-lg mb-2 tracking-tight">{item.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-12 xl:col-span-5 order-1 lg:order-2 relative"
        >
          <div className="aspect-square bg-primary rounded-[64px] shadow-[0_40px_100px_-20px_rgba(139,30,63,0.3)] overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay group-hover:scale-110 transition-transform duration-[2000ms]" />
            
            {/* Visual Overlay of a Safe Data Interface */}
            <div className="absolute inset-x-8 bottom-8 top-8 flex items-center justify-center">
               <div className="w-full bg-white/95 backdrop-blur-xl rounded-[40px] shadow-3xl p-10 flex flex-col justify-between border border-white/20">
                  <div>
                    <div className="flex items-center justify-between mb-8">
                       <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] px-3 py-1 bg-primary/10 rounded-full">Secure Session</span>
                       <div className="flex gap-1.5">
                          {[1, 2, 3].map(i => <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 3 ? 'bg-gray-200' : 'bg-primary'}`} />)}
                       </div>
                    </div>
                    <div className="space-y-6">
                       <div className="h-2 w-2/3 bg-primary/10 rounded-full overflow-hidden">
                          <motion.div initial={{ x: '-100%' }} animate={{ x: '0%' }} transition={{ duration: 2, repeat: Infinity }} className="w-1/2 h-full bg-primary/40" />
                       </div>
                       <div className="h-2 w-full bg-primary/10 rounded-full" />
                       <div className="h-2 w-1/2 bg-primary/10 rounded-full" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                     <div className="p-4 rounded-2xl bg-primary text-white flex items-center justify-between shadow-lg shadow-primary/20">
                        <span className="text-xs font-black uppercase tracking-widest leading-none">Research ID</span>
                        <span className="text-xs font-mono font-bold">FK-2026-RFM</span>
                     </div>
                     <div className="flex items-center gap-3 text-[10px] font-black text-text-muted uppercase tracking-widest px-2">
                        <ShieldCheck size={12} className="text-green-500" />
                        <span>Encrypted Data Access</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
