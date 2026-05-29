import { motion } from 'framer-motion';
import { QrCode, ClipboardCheck, BookOpen, PenTool, Calendar, AlertTriangle, SplitSquareHorizontal, Stethoscope, ChevronRight } from 'lucide-react';

export function ProcessSteps() {
  const steps = [
    {
      icon: QrCode,
      title: "Scan QR Code",
      desc: "Akses website langsung dari poster penelitian dengan sekali bidik kamera smartphone.",
      color: "bg-primary/5 text-primary"
    },
    {
      icon: ClipboardCheck,
      title: "Beri Persetujuan",
      desc: "Baca informed consent secara digital sebelum mengikuti alur edukasi lebih lanjut.",
      color: "bg-primary/5 text-primary"
    },
    {
      icon: BookOpen,
      title: "Ikuti Edukasi",
      desc: "Pelajari materi dengan alur interaktif yang sederhana dan sangat mudah dipahami.",
      color: "bg-primary/5 text-primary"
    },
    {
      icon: PenTool,
      title: "Isi Evaluasi",
      desc: "Selesaikan posttest singkat dan evaluasi media untuk mendukung data penelitian.",
      color: "bg-primary/5 text-primary"
    }
  ];

  return (
    <section id="alur" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-4 block">Participant Workflow</span>
          <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 tracking-tight">Alur singkat untuk peserta</h2>
          <p className="text-lg text-text-muted max-w-2xl leading-relaxed font-medium">Dirancang untuk memudahkan pengalaman belajar yang efisien, terarah, dan ramah pengguna.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[40px] shadow-sm border border-border-accent/40 hover:shadow-viedoc-hover transition-all group flex flex-col h-full"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm`}>
                <step.icon size={32} />
              </div>
              <h3 className="text-2xl font-black text-text-main mb-4 tracking-tight">{step.title}</h3>
              <p className="text-text-muted mb-8 text-sm flex-grow leading-[1.6] font-medium">{step.desc}</p>
              <div className="flex items-center gap-2 text-primary font-bold text-xs cursor-pointer group/link pt-4 border-t border-gray-50 uppercase tracking-widest">
                Detail Langkah
                <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationModules() {
  const modules = [
    {
      icon: Calendar,
      title: "Menstruasi Normal",
      desc: "Pahami siklus, durasi, dan gejala menstruasi yang umum terjadi pada wanita usia reproduksi.",
      highlight: false
    },
    {
      icon: AlertTriangle,
      title: "Red Flag Menstruasi",
      desc: "Kenali tanda bahaya yang perlu diperhatikan dengan serius dan tidak boleh diabaikan.",
      highlight: true
    },
    {
      icon: SplitSquareHorizontal,
      title: "Myth vs Fact",
      desc: "Bongkar informasi yang salah dan pahami fakta medis sebenarnya seputar menstruasi.",
      highlight: false
    },
    {
      icon: Stethoscope,
      title: "Kapan Konsultasi",
      desc: "Ketahui indikasi klinis kapan saat yang tepat untuk berdiskusi dengan tenaga kesehatan.",
      highlight: false
    }
  ];

  return (
    <section id="edukasi" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-4 block">Medical Curriculum</span>
            <h2 className="text-4xl md:text-6xl font-black text-text-main mb-6 tracking-tight leading-[1.1]">Materi edukasi yang tersedia</h2>
            <p className="text-lg text-text-muted leading-relaxed font-medium">Kurikulum terstruktur berdasarkan literatur medis terkini untuk meningkatkan literasi kesehatan reproduksi.</p>
          </div>
          <button className="bg-surface text-primary px-10 py-4 rounded-full font-bold text-sm border border-primary/10 hover:bg-secondary/20 transition-all uppercase tracking-widest">
            Semua Modul
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {modules.map((mod, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-10 rounded-[48px] border ${
                mod.highlight 
                ? 'bg-primary text-white border-primary shadow-[0_40px_80px_-20px_rgba(139,30,63,0.3)]' 
                : 'bg-white text-text-main border-border-accent/40 shadow-sm hover:shadow-viedoc'
              } transition-all cursor-pointer group flex flex-col`}
            >
              <div className={`w-16 h-16 ${mod.highlight ? 'bg-white/20' : 'bg-primary/5'} rounded-2xl flex items-center justify-center mb-10`}>
                <mod.icon size={32} className={mod.highlight ? 'text-white' : 'text-primary'} />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight leading-tight">{mod.title}</h3>
              <p className={`text-sm mb-12 leading-relaxed font-medium flex-grow ${mod.highlight ? 'text-white/80' : 'text-text-muted'}`}>{mod.desc}</p>
              <div className={`flex items-center gap-2 font-bold text-[10px] uppercase tracking-widest ${mod.highlight ? 'text-white' : 'text-primary'}`}>
                Pelajari Modul <ChevronRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
