import React, { useState } from 'react';
import { Navigation, AlertTriangle, ShieldCheck, MapPin, Info, ArrowRight, EyeOff, ShieldAlert } from 'lucide-react';
import InteractiveMap from './InteractiveMap';
import { ROUTE_MOCKS, DISTRICTS } from '../mockData';

export default function RouteFinderView() {
  const [source, setSource] = useState('Noida Sector 62');
  const [destination, setDestination] = useState('Connaught Place');
  
  // Available routes calculated
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [routeError, setRouteError] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setRouteError(false);
    setSearchTriggered(true);

    const queryKey = `${source} -> ${destination}`;
    const matchedRoutes = ROUTE_MOCKS[queryKey];

    if (matchedRoutes) {
      setRoutes(matchedRoutes);
      // Select the safe route by default
      const safe = matchedRoutes.find(r => r.id === 'route-safe') || matchedRoutes[0];
      setSelectedRoute(safe);
    } else {
      setRoutes([]);
      setSelectedRoute(null);
      setRouteError(true);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'calc(100vh - 130px)' }}>
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Safe Route Planner</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Evaluate transit routes, compare safety indices, and avoid high-incident zones.
        </p>
      </div>

      {/* Split Route Finder layout */}
      <div className="route-grid" style={{
        display: 'grid',
        gridTemplateColumns: '360px 1fr',
        gap: '1.5rem',
        flex: 1,
        minHeight: 0
      }}>
        {/* Left Side: Route Form & Search Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', overflowY: 'auto' }}>
          {/* Form Card */}
          <div className="premium-card" style={{ padding: '1.5rem' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={12} color="var(--safe-zone)" /> Starting Origin
                </label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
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
                  <option value="Noida Sector 62">Noida Sector 62</option>
                  <option value="Noida Sector 18">Noida Sector 18</option>
                  <option value="Connaught Place">Connaught Place</option>
                  <option value="Saket">Saket</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={12} color="var(--high-risk)" /> Destination Terminal
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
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
                  <option value="Connaught Place">Connaught Place</option>
                  <option value="Saket">Saket</option>
                  <option value="Noida Sector 62">Noida Sector 62</option>
                  <option value="Noida Sector 18">Noida Sector 18</option>
                </select>
              </div>

              <button type="submit" className="button-primary" style={{ justifyContent: 'center' }}>
                <Navigation size={16} /> Calculate Safe Routes
              </button>
            </form>
          </div>

          {/* Results Comparison List */}
          {searchTriggered && !routeError && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Calculated Routes Available</span>
              
              {routes.map((route) => {
                const isSelected = selectedRoute?.id === route.id;
                const isSafe = route.riskScore < 30;

                return (
                  <div
                    key={route.id}
                    onClick={() => setSelectedRoute(route)}
                    style={{
                      padding: '1rem',
                      cursor: 'pointer',
                      border: isSelected ? `2px solid ${route.color}` : '1px solid var(--border)',
                      backgroundColor: isSelected ? 'var(--bg-card)' : 'var(--bg-card)',
                      borderRadius: '10px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      transition: 'all 0.15s'
                    }}
                    className="route-card"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.85rem', color: isSelected ? route.color : 'var(--text-main)' }}>
                        {route.name}
                      </span>
                      <span style={{
                        backgroundColor: isSafe ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                        color: isSafe ? 'var(--safe-zone)' : 'var(--high-risk)',
                        fontSize: '0.7rem',
                        padding: '0.15rem 0.4rem',
                        borderRadius: '4px',
                        fontWeight: 700
                      }}>
                        {route.safetyScore}% Safe
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>Distance: <strong>{route.distance}</strong></span>
                      <span>•</span>
                      <span>ETA: <strong>{route.duration}</strong></span>
                    </div>

                    {isSelected && (
                      <div style={{
                        marginTop: '0.25rem',
                        paddingTop: '0.5rem',
                        borderTop: '1px dashed var(--border)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem',
                        fontSize: '0.75rem'
                      }}>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.3 }}>{route.description}</p>
                        
                        {/* Specific parameters */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', fontSize: '0.7rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                          <div>Lighting: <strong>{route.stats.lighting}</strong></div>
                          <div>Patrols: <strong>{route.stats.patrols}</strong></div>
                          <div>Cameras: <strong>{route.stats.cameraCoverage}</strong></div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Route Finder instruction alert */}
          {!searchTriggered && (
            <div className="premium-card" style={{ padding: '1rem', display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
              <Info size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
              <div>
                Select an origin and destination to query the active crime index map. The engine calculates safety coefficients using historical incident reports.
              </div>
            </div>
          )}

          {/* Route Finder error alert */}
          {routeError && (
            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid var(--high-risk)',
              borderRadius: '10px',
              fontSize: '0.8rem',
              display: 'flex',
              gap: '0.5rem',
              color: 'var(--text-main)',
              lineHeight: 1.4
            }}>
              <ShieldAlert size={18} color="var(--high-risk)" style={{ flexShrink: 0 }} />
              <div>
                <strong>Simulation Route Not Loaded:</strong> Coordinates are cached for:
                <ul style={{ paddingLeft: '1rem', marginTop: '0.25rem' }}>
                  <li>Noida Sector 62 &rarr; Connaught Place</li>
                  <li>Noida Sector 18 &rarr; Saket</li>
                </ul>
                Please pick one of these pairs to draw path projections.
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Route Map Viewer */}
        <div style={{ height: '100%', position: 'relative' }}>
          <InteractiveMap
            incidents={[]}
            showHeatmap={false}
            showPolygons={true}
            activeRoute={selectedRoute}
          />
        </div>
      </div>

      <style>{`
        .route-card:hover {
          border-color: var(--accent) !important;
        }
        @media (max-width: 900px) {
          .route-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto 400px !important;
            height: auto !important;
            overflow-y: visible !important;
          }
          .route-grid > div {
            height: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
