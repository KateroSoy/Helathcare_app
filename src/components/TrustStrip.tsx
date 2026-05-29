import { motion } from 'framer-motion';

export default function TrustStrip() {
  const logos = [
    "FK Unpad",
    "Tim Peneliti",
    "Pembimbing Akademik",
    "Edukasi Kesehatan",
    "Media QR Code",
    "Reproductive Health"
  ];

  return (
    <section className="py-16 bg-white border-y border-border-accent/40 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#8B1E3F_0.5px,transparent_0.5px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <p className="text-[11px] font-black text-text-muted/60 uppercase tracking-[0.25em] mb-12">
          Dikembangkan untuk edukasi dan penelitian akademik
        </p>
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-10 md:gap-x-24">
          {logos.map((logo, index) => (
            <motion.div 
              key={logo}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 1 }}
              className="text-xl md:text-2xl font-black text-text-main opacity-[0.25] hover:opacity-100 transition-opacity cursor-default tracking-tighter grayscale"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
