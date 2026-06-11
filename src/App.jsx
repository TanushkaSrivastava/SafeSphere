import React, { useState, useEffect } from 'react';
import { 
  Shield, BarChart3, Map, MessageSquare, Navigation, 
  Sun, Moon, Menu, X, Bell, Plus, LogOut, ChevronRight, AlertOctagon 
} from 'lucide-react';

import LandingPage from './components/LandingPage';
import DashboardView from './components/DashboardView';
import CrimeMapView from './components/CrimeMapView';
import AIAssistantView from './components/AIAssistantView';
import RouteFinderView from './components/RouteFinderView';
import { INCIDENTS } from './mockData';

export default function App() {
  const [page, setPage] = useState('landing');
  const [theme, setTheme] = useState('dark'); // Default to dark for premium security hub feel
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  
  // Keep list of incidents in app state so newly reported ones show up on map and charts
  const [incidentsList, setIncidentsList] = useState([]);

  // Fetch incidents on mount from Express API
  useEffect(() => {
    fetch('http://localhost:5000/api/incidents')
      .then(res => res.json())
      .then(data => setIncidentsList(data))
      .catch(err => {
        console.error("Failed fetching incidents from backend, using fallback seed data:", err);
        setIncidentsList(INCIDENTS);
      });
  }, []);

  
  // Incident Form state
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('Theft');
  const [newRisk, setNewRisk] = useState('Medium');
  const [newDistrict, setNewDistrict] = useState('Noida Sector 62');
  const [newDesc, setNewDesc] = useState('');

  // Handle HTML document theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Add incident to state handler
  const handleReportIncident = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Standard coordinate lookup for districts to place pin correctly
    const districtCoords = {
      'Noida Sector 62': { lat: 28.6219, lng: 77.3793 },
      'Noida Sector 18': { lat: 28.5708, lng: 77.3261 },
      'Indirapuram': { lat: 28.6360, lng: 77.3688 },
      'Mayur Vihar': { lat: 28.6041, lng: 77.3025 },
      'Connaught Place': { lat: 28.6304, lng: 77.2177 },
      'Dwarka': { lat: 28.5823, lng: 77.0500 },
      'Cyber City': { lat: 28.4952, lng: 77.0894 },
      'Saket': { lat: 28.5244, lng: 77.2066 },
      'Old Delhi': { lat: 28.6562, lng: 77.2307 }
    };

    const targetCoords = districtCoords[newDistrict] || { lat: 28.5355, lng: 77.3910 };

    const newIncident = {
      title: newTitle,
      type: newType,
      risk: newRisk,
      district: newDistrict,
      lat: targetCoords.lat + (Math.random() - 0.5) * 0.008, // Add slight noise to avoid duplicate markers stacking
      lng: targetCoords.lng + (Math.random() - 0.5) * 0.008,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      description: newDesc || 'No additional details provided by investigator.'
    };

    fetch('http://localhost:5000/api/incidents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newIncident)
    })
      .then(res => res.json())
      .then(savedIncident => {
        setIncidentsList(prev => [savedIncident, ...prev]);
        setIsReportModalOpen(false);
        // Reset Form
        setNewTitle('');
        setNewDesc('');
        setNewType('Theft');
        setNewRisk('Medium');
        setNewDistrict('Noida Sector 62');
        alert(`Success: Incident logged on backend. You can view the new pin on the map and see the stats updated on the Dashboard.`);
      })
      .catch(err => {
        console.error("Failed saving incident to backend:", err);
        // Fail-safe fallback local save
        const fallbackId = incidentsList.length > 0 ? Math.max(...incidentsList.map(i => i.id)) + 1 : 1;
        const localIncident = { id: fallbackId, ...newIncident };
        setIncidentsList(prev => [localIncident, ...prev]);
        setIsReportModalOpen(false);
        setNewTitle('');
        setNewDesc('');
        setNewType('Theft');
        setNewRisk('Medium');
        setNewDistrict('Noida Sector 62');
        alert(`Warning: Saved locally in-memory. The backend server appears offline.`);
      });
  };

  const renderActiveView = () => {
    switch (page) {
      case 'dashboard':
        return <DashboardView setPage={setPage} incidentsList={incidentsList} />;
      case 'map':
        return <CrimeMapView incidentsList={incidentsList} />;
      case 'assistant':
        return <AIAssistantView incidentsList={incidentsList} />;
      case 'route-finder':
        return <RouteFinderView incidentsList={incidentsList} />;
      default:
        return <DashboardView setPage={setPage} incidentsList={incidentsList} />;
    }
  };

  // If on landing page, display standard layout
  if (page === 'landing') {
    return <LandingPage setPage={setPage} theme={theme} toggleTheme={toggleTheme} />;
  }

  // Sidebar Menu Config
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 size={20} /> },
    { id: 'map', name: 'Crime Map', icon: <Map size={20} /> },
    { id: 'assistant', name: 'AI Assistant', icon: <MessageSquare size={20} /> },
    { id: 'route-finder', name: 'Safe Routes', icon: <Navigation size={20} /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-app)', color: 'var(--text-main)' }}>
      {/* 1. Sidebar Navigation (Desktop) */}
      <aside style={{
        width: '260px',
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        zIndex: 80,
        color: '#FFFFFF'
      }} className="desktop-sidebar">
        {/* Sidebar Header */}
        <div style={{
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent), #0891b2)',
            padding: '0.5rem',
            borderRadius: '8px',
            color: '#0F172A',
            display: 'flex'
          }}>
            <Shield size={20} strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>Crime <span style={{ color: 'var(--accent)' }}>RAG</span> Map</span>
        </div>

        {/* Sidebar Links */}
        <nav style={{ padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {menuItems.map((item) => {
            const isActive = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setPage(item.id); setMobileMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: isActive ? 'var(--accent)' : 'transparent',
                  color: isActive ? '#0F172A' : '#94A3B8',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
                className={!isActive ? 'sidebar-hover' : ''}
              >
                {item.icon}
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Controls */}
        <div style={{
          padding: '1.5rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {/* Quick theme toggler */}
          <button 
            onClick={toggleTheme}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              padding: '0.5rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'transparent',
              color: '#94A3B8',
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
            </div>
            <ChevronRight size={12} />
          </button>

          {/* Exit to Landing */}
          <button 
            onClick={() => setPage('landing')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'none',
              border: 'none',
              color: '#EF4444',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0
            }}
          >
            <LogOut size={16} /> Exit to Landing Page
          </button>
        </div>
      </aside>

      {/* 2. Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(4px)',
          zIndex: 999,
          display: 'flex'
        }}>
          <div style={{
            width: '280px',
            backgroundColor: 'var(--bg-sidebar)',
            color: '#FFFFFF',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            position: 'relative'
          }}>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>Crime RAG Map</span>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id); setMobileMenuOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.8rem 1rem',
                    borderRadius: '8px',
                    border: 'none',
                    background: page === item.id ? 'var(--accent)' : 'transparent',
                    color: page === item.id ? '#0F172A' : '#94A3B8',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  {item.icon}
                  {item.name}
                </button>
              ))}
              <button 
                onClick={() => { setPage('landing'); setMobileMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  color: '#EF4444',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <LogOut size={20} />
                Exit Landing
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* 3. Main Dashboard Workspace Wrapper */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Navbar */}
        <header className="glass-panel" style={{
          position: 'sticky',
          top: 0,
          zIndex: 70,
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderRadius: 0,
          borderLeft: 'none',
          borderRight: 'none',
          borderTop: 'none'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="mobile-hamburger-btn"
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: 'var(--text-main)',
                cursor: 'pointer'
              }}
            >
              <Menu size={22} />
            </button>
            <span style={{ fontSize: '1.1rem', fontWeight: 700, textTransform: 'capitalize' }}>
              {page.replace('-', ' ')}
            </span>
          </div>

          {/* Top Navbar Utilities */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Realtime Alert Ticker */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              padding: '0.4rem 0.8rem',
              borderRadius: '8px',
              fontSize: '0.75rem',
              color: 'var(--high-risk)',
              fontWeight: 600
            }} className="ticker-alert">
              <span className="pulse-glow-red" style={{ width: '6px', height: '6px', backgroundColor: 'var(--high-risk)', borderRadius: '50%' }}></span>
              Alert active: Mayur Vihar snatchings
            </div>

            {/* Quick Action: Log Incident */}
            <button onClick={() => setIsReportModalOpen(true)} className="button-primary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem', gap: '0.25rem' }}>
              <Plus size={14} /> Report Incident
            </button>
          </div>
        </header>

        {/* Content Container Frame */}
        <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {renderActiveView()}
        </main>
      </div>

      {/* 4. Incident Logger Modal Overlay */}
      {isReportModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '1rem'
        }}>
          <div className="premium-card animate-fade-in" style={{
            width: '100%',
            maxWidth: '480px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden'
          }}>
            {/* Header */}
            <div style={{
              padding: '1.25rem 1.5rem',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'var(--bg-app)'
            }}>
              <span style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertOctagon size={18} color="var(--high-risk)" /> Log Geospatial Incident
              </span>
              <button 
                onClick={() => setIsReportModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.25rem' }}
              >
                &times;
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleReportIncident} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Incident Headline</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wallet Snatch near metro stop"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Crime Profile</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    style={{
                      padding: '0.55rem 0.5rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem'
                    }}
                  >
                    <option value="Theft">Theft</option>
                    <option value="Assault">Assault</option>
                    <option value="Harassment">Harassment</option>
                    <option value="Vandalism">Vandalism</option>
                    <option value="Burglary">Burglary</option>
                    <option value="Drug-related">Drug-related</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>RAG Risk Weight</label>
                  <select
                    value={newRisk}
                    onChange={(e) => setNewRisk(e.target.value)}
                    style={{
                      padding: '0.55rem 0.5rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem'
                    }}
                  >
                    <option value="High">High (Red)</option>
                    <option value="Medium">Medium (Amber)</option>
                    <option value="Safe">Safe (Green)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>District Node Location</label>
                <select
                  value={newDistrict}
                  onChange={(e) => setNewDistrict(e.target.value)}
                  style={{
                    padding: '0.55rem 0.5rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                >
                  <option value="Noida Sector 62">Noida Sector 62</option>
                  <option value="Noida Sector 18">Noida Sector 18</option>
                  <option value="Indirapuram">Indirapuram</option>
                  <option value="Mayur Vihar">Mayur Vihar</option>
                  <option value="Connaught Place">Connaught Place</option>
                  <option value="Saket">Saket</option>
                  <option value="Old Delhi">Old Delhi</option>
                  <option value="Cyber City">Gurugram Cyber City</option>
                  <option value="Dwarka">Dwarka</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Event Logs / Investigation Notes</label>
                <textarea
                  placeholder="Include details about suspects, active patrols notified, or lighting hazards..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    resize: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button type="submit" className="button-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Submit Incident File
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsReportModalOpen(false)}
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'transparent',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global CSS overrides for responsive layouts */}
      <style>{`
        .sidebar-hover:hover {
          background-color: rgba(255, 255, 255, 0.05) !important;
          color: #FFFFFF !important;
        }
        @media (max-width: 900px) {
          .desktop-sidebar {
            display: none !important;
          }
          .mobile-hamburger-btn {
            display: block !important;
          }
          .ticker-alert {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
