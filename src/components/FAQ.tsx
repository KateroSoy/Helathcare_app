import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Apa itu Red Flag Menstruasi?",
      a: "Red Flag Menstruasi adalah istilah medis untuk tanda-tanda atau gejala pada siklus menstruasi yang tidak normal dan memerlukan perhatian medis segera, seperti pendarahan yang sangat hebat (menorrhagia) atau nyeri panggul yang melumpuhkan."
    },
    {
      q: "Apakah website ini menggantikan konsultasi dokter?",
      a: "Sama sekali tidak. Website ini bertujuan murni sebagai media edukasi dan skrining awal mandiri. Jika Anda menemukan tanda bahaya, sangat disarankan untuk segera melakukan pemeriksaan langsung ke dokter spesialis Kandungan (Obsgyn)."
    },
    {
      q: "Bagaimana kerahasiaan data saya dijaga?",
      a: "Data Anda adalah prioritas hukum dan etik kami. Seluruh informasi partisipasi dikumpulkan secara anonim melalui enkripsi data dan hanya digunakan untuk analisis trend penelitian akademik di lingkungan FK Unpad."
    },
    {
      q: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan edukasi?",
      a: "Seluruh rangkaian materi, mulai dari membaca informed consent hingga mengisi evaluasi singkat di akhir, dirancang untuk dapat diselesaikan dalam waktu kurang dari 10 menit."
    },
    {
      q: "Apakah website ini kompatibel dengan smartphone?",
      a: "Ya, platform ini dibangun dengan prinsip 'Mobile-First'. Tampilan, navigasi, dan keterbacaan teks telah dioptimalkan secara khusus untuk pengguna smartphone baik Android maupun iOS."
    }
  ];

  return (
    <section id="faq" className="py-32 bg-surface">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-4 block">Knowledge Base</span>
          <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 tracking-tight">Pertanyaan Umum</h2>
          <p className="text-lg text-text-muted font-medium italic">Informasi edukatif berbasis literatur medis terpercaya.</p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="bg-white rounded-[32px] border border-border-accent/40 overflow-hidden shadow-sm hover:shadow-viedoc transition-shadow"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-10 py-8 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-black text-text-main group-hover:text-primary transition-colors tracking-tight">{faq.q}</span>
                <div className={`shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${openIndex === i ? 'bg-primary text-white scale-110' : 'bg-surface text-primary'}`}>
                  {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="px-10 pb-10 text-text-muted text-base leading-relaxed border-t border-border-accent/10 pt-6 font-medium">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
