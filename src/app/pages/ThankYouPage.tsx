import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PartyPopper, CheckCircle, Smartphone, Mail, Globe, Share2, RefreshCcw } from 'lucide-react';
import { Button, Card, TrustBadge } from '../components/ui/core';
import { useProgress } from '../context/ProgressContext';

export const ThankYouPage: React.FC = () => {
  const navigate = useNavigate();
  const { resetSession } = useProgress();

  const handleRestart = () => {
    if (confirm('Apakah Anda ingin mengulang edukasi? Data progress Anda saat ini akan dihapus.')) {
      resetSession();
      navigate('/app');
    }
  };

  return (
    <div className="space-y-10 py-8 text-center">
      <div className="relative">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 blur-2xl">
           <PartyPopper size={200} className="text-medical-maroon" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 shadow-lg shadow-green-100/50">
             <CheckCircle size={48} />
          </div>
          <TrustBadge>Selesai</TrustBadge>
          <h2 className="text-4xl font-extrabold text-gray-900">Terima Kasih!</h2>
          <p className="text-lg text-muted-text px-6">
            Anda telah berhasil menyelesaikan seluruh rangkaian edukasi Red Flag Menstruasi.
          </p>
        </div>
      </div>

      <Card className="bg-surface border-none p-8 space-y-6">
        <h3 className="text-xl font-bold text-medical-maroon">Informasi Penelitian</h3>
        <div className="space-y-4 text-left">
           <ContactItem icon={<Mail size={20} />} label="penelitian@unpad.ac.id" />
           <ContactItem icon={<Smartphone size={20} />} label="+62 812-3456-7890" />
           <ContactItem icon={<Globe size={20} />} label="www.unpad.ac.id" />
        </div>
        <p className="text-xs text-muted-text text-center pt-4 border-t border-border-soft">
           Silakan tangkap layar (screenshot) halaman ini sebagai bukti partisipasi jika diperlukan oleh pengumpul data.
        </p>
      </Card>

      <div className="flex flex-col gap-3">
        <Button fullWidth onClick={() => {}} variant="outline">
          <Share2 size={20} className="mr-2" />
          Bagikan ke Teman
        </Button>
        <button 
          onClick={handleRestart}
          className="flex items-center justify-center text-xs text-muted-text hover:text-medical-maroon transition-colors gap-1 mt-4"
        >
          <RefreshCcw size={14} />
          Mulai Ulang Sesi
        </button>
      </div>

      <div className="pt-10">
         <p className="text-[10px] text-muted-text uppercase tracking-widest font-bold">
            Fakultas Kedokteran UNPAD • 2026
         </p>
      </div>
    </div>
  );
};

const ContactItem = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <div className="flex items-center gap-4 text-gray-700">
    <div className="flex-shrink-0 text-medical-maroon">{icon}</div>
    <span className="text-sm font-medium">{label}</span>
  </div>
);
