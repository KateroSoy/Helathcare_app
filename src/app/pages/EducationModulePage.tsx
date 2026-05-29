import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Lightbulb, AlertTriangle, HelpCircle } from 'lucide-react';
import { Button, Card, TrustBadge, cn } from '../components/ui/core';
import { EDUCATION_MODULES } from '../data/content';
import { useProgress } from '../context/ProgressContext';

export const EducationModulePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { session, updateSession } = useProgress();

  const module = EDUCATION_MODULES.find(m => m.slug === slug);
  if (!module) return <div>Module not found</div>;

  const handleComplete = () => {
    const stepId = `edu-${module.slug}`;
    if (!session.completedSteps.includes(stepId)) {
      updateSession({
        completedSteps: [...session.completedSteps, stepId],
        lastStep: stepId
      });
    }
    navigate('/app/education');
  };

  return (
    <div className="space-y-8 pb-32">
      <div className="space-y-4">
        <TrustBadge>Materi {module.id}</TrustBadge>
        <h2 className="text-3xl font-bold text-gray-900 leading-tight">
          {module.title}
        </h2>
      </div>

      <Card className="bg-surface/50 border-none p-5">
        <p className="text-base text-medical-maroon font-medium leading-relaxed italic">
          "{module.summary}"
        </p>
      </Card>

      <div className="space-y-12">
        {module.sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-medical-maroon text-white text-sm flex items-center justify-center">
                {idx + 1}
              </span>
              {section.title}
            </h3>
            <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-4">
              <p>{section.content}</p>
              {section.highlight && (
                <div className="bg-white border-l-4 border-medical-maroon p-4 rounded-r-xl shadow-sm">
                  <p className="font-semibold text-medical-maroon">{section.highlight}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="bg-medical-maroon text-white rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Lightbulb size={120} />
          </div>
          <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Lightbulb size={24} />
            Poin Penting
          </h4>
          <ul className="space-y-4">
            {module.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-white/20 flex-shrink-0 flex items-center justify-center mt-0.5">
                  <Check size={14} />
                </div>
                <span className="text-base font-medium opacity-90">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {slug === 'red-flag-menstruasi' && (
           <Card className="bg-red-50 border-red-100 p-6 flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                <AlertTriangle size={24} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-red-900">Perhatian</h4>
                <p className="text-sm text-red-700 leading-relaxed">
                  Jika Anda mengalami salah satu dari gejala di atas, jangan ragu untuk berkonsultasi dengan dokter.
                </p>
              </div>
           </Card>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-md border-t border-border-soft z-50 sm:relative sm:bg-transparent sm:border-0 sm:p-0">
        <div className="max-w-md mx-auto">
          <Button fullWidth onClick={handleComplete} size="lg" className="shadow-xl">
             Saya Mengerti, Lanjutkan
             <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};
