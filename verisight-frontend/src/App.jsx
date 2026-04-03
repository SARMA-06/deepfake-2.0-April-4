import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CommandCenter from './pages/CommandCenter';
import YellowTeam from './pages/YellowTeam';
import WhiteTeam from './pages/WhiteTeam';
import BlueTeam from './pages/BlueTeam';
import DetectionReports from './pages/DetectionReports';
import OnboardingModal from './components/OnboardingModal';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#050816] text-gray-100 flex flex-col pt-20 font-sans tracking-wide selection:bg-brand-500/30">
        <OnboardingModal />
        <Navbar />
        <main className="flex-1 w-full flex flex-col">
          <Routes>
            <Route path="/" element={<CommandCenter />} />
            <Route path="/yellow-team" element={<YellowTeam />} />
            <Route path="/white-team" element={<WhiteTeam />} />
            <Route path="/blue-team" element={<BlueTeam />} />
            <Route path="/reports" element={<DetectionReports />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
