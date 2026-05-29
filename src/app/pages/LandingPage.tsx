import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, BookOpen, AlertCircle, Smartphone } from 'lucide-react';
import { Button, Card, TrustBadge } from '../components/ui/core';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative pt-8 px-2 overflow-visible">
        {/* Ambient background blob */}
        <div className="absolute -top-10 -right-20 w-64 h-64 bg-soft-pink blur-[80px] opacity-40 rounded-full -z-10" />
        
        <div className="space-y-6">
          <TrustBadge>Penelitian FK Unpad • 2026</TrustBadge>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#2D2D2D] tracking-tight leading-[1.1]">
            Digital Health <br />
            <span className="text-medical-maroon">Education</span> for Menstrual Safety.
          </h1>
          
          <p className="text-lg text-muted-text max-w-sm leading-relaxed">
            Kenali tanda bahaya menstruasi dan kelola kesehatan reproduksi Anda dengan panduan medis yang terstruktur.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-2xl" onClick={() => navigate('/app/consent')}>
              Mulai Edukasi
              <ArrowRight size={20} className="ml-2" />
            </Button>
            <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-2xl border border-border-soft">
              <Clock size={16} className="text-medical-maroon" />
              <span className="text-xs font-bold text-medical-maroon">5-10 MENIT</span>
            </div>
          </div>
        </div>

        {/* Floating Mockup (Viedoc Style) */}
        <div className="mt-12 relative">
          <div className="absolute inset-0 bg-medical-maroon/5 blur-3xl rounded-full -z-10" />
          <Card className="p-0 overflow-hidden border-2 border-border-soft aspect-[4/3] relative bg-white shadow-2xl rounded-[2.5rem]">
            {/* Mock Dashboard UI */}
            <div className="h-full flex flex-col">
              <div className="h-10 border-b border-border-soft flex items-center px-6 gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <div className="w-2 h-2 rounded-full bg-yellow-400" />
                <div className="w-2 h-2 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 p-6 space-y-4">
                <div className="flex justify-between items-start">
                   <div className="space-y-2">
                     <div className="h-5 w-32 bg-medical-maroon/10 rounded-lg" />
                     <div className="h-3 w-48 bg-gray-100 rounded-lg" />
                   </div>
                   <div className="w-10 h-10 rounded-full bg-soft-pink" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-surface rounded-2xl border border-border-soft" />
                  <div className="h-24 bg-surface rounded-2xl border border-border-soft" />
                </div>
                <div className="h-12 bg-medical-maroon/20 rounded-2xl w-full" />
              </div>
            </div>
          </Card>
          
          {/* Floating Small Indicators */}
          <div className="absolute -top-6 -right-4 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-border-soft animate-bounce duration-[3s]">
            <AlertCircle className="text-medical-maroon" size={28} />
          </div>
        </div>
      </section>

      {/* Institutional Strip */}
      <section className="px-2">
        <p className="text-[10px] font-bold text-muted-text uppercase tracking-widest text-center mb-6">Berkolaborasi Dengan</p>
        <div className="flex justify-around items-center opacity-40 grayscale contrast-125">
          <div className="text-xs font-black">FK UNPAD</div>
          <div className="text-xs font-black">LITBANG</div>
          <div className="text-xs font-black">RSSH</div>
        </div>
      </section>

      {/* Solution Grid (Viedoc Modular Style) */}
      <section className="space-y-6 px-1">
        <div className="space-y-2">
           <h2 className="text-2xl font-bold tracking-tight">Solusi Edukasi</h2>
           <p className="text-sm text-muted-text">Materi yang disusun secara profesional dan mudah dipahami.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          <SolutionCard 
            icon={<BookOpen size={24} />} 
            title="Edukasi Terstruktur" 
            desc="Meliputi siklus normal, tanda bahaya, hingga mitos vs fakta."
            color="bg-purple-50"
          />
          <SolutionCard 
            icon={<ShieldCheck size={24} />} 
            title="Sesuai Standar Medis" 
            desc="Seluruh konten telah divalidasi oleh pakar kesehatan reproduksi."
            color="bg-blue-50"
          />
          <SolutionCard 
            icon={<Smartphone size={24} />} 
            title="Akses Dimana Saja" 
            desc="Dioptimalkan untuk pengalaman mobile-first yang mulus."
            color="bg-green-50"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-medical-maroon rounded-[2.5rem] p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10" />
        <div className="space-y-8">
           <div className="border-b border-white/10 pb-6">
              <h3 className="text-3xl font-extrabold mb-2">Penelitian Terpercaya</h3>
              <p className="text-white/70 text-sm">Media edukasi ini merupakan bagian dari riset ilmiah resmi.</p>
           </div>
           <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-extrabold">4</p>
                <p className="text-xs text-white/60 font-medium uppercase mt-1">Modul Utama</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold">128+</p>
                <p className="text-xs text-white/60 font-medium uppercase mt-1">Partisipan</p>
              </div>
           </div>
           <Button variant="secondary" fullWidth onClick={() => navigate('/app/consent')}>
              Mulai Sekarang
           </Button>
        </div>
      </section>

      {/* Footer Info */}
      <section className="text-center px-4">
        <p className="text-[10px] text-muted-text uppercase font-bold tracking-[0.2em] mb-4">FAKULTAS KEDOKTERAN UNIVERSITAS PADJADJARAN</p>
        <p className="text-xs text-muted-text/80 px-6 leading-relaxed">
          Platform ini dirancang untuk mempermudah deteksi dini masalah kesehatan reproduksi bagi mahasiswi.
        </p>
      </section>
    </div>
  );
};

const SolutionCard = ({ icon, title, desc, color }: { icon: React.ReactNode, title: string, desc: string, color: string }) => (
  <Card className="group relative overflow-hidden p-8 border-none bg-surface hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-medical-maroon mb-6 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <div className="space-y-2">
      <h4 className="font-extrabold text-xl text-gray-900 leading-tight">{title}</h4>
      <p className="text-sm text-muted-text leading-relaxed font-medium">{desc}</p>
    </div>
  </Card>
);

