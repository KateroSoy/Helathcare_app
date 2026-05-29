import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const experiences = [
    {
      category: "Edukasi Terarah",
      title: "Tidak membingungkan",
      desc: "Peserta diarahkan langkah demi langkah dari awal hingga selesai melalui instruksi yang visual dan interaktif.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
    },
    {
      category: "Aksesibilitas",
      title: "Tidak perlu zoom",
      desc: "Tampilan nyaman dibaca di layar smartphone dengan ukuran font dan tombol yang dioptimalkan untuk akses cepat.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      category: "Nada Bicara",
      title: "Bahasa edukatif",
      desc: "Materi disampaikan secara ringkas, empatik, dan tidak menakut-nakuti, menciptakan ruang belajar yang aman.",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2070&auto=format&fit=crop"
    },
    {
      category: "Integritas",
      title: "Aman untuk penelitian",
      desc: "Struktur halaman mendukung penuh kebutuhan informed consent, pretest, posttest, dan evaluasi media penelitian.",
      image: "https://images.unsplash.com/photo-1526253038957-bce54e05968e?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-32 bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-4 block">Participant Experience</span>
          <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 tracking-tight leading-tight">Dirancang untuk pengalaman<br/>peserta yang nyaman</h2>
          <p className="text-lg text-text-muted font-medium max-w-2xl">Menciptakan ekosistem belajar yang empatik, profesional, dan kredibel secara akademis.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group bg-white rounded-[48px] overflow-hidden border border-border-accent/40 shadow-sm hover:shadow-viedoc-hover transition-all flex flex-col md:flex-row h-full"
            >
              <div className="md:w-2/5 relative overflow-hidden shrink-0">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-64 md:h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-40 group-hover:opacity-0 transition-opacity" />
                <div className="absolute top-6 left-6 w-10 h-10 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center text-primary shadow-lg">
                   <Quote size={20} fill="currentColor" />
                </div>
              </div>
              <div className="p-12 md:w-3/5 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-surface border border-border-accent/60 rounded-full text-[10px] font-black text-primary uppercase tracking-widest mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                    {exp.category}
                  </span>
                  <h3 className="text-2xl font-black text-text-main mb-4 tracking-tight leading-tight">{exp.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-10 font-medium">{exp.desc}</p>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.15em] cursor-pointer border-t border-gray-50 pt-8 group/btn">
                  Eksplorasi Studi <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
