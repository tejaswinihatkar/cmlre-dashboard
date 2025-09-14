import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import DataUploadInterface from './DataUploadInterface';
import MarineDashboard from './MarineDashboard';
import AdvancedSearch from './AdvancedSearch';
import UserProfileSettings from './UserProfileSettings';
import VisualizationDashboard from './VisualizationDashboard';
import AIAnalysisModules from './AIAnalysisModules';
import SiteSettings from './SiteSettings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/upload" element={<DataUploadInterface />} />
  <Route path="/marine-dashboard" element={<MarineDashboard />} />
  <Route path="/visualization" element={<VisualizationDashboard />} />
  <Route path="/ai-tools" element={<AIAnalysisModules />} />
  <Route path="/advanced-search" element={<AdvancedSearch />} />
  <Route path="/user-profile" element={<UserProfileSettings />} />
  <Route path="/settings" element={<SiteSettings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;