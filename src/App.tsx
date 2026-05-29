import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingApp from './LandingApp';
import ContentApp from './app/App';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Content/education app — mounted at /app/* */}
        <Route path="/app/*" element={<ContentApp />} />

        {/* Landing page — everything else */}
        <Route path="/*" element={<LandingApp />} />
      </Routes>
    </BrowserRouter>
  );
}
