import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, AlertTriangle, Info, UserCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card, TrustBadge, Button, cn } from '../components/ui/core';
import { EDUCATION_MODULES } from '../data/content';
import { useProgress } from '../context/ProgressContext';

export const EducationDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useProgress();

  const isModuleCompleted = (slug: string) => session.completedSteps.includes(`edu-${slug}`);
  const completedCount = EDUCATION_MODULES.filter(m => isModuleCompleted(m.slug)).length;
  const allCompleted = completedCount === EDUCATION_MODULES.length;

  return (
    <div className="space-y-8 pb-10">
      <div className="text-center pt-2">
        <TrustBadge>Modul Edukasi</TrustBadge>
        <h2 className="text-3xl font-bold mt-4">Daftar Materi</h2>
        <p className="text-muted-text mt-2 px-6">
          Selesaikan 4 modul materi untuk melanjutkan ke tahap Posttest.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {EDUCATION_MODULES.map((module) => {
          const completed = isModuleCompleted(module.slug);
          return (
            <Card 
              key={module.id} 
              onClick={() => navigate(`/app/education/${module.slug}`)}
              className={cn(
                "group hover:scale-[1.02] active:scale-95 transition-all p-5",
                completed && "bg-green-50/30 border-green-100"
              )}
            >
              <div className="flex gap-4">
                <div className={cn(
                  "flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-colors",
                  completed ? "bg-green-100 text-green-600" : "bg-surface text-medical-maroon"
                )}>
                  {getIcon(module.iconName)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">{module.title}</h3>
                    {completed && <CheckCircle2 size={20} className="text-green-500" />}
                  </div>
                  <p className="text-sm text-muted-text line-clamp-2 leading-relaxed">
                    {module.summary}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {allCompleted ? (
        <div className="sticky bottom-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Button fullWidth onClick={() => navigate('/app/posttest')} className="shadow-xl shadow-medical-maroon/20">
             Lanjutkan ke Posttest
             <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      ) : (
        <Card className="bg-surface/50 border-none">
          <p className="text-sm text-center text-muted-text font-medium">
            Selesaikan semua modul untuk membuka Posttest ({completedCount}/{EDUCATION_MODULES.length})
          </p>
        </Card>
      )}
    </div>
  );
};

const getIcon = (name: string) => {
  switch (name) {
    case 'Calendar': return <Calendar size={28} />;
    case 'AlertTriangle': return <AlertTriangle size={28} />;
    case 'Info': return <Info size={28} />;
    case 'UserCheck': return <UserCheck size={28} />;
    default: return <BookOpen size={28} />;
  }
};

const BookOpen = ({ size }: { size: number }) => <span style={{fontSize: size}}>📖</span>;
