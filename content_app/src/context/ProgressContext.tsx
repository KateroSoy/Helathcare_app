import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ParticipantSession, StepId } from '../types';

interface ProgressContextType {
  session: ParticipantSession;
  updateSession: (updates: Partial<ParticipantSession>) => void;
  resetSession: () => void;
  isSaving: boolean;
}

const STORAGE_KEY = 'red_flag_session';

const generateId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

const INITIAL_SESSION: ParticipantSession = {
  id: generateId(),
  startedAt: new Date().toISOString(),
  lastStep: 'landing',
  completedSteps: [],
  consentAccepted: false,
  pretestAnswers: {},
  posttestAnswers: {},
  evaluationAnswers: {},
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<ParticipantSession>(INITIAL_SESSION);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setSession(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved session', e);
      }
    }
  }, []);

  const updateSession = (updates: Partial<ParticipantSession>) => {
    setIsSaving(true);
    setSession(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    
    // Simulate sync delay
    setTimeout(() => setIsSaving(false), 500);
  };

  const resetSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSession({
      ...INITIAL_SESSION,
      id: generateId(),
      startedAt: new Date().toISOString(),
    });
  };

  return (
    <ProgressContext.Provider value={{ session, updateSession, resetSession, isSaving }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within ProgressProvider');
  return context;
};
