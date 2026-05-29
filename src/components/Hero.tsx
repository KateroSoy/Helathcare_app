import { motion } from 'framer-motion';
import { CheckCircle2, Play, Calendar, AlertTriangle, Stethoscope, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section className="relative pt-32 pb-24 md:pt-52 md:pb-40 overflow-hidden bg-medical-gradient">
      {/* Background Ornaments - Viedoc Style */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_80%_20%,#F8D7E3_0%,transparent_50%)] opacity-60 pointer-events-none" />
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle Geometric Lines */}
      <svg className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none" viewBox="0 0 100 100">
        <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="0.1" />
        <line x1="20" y1="100" x2="100" y2="20" stroke="currentColor" strokeWidth="0.1" />
        <line x1="50" y1="100" x2="100" y2="50" stroke="currentColor" strokeWidth="0.1" />
      </svg>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:items-start relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="lg:col-span-6 pt-4"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center mb-8">
            {/* Left segment — category tag */}
            <div className="flex items-center gap-2 bg-primary text-white pl-3 pr-4 py-1.5 rounded-l-full">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
              </span>
              <span className="text-[9px] font-black tracking-[0.2em] uppercase">Penelitian</span>
            </div>
            {/* Right segment — label */}
            <div className="flex items-center gap-2 bg-primary/8 border border-primary/15 text-primary pl-4 pr-3 py-1.5 rounded-r-full">
              <span className="text-[11px] font-extrabold tracking-[0.12em] uppercase">Edukasi Kesehatan Reproduksi</span>
              {/* <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles size={9} className="text-primary" />
              </div> */}
            </div>
          </motion.div>

          <motion.h1 variants={itemVariants} className="mb-10">

            {/* "Red Flag" — editorial contrast typography */}
            <span className="flex items-baseline gap-3 md:gap-4 mb-5">
              {/* "Red" — ultra-thin, gradient wash */}
              <span
                className="text-[52px] md:text-[72px] lg:text-[80px] font-extralight leading-none tracking-[-0.02em] select-none"
                style={{
                  background: 'linear-gradient(135deg, #8B1E3F 0%, #c47390 60%, #e8b4c4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Red
              </span>

              {/* thin vertical rule divider */}
              <span className="self-stretch w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent mx-1" />

              {/* "Flag" — bold, solid, brand color */}
              <span className="text-[52px] md:text-[72px] lg:text-[80px] font-bold leading-none tracking-[-0.035em] text-primary">
                Flag
              </span>
            </span>

            {/* gradient separator rule */}
            <span className="block h-px w-full bg-gradient-to-r from-primary/50 via-primary/15 to-transparent mb-6" />

            {/* Main wordmark */}
            <span className="block text-[62px] md:text-[86px] lg:text-[96px] font-semibold text-text-main leading-[0.92] tracking-[-0.04em]">
              Menstruasi
            </span>
          </motion.h1>

          <motion.div variants={itemVariants} className="max-w-xl">
            <p className="text-xl md:text-2xl text-text-main font-semibold mb-6 tracking-tight leading-tight">
              Kenali tanda bahaya menstruasi dan kapan perlu berkonsultasi dengan tenaga kesehatan.
            </p>
            <p className="text-base md:text-lg text-text-muted mb-10 leading-relaxed">
              Media edukasi berbasis penelitian FK Unpad yang dirancang khusus untuk kenyamanan dan keamanan peserta dalam memahami kesehatan reproduksi secara mandiri.
            </p>
          </motion.div>

          <motion.ul variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
            {[
              "Durasi 5–10 menit",
              "Akses QR Code instan",
              "Kerahasiaan data terjamin",
              "Mobile-first design"
            ].map((text) => (
              <li key={text} className="flex items-center gap-3 text-text-main font-bold text-sm">
                <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                  <CheckCircle2 size={12} className="text-white" />
                </div>
                {text}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <button className="w-full sm:w-auto bg-primary hover:bg-primary-light text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 group">
              Mulai Edukasi
              <Play size={20} fill="white" className="group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Demo App Button */}
            <Link
              to="/app"
              className="group w-full sm:w-auto relative overflow-hidden flex items-center justify-center gap-3 px-8 py-5 rounded-full text-base font-bold transition-all border-2 border-primary/20 hover:border-primary/50 bg-white hover:bg-primary/4 text-primary active:scale-95"
            >
              {/* animated gradient shimmer */}
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
              <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <Play size={13} fill="currentColor" className="text-primary ml-0.5" />
              </span>
              Lihat Demo App
              <ArrowUpRight size={16} className="opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="lg:col-span-6 relative"
        >
          {/* Main Interface Mockup - Viedoc Inspired */}
          <div className="relative w-full max-w-[640px] mx-auto lg:ml-auto">
            <div className="bg-white rounded-[40px] shadow-[0_40px_100px_-20px_rgba(139,30,63,0.15)] border border-gray-100/50 overflow-hidden relative z-20">
              {/* Toolbar */}
              <div className="h-10 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between px-6">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/30" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/30" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/30" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-black text-primary tracking-widest uppercase">Live Research Mode</span>
                </div>
              </div>

              <div className="p-10">
                <div className="flex items-start justify-between mb-12">
                  <div>
                    <span className="inline-block px-3 py-1 bg-surface border border-primary/10 rounded-full text-[10px] font-black text-primary uppercase tracking-widest mb-3">Module Overview</span>
                    <h3 className="text-3xl font-black text-text-main tracking-tight">Red Flag Tracker</h3>
                  </div>
                  <div className="w-16 h-16 bg-white shadow-xl shadow-primary/5 rounded-3xl border border-border-accent/40 flex items-center justify-center text-primary group">
                    <Calendar size={32} className="group-hover:scale-110 transition-transform" />
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="p-6 rounded-3xl border border-border-accent/40 bg-surface/50">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <p className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">Informed Consent</p>
                        <p className="font-bold text-text-main">Status: Approved</p>
                      </div>
                      <span className="text-sm font-black text-primary">1 / 1</span>
                    </div>
                    <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-gray-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: 1 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 rounded-3xl border border-gray-100 bg-white hover:shadow-xl transition-all group cursor-pointer">
                      <div className="w-10 h-10 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
                        <AlertTriangle size={20} />
                      </div>
                      <p className="font-black text-text-main text-sm">Red Flags</p>
                    </div>
                    <div className="p-6 rounded-3xl border border-gray-100 bg-white hover:shadow-xl transition-all group cursor-pointer">
                      <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Stethoscope size={20} />
                      </div>
                      <p className="font-black text-text-main text-sm">Consultation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -right-8 md:-right-16 bg-white p-6 rounded-[32px] shadow-2xl border border-gray-100 z-30"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-green-600 uppercase tracking-widest leading-none mb-1">Safety First</p>
                  <p className="text-lg font-black text-text-main">Audit Ready</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 md:-left-20 glass-card p-8 rounded-[40px] shadow-2xl z-30 hidden md:block"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-12">
                  <span className="text-xs font-black text-text-muted uppercase tracking-widest">Mobile Progress</span>
                  <span className="text-xs font-black text-primary">35%</span>
                </div>
                <div className="flex gap-2">
                  {[1, 1, 1, 0, 0, 0, 0].map((active, i) => (
                    <div
                      key={i}
                      className={`w-8 h-1.5 rounded-full ${active ? 'bg-primary' : 'bg-primary/10'}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Decorative Grid Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(#8B1E3F_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.05] pointer-events-none -z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
