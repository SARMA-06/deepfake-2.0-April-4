import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import RegionSelect from './pages/RegionSelect';
import Dashboard from './pages/Dashboard';
import YellowTeam from './pages/YellowTeam';
import WhiteTeam from './pages/WhiteTeam';
import BlueTeam from './pages/BlueTeam';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/region" element={<RegionSelect />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/yellow-team" element={<YellowTeam />} />
        <Route path="/white-team" element={<WhiteTeam />} />
        <Route path="/blue-team" element={<BlueTeam />} />
      </Routes>
    </BrowserRouter>
  );
}
