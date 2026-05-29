/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { AppShell } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { ConsentPage } from './pages/ConsentPage';
import { QuestionnairePage } from './components/QuestionnairePage';
import { EducationDashboard } from './pages/EducationDashboard';
import { EducationModulePage } from './pages/EducationModulePage';
import { EvaluationPage } from './pages/EvaluationPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { AdminPage } from './pages/AdminPage';
import { PRETEST_QUESTIONS, POSTTEST_QUESTIONS } from './data/content';

export default function App() {
  return (
    <ProgressProvider>
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/consent" element={<ConsentPage />} />
            
            <Route 
              path="/pretest" 
              element={
                <QuestionnairePage 
                  title="Pretest"
                  type="pretest"
                  questions={PRETEST_QUESTIONS}
                  onComplete={() => {}} 
                  nextPath="/education"
                />
              } 
            />

            <Route path="/education" element={<EducationDashboard />} />
            <Route path="/education/:slug" element={<EducationModulePage />} />

            <Route 
              path="/posttest" 
              element={
                <QuestionnairePage 
                  title="Posttest"
                  type="posttest"
                  questions={POSTTEST_QUESTIONS}
                  onComplete={() => {}} 
                  nextPath="/evaluation"
                />
              } 
            />

            <Route path="/evaluation" element={<EvaluationPage />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route path="/admin" element={<AdminPage />} />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </Router>
    </ProgressProvider>
  );
}
