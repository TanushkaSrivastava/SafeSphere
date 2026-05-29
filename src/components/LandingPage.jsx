import React from 'react';
import { Shield, Map, MessageSquare, Navigation, BarChart3, AlertTriangle, ArrowRight, Eye, Sun, Moon, Smartphone } from 'lucide-react';

export default function LandingPage({ setPage, theme, toggleTheme }) {
  return (
    <div className="animate-fade-in" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Bar */}
      <header className="glass-panel" style={{
        position: 'sticky',
        top: '1rem',
        margin: '1rem 2rem 0',
        zIndex: 100,
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => setPage('landing')}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent), #0891b2)',
            padding: '0.5rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0F172A'
          }}>
            <Shield size={22} strokeWidth={2.5} />
          </div>
          <div>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.03em' }}>Crime <span style={{ color: 'var(--accent)' }}>RAG</span> Map</span>
          </div>
        </div>

        <nav className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button onClick={() => setPage('dashboard')} className="button-secondary" style={{ border: 'none', background: 'none', padding: 0 }}>Dashboard</button>
          <button onClick={() => setPage('map')} className="button-secondary" style={{ border: 'none', background: 'none', padding: 0 }}>Crime Map</button>
          <button onClick={() => setPage('assistant')} className="button-secondary" style={{ border: 'none', background: 'none', padding: 0 }}>AI Assistant</button>
          <button onClick={() => setPage('route-finder')} className="button-secondary" style={{ border: 'none', background: 'none', padding: 0 }}>Safe Routes</button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={toggleTheme} 
            style={{ 
              background: 'none', 
              border: '1px solid var(--border)', 
              borderRadius: '50%', 
              width: '40px', 
              height: '40px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              cursor: 'pointer',
              color: 'var(--text-main)'
            }}
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button onClick={() => setPage('dashboard')} className="button-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
            Explore Dashboard
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main style={{ flex: 1, padding: '4rem 2rem' }}>
        <section style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: '20px',
            backgroundColor: 'var(--accent-glow)',
            color: 'var(--accent)',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '2rem',
            border: '1px solid rgba(6, 182, 212, 0.3)'
          }}>
            <Shield size={14} /> AI-Powered Safety Navigation & Crime Intelligence
          </div>

          <h1 style={{
            fontSize: '3.5rem',
            lineHeight: 1.15,
            marginBottom: '1.5rem',
            maxWidth: '900px',
            margin: '0 auto 1.5rem',
            background: theme === 'dark' ? 'linear-gradient(to bottom, #FFFFFF, #94A3B8)' : 'linear-gradient(to bottom, #0F172A, #334155)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 800
          }}>
            Crime Intelligence & Safety Mapping Platform
          </h1>

          <p style={{
            fontSize: '1.2rem',
            color: 'var(--text-muted)',
            maxWidth: '700px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.6
          }}>
            Visualize crime patterns, identify hotspots, and discover safer routes with AI-powered insights. Real-time RAG geospatial analysis at your fingertips.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setPage('dashboard')} className="button-primary" style={{ padding: '0.85rem 2rem', fontSize: '1.05rem' }}>
              Explore Dashboard <ArrowRight size={18} />
            </button>
            <button onClick={() => setPage('map')} className="button-secondary" style={{ padding: '0.85rem 2rem', fontSize: '1.05rem', borderWidth: '2px' }}>
              View Crime Map <Eye size={18} />
            </button>
          </div>
        </section>

        {/* Platform Statistics */}
        <section style={{ maxWidth: '1200px', margin: '0 auto 6rem' }}>
          <div className="grid-cols-4">
            <div className="premium-card" style={{ padding: '1.5rem 2rem', textAlign: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--accent)' }}>
                <Shield size={20} opacity={0.3} />
              </div>
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.5rem' }}>14,284</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Total Incidents Logged</p>
            </div>

            <div className="premium-card" style={{ padding: '1.5rem 2rem', textAlign: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--high-risk)' }}>
                <AlertTriangle size={20} opacity={0.3} />
              </div>
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--high-risk)', marginBottom: '0.5rem' }}>4</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Today's Active Alerts</p>
            </div>

            <div className="premium-card" style={{ padding: '1.5rem 2rem', textAlign: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--medium-risk)' }}>
                <Map size={20} opacity={0.3} />
              </div>
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--medium-risk)', marginBottom: '0.5rem' }}>28</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>High-Risk Zones Tracked</p>
            </div>

            <div className="premium-card" style={{ padding: '1.5rem 2rem', textAlign: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--safe-zone)' }}>
                <Navigation size={20} opacity={0.3} />
              </div>
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--safe-zone)', marginBottom: '0.5rem' }}>96.4%</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Safety Route Success</p>
            </div>
          </div>
        </section>

        {/* Features Overview */}
        <section style={{ maxWidth: '1200px', margin: '0 auto 6rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.25rem', marginBottom: '1rem' }}>Platform Features</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.5 }}>
            An integrated crime intelligence framework enabling proactive safety management and localized analytics.
          </p>

          <div className="grid-cols-4">
            <div className="premium-card" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ backgroundColor: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent)', padding: '0.75rem', borderRadius: '10px', width: 'fit-content' }}>
                <Map size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Geospatial Hotspots</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>
                Explore granular overlays including heatmaps, risk zone polygons, and interactive crime clusters representing high-risk neighborhoods.
              </p>
              <button onClick={() => setPage('map')} style={{ color: 'var(--accent)', border: 'none', background: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'left' }}>
                View Map <ArrowRight size={14} />
              </button>
            </div>

            <div className="premium-card" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--safe-zone)', padding: '0.75rem', borderRadius: '10px', width: 'fit-content' }}>
                <Navigation size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Safe Route Finder</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>
                Calculate travel paths between sectors that actively prioritize high-lighting corridors and police presence while bypassing hazard zones.
              </p>
              <button onClick={() => setPage('route-finder')} style={{ color: 'var(--safe-zone)', border: 'none', background: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'left' }}>
                Find Route <ArrowRight size={14} />
              </button>
            </div>

            <div className="premium-card" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#A855F7', padding: '0.75rem', borderRadius: '10px', width: 'fit-content' }}>
                <MessageSquare size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>AI Crime Assistant</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>
                Ask complex questions about neighborhood safety, crime statistics, or local trends. Powered by RAG with embedded charts and safety cards.
              </p>
              <button onClick={() => setPage('assistant')} style={{ color: '#A855F7', border: 'none', background: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'left' }}>
                Ask AI <ArrowRight size={14} />
              </button>
            </div>

            <div className="premium-card" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--high-risk)', padding: '0.75rem', borderRadius: '10px', width: 'fit-content' }}>
                <BarChart3 size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Executive Analytics</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>
                Evaluate safety profiles, incident distributions, and temporal trends using state-of-the-art interactive charts designed for researchers.
              </p>
              <button onClick={() => setPage('dashboard')} style={{ color: 'var(--high-risk)', border: 'none', background: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'left' }}>
                See Analytics <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* Feature Previews Section (Carousel or Grid) */}
        <section style={{ maxWidth: '1200px', margin: '0 auto 4rem' }}>
          <div className="grid-cols-2">
            {/* Map Preview */}
            <div className="premium-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase' }}>Visual Intelligence</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '0.5rem 0' }}>Interactive Crime Mapping</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  Geospatial visualization of crime incidents mapped against critical municipal variables. Filter incidents by type, date, risk profile, and district boundaries to extract actionable security intelligence.
                </p>
              </div>

              {/* Map Mock Widget */}
              <div style={{
                height: '220px',
                borderRadius: '10px',
                background: theme === 'dark' ? '#0F172A' : '#E2E8F0',
                border: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0.1,
                  backgroundImage: 'radial-gradient(var(--text-main) 1px, transparent 0px)',
                  backgroundSize: '16px 16px'
                }}></div>
                {/* SVG mock map layout */}
                <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                  <path d="M 50,50 L 150,80 L 250,50 L 400,120 L 480,180" stroke="var(--border)" strokeWidth="2" fill="none" />
                  <path d="M 80,180 L 200,160 L 320,200 L 480,180" stroke="var(--border)" strokeWidth="2" fill="none" />
                  {/* High Risk Polygons */}
                  <polygon points="120,60 170,40 210,90 140,110" fill="var(--high-risk)" opacity="0.15" stroke="var(--high-risk)" strokeWidth="1" strokeDasharray="3" />
                  <polygon points="320,110 380,90 410,140 340,150" fill="var(--medium-risk)" opacity="0.15" stroke="var(--medium-risk)" strokeWidth="1" strokeDasharray="3" />
                  {/* Heat circles */}
                  <circle cx="150" cy="80" r="30" fill="var(--high-risk)" opacity="0.2" className="pulse-glow-red" />
                  <circle cx="150" cy="80" r="5" fill="var(--high-risk)" />
                  <circle cx="360" cy="120" r="25" fill="var(--medium-risk)" opacity="0.2" className="pulse-glow-cyan" />
                  <circle cx="360" cy="120" r="5" fill="var(--medium-risk)" />
                </svg>

                {/* Floating Map HUD */}
                <div className="glass-panel" style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontWeight: 600,
                  borderRadius: '6px'
                }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--high-risk)' }}></span>
                  Sector 18 Hub: High Risk
                </div>
              </div>

              <button onClick={() => setPage('map')} className="button-secondary" style={{ width: 'fit-content', fontSize: '0.9rem' }}>
                Open Main Map view
              </button>
            </div>

            {/* AI Assistant Preview */}
            <div className="premium-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: '#A855F7', fontWeight: 600, textTransform: 'uppercase' }}>Conversational RAG</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '0.5rem 0' }}>AI Safety Assistant</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  Query safety levels, crime distributions, and routing choices through our specialized AI interface. Built on a Retrieval-Augmented Generation model referencing live district incident databases.
                </p>
              </div>

              {/* Chat Interface Preview */}
              <div style={{
                borderRadius: '10px',
                border: '1px solid var(--border)',
                background: theme === 'dark' ? '#0F172A' : '#E2E8F0',
                padding: '1rem',
                fontSize: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                height: '220px',
                overflow: 'hidden'
              }}>
                <div style={{ alignSelf: 'flex-end', backgroundColor: 'var(--accent)', color: '#0F172A', padding: '0.5rem 0.8rem', borderRadius: '12px 12px 0 12px', maxWidth: '80%', fontWeight: 500 }}>
                  Show crime trends in Noida.
                </div>
                <div style={{ alignSelf: 'flex-start', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', padding: '0.6rem 0.8rem', borderRadius: '12px 12px 12px 0', maxWidth: '85%', lineHeight: 1.4 }}>
                  Analyzing Noida records. Incident reports have **decreased by 14%** due to late patrols, but car theft showed a **9% spike** (2 AM - 5 AM).
                  <div style={{
                    marginTop: '0.5rem',
                    borderTop: '1px solid var(--border)',
                    paddingTop: '0.4rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'var(--accent)'
                  }}>
                    <span>Safety Score: 72/100</span>
                    <span>Action: Patrols Increased</span>
                  </div>
                </div>
              </div>

              <button onClick={() => setPage('assistant')} className="button-secondary" style={{ width: 'fit-content', fontSize: '0.9rem' }}>
                Consult AI Assistant
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--border)',
        padding: '2.5rem 2rem',
        backgroundColor: theme === 'dark' ? '#0B0F19' : '#F1F5F9',
        fontSize: '0.9rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ background: 'var(--primary)', color: 'var(--accent)', padding: '0.4rem', borderRadius: '6px', display: 'flex' }}>
              <Shield size={16} />
            </div>
            <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>Crime RAG Map</span>
          </div>
          <div>
            &copy; 2026 Crime RAG Map. All rights reserved. Safety & Crime Intelligence Platform.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => setPage('dashboard')}>Dashboard</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setPage('map')}>Map</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setPage('assistant')}>AI Assistant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
