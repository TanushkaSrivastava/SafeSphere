import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Layers, Sliders, MapPin, Eye, Info } from 'lucide-react';
import InteractiveMap from './InteractiveMap';
import { DISTRICTS, INCIDENT_TYPES, RISK_LEVELS } from '../mockData';

export default function CrimeMapView({ incidentsList = [] }) {
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  // Map Toggles State
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showPolygons, setShowPolygons] = useState(true);
  const [showClusters, setShowClusters] = useState(false);

  // Active incident details (when marker clicked)
  const [selectedIncident, setSelectedIncident] = useState(null);

  // Filter Handler
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedType('');
    setSelectedRisk('');
    setSelectedDistrict('');
    setSelectedIncident(null);
  };

  // Filter incidents list based on inputs
  const filteredIncidents = incidentsList.filter(incident => {
    // Search query matches title or description
    if (searchQuery && !incident.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !incident.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Crime Type match
    if (selectedType && incident.type !== selectedType) return false;
    // Risk Level match
    if (selectedRisk && incident.risk !== selectedRisk) return false;
    // District match
    if (selectedDistrict && incident.district !== selectedDistrict) return false;
    
    return true;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'calc(100vh - 130px)' }}>
      {/* Title & Layers Toggle Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Interactive Crime & Hazard Map</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Filter by crime profile and overlay risk zone polygons or heatmaps.
          </p>
        </div>

        {/* Map Layers Toggles */}
        <div className="glass-panel" style={{ display: 'flex', gap: '0.5rem', padding: '0.35rem 0.5rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <button 
            onClick={() => setShowHeatmap(!showHeatmap)} 
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              backgroundColor: showHeatmap ? 'var(--accent)' : 'transparent',
              color: showHeatmap ? '#0F172A' : 'var(--text-muted)'
            }}
          >
            Heatmap {showHeatmap ? 'ON' : 'OFF'}
          </button>
          <button 
            onClick={() => setShowPolygons(!showPolygons)} 
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              backgroundColor: showPolygons ? 'var(--accent)' : 'transparent',
              color: showPolygons ? '#0F172A' : 'var(--text-muted)'
            }}
          >
            Polygons {showPolygons ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Main Map Work area */}
      <div className="map-view-grid" style={{
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        gap: '1.5rem',
        flex: 1,
        minHeight: 0 // Crucial for overflow scrollable areas
      }}>
        {/* Left Side: Filter Panel */}
        <div className="premium-card" style={{
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          height: '100%',
          overflowY: 'auto'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sliders size={18} color="var(--accent)" /> Intelligence Filters
            </span>
            <button 
              onClick={resetFilters} 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                border: 'none',
                background: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 600
              }}
            >
              <RefreshCw size={12} /> Reset All
            </button>
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search keyword (e.g. snatched)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 2.25rem 0.6rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-app)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            />
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
          </div>

          {/* Crime Type Select */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Crime Profile</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 0.5rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-app)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            >
              <option value="">All Incident Types</option>
              {INCIDENT_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Risk Level Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Risk Assessment (RAG)</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {Object.values(RISK_LEVELS).map((level) => {
                const isActive = selectedRisk === level;
                let btnColor = 'var(--border)';
                let textColor = 'var(--text-main)';
                
                if (isActive) {
                  if (level === RISK_LEVELS.HIGH) { btnColor = 'var(--high-risk)'; textColor = '#FFFFFF'; }
                  else if (level === RISK_LEVELS.MEDIUM) { btnColor = 'var(--medium-risk)'; textColor = '#0F172A'; }
                  else { btnColor = 'var(--safe-zone)'; textColor = '#FFFFFF'; }
                }

                return (
                  <button
                    key={level}
                    onClick={() => setSelectedRisk(isActive ? '' : level)}
                    style={{
                      flex: 1,
                      padding: '0.45rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      backgroundColor: isActive ? btnColor : 'var(--bg-app)',
                      color: textColor,
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          {/* District Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>District Boundary</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 0.5rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-app)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            >
              <option value="">All Districts</option>
              {Object.keys(DISTRICTS).map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          {/* Active Results Summary */}
          <div style={{
            marginTop: 'auto',
            padding: '0.75rem',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-app)',
            border: '1px dashed var(--border)',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Info size={14} color="var(--accent)" />
            <span>Found <strong>{filteredIncidents.length}</strong> matching records out of {incidentsList.length} events.</span>
          </div>
        </div>

        {/* Right Side: Interactive Map */}
        <div style={{ height: '100%', position: 'relative' }}>
          <InteractiveMap
            incidents={filteredIncidents}
            activeFilters={{ type: selectedType, risk: selectedRisk, district: selectedDistrict }}
            showHeatmap={showHeatmap}
            showPolygons={showPolygons}
            showClusters={showClusters}
          />
        </div>
      </div>
      
      {/* CSS styling override specifically for layout responsiveness */}
      <style>{`
        @media (max-width: 900px) {
          .map-view-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto 400px !important;
            height: auto !important;
            overflow-y: visible !important;
          }
          .map-view-grid > div {
            height: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
