import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import RoleSelection from './pages/RoleSelection';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Leaderboard from './pages/Leaderboard';
import Collaboration from './pages/Collaboration';
import Projects from './pages/Projects';

function App() {
  return (
    <Routes>
      <Route path="/" element={<RoleSelection />} />
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/collaboration" element={<Collaboration />} />
        <Route path="/projects" element={<Projects />} />
        {/* Fallback for undefined routes */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
