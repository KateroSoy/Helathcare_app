import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, HeartHandshake } from 'lucide-react';
import { Button, Card, cn, TrustBadge } from '../components/ui/core';
import { EVALUATION_QUESTIONS } from '../data/content';
import { useProgress } from '../context/ProgressContext';

export const EvaluationPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateSession } = useProgress();
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelect = (qId: string, val: any) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    updateSession({ 
      evaluationAnswers: answers, 
      completedAt: new Date().toISOString(),
      lastStep: 'evaluation'
    });
    
    // Simulate API call
    setTimeout(() => {
      navigate('/app/thank-you');
    }, 1000);
  };

  const allRequiredAnswered = EVALUATION_QUESTIONS.every(q => 
    q.id === 'ev3' ? true : answers[q.id] !== undefined
  );

  return (
    <div className="space-y-10 pb-10">
      <div className="text-center pt-2">
        <TrustBadge>Tahap Terakhir</TrustBadge>
        <h2 className="text-3xl font-bold mt-4">Evaluasi Media</h2>
        <p className="text-muted-text mt-2">
          Bagaimana pengalaman Anda menggunakan website edukasi ini?
        </p>
      </div>

      <div className="space-y-8">
        {EVALUATION_QUESTIONS.map((q) => (
          <div key={q.id} className="space-y-4">
            <h4 className="font-bold text-lg leading-relaxed">{q.question}</h4>
            
            {q.type === 'likert' && (
              <div className="flex flex-col gap-2">
                {q.options?.map((option, idx) => {
                  const isSelected = answers[q.id] === option;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(q.id, option)}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border-2 transition-all",
                        isSelected 
                          ? "border-medical-maroon bg-surface text-medical-maroon font-bold" 
                          : "border-border-soft hover:border-medical-maroon/30"
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            )}

            {q.type === 'short_text' && (
              <textarea
                className="w-full p-5 rounded-2xl border-2 border-border-soft focus:border-medical-maroon focus:ring-0 outline-none transition-colors min-h-[120px] text-base"
                placeholder="Tuliskan masukan Anda di sini..."
                onChange={(e) => handleSelect(q.id, e.target.value)}
                value={answers[q.id] || ''}
              />
            )}
          </div>
        ))}
      </div>

      <div className="bg-surface rounded-3xl p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-medical-maroon shadow-sm">
          <HeartHandshake size={32} />
        </div>
        <p className="text-sm text-muted-text font-medium px-4">
          Jawaban Anda sangat berharga untuk pengembangan media edukasi ini agar lebih bermanfaat bagi mahasiswi lainnya.
        </p>
      </div>

      <Button 
        fullWidth 
        size="lg"
        onClick={handleSubmit}
        disabled={!allRequiredAnswered || isSubmitting}
        className="shadow-xl shadow-medical-maroon/10"
      >
        {isSubmitting ? 'Mengirim...' : 'Kirim & Selesaikan'}
        {!isSubmitting && <Send size={20} className="ml-2" />}
      </Button>
    </div>
  );
};
