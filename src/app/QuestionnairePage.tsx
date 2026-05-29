import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button, Card, cn } from '../components/ui/core';
import { useProgress } from '../context/ProgressContext';
import { Question } from '../types';

interface QuestionnaireProps {
  questions: Question[];
  title: string;
  type: 'pretest' | 'posttest';
  onComplete: (answers: Record<string, string>) => void;
  nextPath: string;
}

export const QuestionnairePage: React.FC<QuestionnaireProps> = ({ 
  questions, 
  title, 
  type, 
  onComplete,
  nextPath 
}) => {
  const navigate = useNavigate();
  const { session, updateSession } = useProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(
    type === 'pretest' ? session.pretestAnswers : session.posttestAnswers
  );

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id];

  const handleSelect = (option: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(newAnswers);
    
    // Auto-save
    if (type === 'pretest') {
      updateSession({ pretestAnswers: newAnswers });
    } else {
      updateSession({ posttestAnswers: newAnswers });
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(answers);
      navigate(nextPath);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex items-center justify-between text-xs font-medium text-muted-text">
          <span>Pertanyaan {currentIndex + 1} dari {questions.length}</span>
          <span>{Math.round(progress)}% Selesai</span>
        </div>
        <div className="w-full bg-border-soft h-1 rounded-full">
            <div className="bg-medical-maroon h-full transition-all rounded-full" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <Card className="p-8 shadow-sm">
        <p className="text-lg font-semibold leading-relaxed mb-8">
          {currentQuestion.question}
        </p>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
             const isSelected = selectedAnswer === option;
             return (
               <button
                 key={idx}
                 onClick={() => handleSelect(option)}
                 className={cn(
                   "w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group",
                   isSelected 
                     ? "border-medical-maroon bg-surface ring-4 ring-medical-maroon/5 shadow-md" 
                     : "border-border-soft bg-white hover:border-medical-maroon/30"
                 )}
               >
                 <span className={cn(
                   "text-base font-medium transition-colors",
                   isSelected ? "text-medical-maroon" : "text-gray-700"
                 )}>
                   {option}
                 </span>
                 <div className={cn(
                   "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
                   isSelected ? "bg-medical-maroon border-medical-maroon scale-110" : "border-border-soft"
                 )}>
                   {isSelected && <CheckCircle2 size={16} className="text-white" />}
                 </div>
               </button>
             );
          })}
        </div>
      </Card>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-border-soft sm:relative sm:bg-transparent sm:border-0 sm:p-0">
        <div className="max-w-md mx-auto flex gap-4">
          <Button 
            variant="outline" 
            onClick={handlePrev} 
            disabled={currentIndex === 0}
            className="flex-1 rounded-2xl"
          >
            <ArrowLeft size={20} className="mr-2" />
            Kembali
          </Button>
          <Button 
            fullWidth 
            onClick={handleNext}
            disabled={!selectedAnswer}
            className="flex-[2] shadow-lg shadow-medical-maroon/10 rounded-2xl"
          >
            {currentIndex === questions.length - 1 ? 'Selesai' : 'Lanjutkan'}
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};
