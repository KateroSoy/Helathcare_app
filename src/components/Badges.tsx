import { motion } from 'framer-motion';
import { GraduationCap, BookMarked, Smartphone, ShieldCheck, Accessibility, QrCode } from 'lucide-react';

export default function Badges() {
  const badges = [
    { icon: GraduationCap, text: "Academic Research" },
    { icon: BookMarked, text: "Medical Education" },
    { icon: Smartphone, text: "Mobile First" },
    { icon: ShieldCheck, text: "Privacy Aware" },
    { icon: Accessibility, text: "WCAG Friendly" },
    { icon: QrCode, text: "QR Code Ready" }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-4 block">Quality Standards</span>
        <h2 className="text-3xl md:text-4xl font-black text-text-main mb-16 tracking-tight">Dibangun dengan prinsip edukasi medis yang jelas</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {badges.map((badge, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="px-8 py-6 rounded-[32px] border border-border-accent bg-surface/50 flex flex-col items-center justify-center gap-4 shadow-sm hover:shadow-viedoc transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <badge.icon size={28} />
              </div>
              <span className="font-black text-text-main text-xs uppercase tracking-widest">{badge.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
