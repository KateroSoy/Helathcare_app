import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Info, Shield, Users, HelpCircle } from 'lucide-react';
import { Button, Card } from '../components/ui/core';
import { useProgress } from '../context/ProgressContext';

export const ConsentPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateSession } = useProgress();
  const [accepted, setAccepted] = useState(false);

  const handleContinue = () => {
    if (accepted) {
      updateSession({ consentAccepted: true, lastStep: 'consent' });
      navigate('/app/pretest');
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Lembar Persetujuan</h2>
        <p className="text-muted-text mt-2">Partisipasi Anda sangat berarti bagi penelitian kami.</p>
      </div>

      <div className="space-y-4">
        <ConsentSection 
          icon={<Info className="text-blue-500" />} 
          title="Tujuan Penelitian"
          content="Penelitian ini bertujuan untuk mengevaluasi efektivitas website edukasi Red Flag Menstruasi dalam meningkatkan pengetahuan mahasiswi tentang tanda bahaya haid."
        />
        <ConsentSection 
          icon={<Shield className="text-green-500" />} 
          title="Kerahasiaan Data"
          content="Semua jawaban yang Anda berikan akan dijaga kerahasiaannya dan hanya akan ditampilkan dalam bentuk data statistik gabungan (bukan individu)."
        />
        <ConsentSection 
          icon={<Users className="text-purple-500" />} 
          title="Hak Peserta"
          content="Partisipasi bersifat sukarela. Anda berhak menghentikan partisipasi kapan saja tanpa adanya sanksi atau konsekuensi apa pun."
        />
        <ConsentSection 
          icon={<HelpCircle className="text-orange-500" />} 
          title="Kontak Peneliti"
          content="Jika memiliki pertanyaan, Anda dapat menghubungi tim peneliti di Lab FK Unpad atau melalui email penelitian@unpad.ac.id."
        />
      </div>

      <div className="sticky bottom-6 z-10 space-y-4 pt-10">
        <Card 
          onClick={() => setAccepted(!accepted)}
          className={cn(
            "p-5 transition-all active:scale-[0.99]",
            accepted ? "border-medical-maroon bg-surface" : "border-border-soft"
          )}
        >
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors",
              accepted ? "bg-medical-maroon border-medical-maroon" : "border-border-soft"
            )}>
              {accepted && <Check size={16} className="text-white" />}
            </div>
            <p className="text-sm font-medium leading-relaxed">
              Saya telah membaca dan memahami informasi di atas serta bersedia berpartisipasi.
            </p>
          </div>
        </Card>

        <Button 
          fullWidth 
          disabled={!accepted}
          onClick={handleContinue}
          className="shadow-lg shadow-medical-maroon/10"
        >
          Lanjutkan ke Pretest
        </Button>
      </div>
    </div>
  );
};

const ConsentSection = ({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) => (
  <Card className="p-5 border-none shadow-none bg-surface/50">
    <div className="flex gap-4">
      <div className="flex-shrink-0 mt-1">{icon}</div>
      <div className="space-y-1">
        <h4 className="font-bold text-sm text-gray-900">{title}</h4>
        <p className="text-sm text-muted-text leading-relaxed">{content}</p>
      </div>
    </div>
  </Card>
);

const cn = (...inputs: any[]) => inputs.filter(Boolean).join(' ');
