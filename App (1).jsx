import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import SocialMedia from './pages/SocialMedia';
import WebsiteAnalytics from './pages/WebsiteAnalytics';
import Leads from './pages/Leads';
import Advertising from './pages/Advertising';
import Funnel from './pages/Funnel';
import Calculator from './pages/Calculator';
import Calendar from './pages/Calendar';
import Goals from './pages/Goals';
import Settings from './pages/Settings';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ToastContainer from './components/ToastContainer';
import { useTheme } from './hooks/useLocalStorage';

function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <Router>
      <div className={`min-h-screen ${theme}`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Dashboard />
                </main>
              </div>
            </div>
          } />
          <Route path="/campaigns" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Campaigns />
                </main>
              </div>
            </div>
          } />
          <Route path="/social" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <SocialMedia />
                </main>
              </div>
            </div>
          } />
          <Route path="/website" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <WebsiteAnalytics />
                </main>
              </div>
            </div>
          } />
          <Route path="/leads" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Leads />
                </main>
              </div>
            </div>
          } />
          <Route path="/advertising" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Advertising />
                </main>
              </div>
            </div>
          } />
          <Route path="/funnel" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Funnel />
                </main>
              </div>
            </div>
          } />
          <Route path="/calculator" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Calculator />
                </main>
              </div>
            </div>
          } />
          <Route path="/calendar" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Calendar />
                </main>
              </div>
            </div>
          } />
          <Route path="/goals" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Goals />
                </main>
              </div>
            </div>
          } />
          <Route path="/settings" element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 ml-64">
                <Header toggleTheme={toggleTheme} theme={theme} />
                <main className="p-6">
                  <Settings />
                </main>
              </div>
            </div>
          } />
        </Routes>
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;
