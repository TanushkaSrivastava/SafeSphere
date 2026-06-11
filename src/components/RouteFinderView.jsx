import React, { useState, useEffect } from 'react';
import { Navigation, AlertTriangle, ShieldCheck, MapPin, Info, ArrowRight, EyeOff, ShieldAlert } from 'lucide-react';
import InteractiveMap from './InteractiveMap';
import { ROUTE_MOCKS, DISTRICTS } from '../mockData';

export default function RouteFinderView({ incidentsList = [] }) {
  const [source, setSource] = useState('Noida Sector 62');
  const [destination, setDestination] = useState('Connaught Place');
  
  // Available routes calculated
  const [routes, setRoutes] = useState([]);
  const [routeMocks, setRouteMocks] = useState({});

  useEffect(() => {
    fetch('http://localhost:5000/api/routes')
      .then(res => res.json())
      .then(data => setRouteMocks(data))
      .catch(err => {
        console.error("Failed fetching route mocks from backend, using static fallback:", err);
        setRouteMocks(ROUTE_MOCKS);
      });
  }, []);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [routeError, setRouteError] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setRouteError(false);
    setSearchTriggered(true);

    const queryKey = `${source} -> ${destination}`;
    const rawRoutes = routeMocks[queryKey];

    if (rawRoutes) {
      // Calculate dynamic risk/safety scores for each route
      const computedRoutes = rawRoutes.map(route => {
        let riskScore = route.riskScore;
        let safetyScore = route.safetyScore;
        let incidentCount = 0;

        // Check proximity of all incidents in the current list to the route points
        incidentsList.forEach(incident => {
          // Check if the incident is within ~1.2km (0.012 lat/lng degrees) of any point on the route
          const isNearRoute = route.points.some(p => {
            const dLat = Math.abs(p.lat - incident.lat);
            const dLng = Math.abs(p.lng - incident.lng);
            return dLat < 0.012 && dLng < 0.012;
          });

          if (isNearRoute) {
            incidentCount++;
            if (incident.risk === 'High') {
              riskScore += 18;
              safetyScore -= 18;
            } else if (incident.risk === 'Medium') {
              riskScore += 10;
              safetyScore -= 10;
            } else {
              riskScore += 4;
              safetyScore -= 4;
            }
          }
        });

        // Cap scores
        riskScore = Math.min(99, Math.max(1, riskScore));
        safetyScore = Math.max(1, Math.min(99, safetyScore));

        // Adjust color dynamically based on updated safety Score
        let color = '#22C55E'; // Green
        if (safetyScore < 45) {
          color = '#EF4444'; // Red
        } else if (safetyScore < 75) {
          color = '#FACC15'; // Yellow
        }

        let desc = route.description;
        if (incidentCount > 0) {
          desc = `⚠️ Warning: ${incidentCount} active safety incident${incidentCount > 1 ? 's' : ''} detected near this corridor. ${route.description}`;
        }

        return {
          ...route,
          riskScore,
          safetyScore,
          color,
          description: desc
        };
      });

      setRoutes(computedRoutes);
      // Select the safest route by default
      const sortedBySafety = [...computedRoutes].sort((a, b) => b.safetyScore - a.safetyScore);
      setSelectedRoute(sortedBySafety[0]);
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
