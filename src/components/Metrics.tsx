import { motion } from 'framer-motion';

export default function Metrics() {
  const stats = [
    { value: "5–10", label: "menit estimasi durasi", suffix: "" },
    { value: "4", label: "modul edukasi utama", suffix: "" },
    { value: "7", label: "langkah alur penelitian", suffix: "" },
    { value: "100", label: "mobile-first experience", suffix: "%" }
  ];

  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-center group relative p-4 h-full"
            >
              <div className="mb-4">
                <span className="text-6xl md:text-8xl font-black text-primary tracking-tighter inline-block relative">
                  {stat.value}{stat.suffix}
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.8 }}
                    className="absolute -bottom-2 left-0 h-2 bg-secondary/40 rounded-full -z-10" 
                  />
                </span>
              </div>
              <p className="text-xs font-black text-text-muted uppercase tracking-[0.2em] leading-relaxed max-w-[140px] mx-auto">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
