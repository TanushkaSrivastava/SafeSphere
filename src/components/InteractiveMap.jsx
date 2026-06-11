import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, MapPin, AlertTriangle, ShieldCheck, Layers, HelpCircle } from 'lucide-react';
import { DISTRICTS, HEATMAP_POINTS, RISK_POLYGONS } from '../mockData';

// Map Coordinate Boundaries (Delhi NCR / Noida Region focus)
const LAT_MIN = 28.45;
const LAT_MAX = 28.68;
const LNG_MIN = 77.02;
const LNG_MAX = 77.45;

export default function InteractiveMap({
  incidents = [],
  activeFilters = {},
  showHeatmap = true,
  showClusters = false,
  showPolygons = true,
  activeRoute = null, // Can pass a route object to draw
  onMarkerClick = null
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedIncident, setSelectedIncident] = useState(null);
  
  const mapRef = useRef(null);

  const dynamicDistricts = Object.keys(DISTRICTS).reduce((acc, name) => {
    let score = DISTRICTS[name].safetyScore;
    const newIncidentsInDistrict = incidents.filter(i => i.district === name && i.id > 12);
    newIncidentsInDistrict.forEach(incident => {
      if (incident.risk === 'High') score -= 15;
      else if (incident.risk === 'Medium') score -= 8;
      else score -= 3;
    });
    score = Math.max(5, Math.min(99, score));
    let risk = 'Safe';
    if (score < 40) risk = 'High';
    else if (score < 70) risk = 'Medium';
    
    acc[name] = { ...DISTRICTS[name], safetyScore: score, risk };
    return acc;
  }, {});

  const dynamicHeatmapPoints = [
    ...HEATMAP_POINTS,
    ...incidents.filter(i => i.id > 12).map(i => ({
      lat: i.lat,
      lng: i.lng,
      weight: i.risk === 'High' ? 0.9 : i.risk === 'Medium' ? 0.6 : 0.2
    }))
  ];

  // Resize listener
  useEffect(() => {
    if (mapRef.current) {
      setDimensions({
        width: mapRef.current.clientWidth,
        height: mapRef.current.clientHeight || 500
      });
    }
    const handleResize = () => {
      if (mapRef.current) {
        setDimensions({
          width: mapRef.current.clientWidth,
          height: mapRef.current.clientHeight || 500
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Project lat/lng to local X/Y coords
  const project = (lat, lng) => {
    const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * dimensions.width;
    // Y is inverted in screen coordinates
    const y = (1 - (lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * dimensions.height;
    return { x, y };
  };

  // Zoom handlers
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.3, 4));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.3, 0.8));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedIncident(null);
  };

  // Dragging/Panning handlers
  const handleMouseDown = (e) => {
    if (e.target.tagName === 'button' || e.target.closest('button')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Background Road Networks to make it look like a real map
  const renderRoads = () => {
    // Define main route intersections connecting our districts
    const nodes = Object.entries(dynamicDistricts).map(([name, val]) => ({
      name,
      ...project(val.lat, val.lng)
    }));

    // Generate paths connecting adjacent nodes
    const paths = [
      ['Old Delhi', 'Connaught Place'],
      ['Connaught Place', 'Mayur Vihar'],
      ['Mayur Vihar', 'Noida Sector 18'],
      ['Noida Sector 18', 'Noida Sector 62'],
      ['Indirapuram', 'Noida Sector 62'],
      ['Indirapuram', 'Mayur Vihar'],
      ['Connaught Place', 'Saket'],
      ['Saket', 'Cyber City'],
      ['Cyber City', 'Dwarka'],
      ['Dwarka', 'Connaught Place']
    ];

    return (
      <g stroke="var(--border)" strokeWidth="1.5" strokeOpacity="0.35" fill="none">
        {paths.map(([fromName, toName], idx) => {
          const fromNode = nodes.find(n => n.name === fromName);
          const toNode = nodes.find(n => n.name === toName);
          if (!fromNode || !toNode) return null;
          return (
            <line
              key={`road-${idx}`}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              strokeDasharray="4 4"
            />
          );
        })}
      </g>
    );
  };

  // Filtered incidents
  const filteredIncidents = incidents.filter(incident => {
    if (activeFilters.type && incident.type !== activeFilters.type) return false;
    if (activeFilters.risk && incident.risk !== activeFilters.risk) return false;
    if (activeFilters.district && incident.district !== activeFilters.district) return false;
    return true;
  });

  return (
    <div
      ref={mapRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: 'var(--bg-app)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none'
      }}
    >
      {/* Background Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.05,
        backgroundImage: 'linear-gradient(to right, var(--text-main) 1px, transparent 1px), linear-gradient(to bottom, var(--text-main) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        pointerEvents: 'none'
      }}></div>

      {/* SVG Canvas with Zoom & Pan wrapper */}
      <svg
        width="100%"
        height="100%"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
          transition: isDragging ? 'none' : 'transform 0.15s ease-out'
        }}
      >
        <defs>
          {/* Radial gradients for heatmap glowing effect */}
          <radialGradient id="heat-high" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--high-risk)" stopOpacity="0.6" />
            <stop offset="60%" stopColor="var(--high-risk)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--high-risk)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heat-medium" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--medium-risk)" stopOpacity="0.6" />
            <stop offset="60%" stopColor="var(--medium-risk)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--medium-risk)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heat-safe" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--safe-zone)" stopOpacity="0.5" />
            <stop offset="60%" stopColor="var(--safe-zone)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--safe-zone)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Road Networks */}
        {renderRoads()}

        {/* 1. Risk Zone Polygons Layer */}
        {showPolygons && RISK_POLYGONS.map((poly) => {
          const pointsStr = poly.points
            .map(p => {
              const projected = project(p.lat, p.lng);
              return `${projected.x},${projected.y}`;
            })
            .join(' ');

          return (
            <polygon
              key={poly.id}
              points={pointsStr}
              fill={poly.color}
              fillOpacity={poly.opacity}
              stroke={poly.color}
              strokeWidth="1.5"
              strokeDasharray={poly.risk === 'High' ? '4' : 'none'}
              style={{ transition: 'opacity 0.2s' }}
            />
          );
        })}

        {/* 2. Heatmap Layer */}
        {showHeatmap && dynamicHeatmapPoints.map((point, index) => {
          const { x, y } = project(point.lat, point.lng);
          let gradId = 'heat-medium';
          if (point.weight >= 0.75) gradId = 'heat-high';
          else if (point.weight <= 0.25) gradId = 'heat-safe';

          return (
            <circle
              key={`heat-${index}`}
              cx={x}
              cy={y}
              r={55 * point.weight}
              fill={`url(#${gradId})`}
              style={{ pointerEvents: 'none' }}
            />
          );
        })}

        {/* 3. Drawing Route Line Overlay */}
        {activeRoute && (
          <g>
            {/* Draw Path shadow/base line */}
            <path
              d={activeRoute.points.reduce((acc, p, idx) => {
                const proj = project(p.lat, p.lng);
                return acc + (idx === 0 ? `M ${proj.x} ${proj.y}` : ` L ${proj.x} ${proj.y}`);
              }, '')}
              stroke="#000000"
              strokeWidth="6"
              strokeOpacity="0.15"
              fill="none"
            />
            {/* Active route line */}
            <path
              d={activeRoute.points.reduce((acc, p, idx) => {
                const proj = project(p.lat, p.lng);
                return acc + (idx === 0 ? `M ${proj.x} ${proj.y}` : ` L ${proj.x} ${proj.y}`);
              }, '')}
              stroke={activeRoute.color}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={activeRoute.id === 'route-fast' ? '6 6' : 'none'}
            />
            {/* Animated dotted runner overlay representing GPS movement */}
            <path
              d={activeRoute.points.reduce((acc, p, idx) => {
                const proj = project(p.lat, p.lng);
                return acc + (idx === 0 ? `M ${proj.x} ${proj.y}` : ` L ${proj.x} ${proj.y}`);
              }, '')}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="6 20"
              style={{
                strokeDashoffset: 100,
                animation: 'routeFlow 4s linear infinite'
              }}
            />
            {/* Style inline animation specifically for GPS route flow */}
            <style>{`
              @keyframes routeFlow {
                to { stroke-dashoffset: 0; }
              }
            `}</style>
          </g>
        )}

        {/* 4. Base District Anchor Nodes */}
        {Object.entries(dynamicDistricts).map(([name, data]) => {
          const { x, y } = project(data.lat, data.lng);
          const isHovered = hoveredNode === name;
          return (
            <g
              key={name}
              onMouseEnter={() => setHoveredNode(name)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'help' }}
            >
              <circle
                cx={x}
                cy={y}
                r={isHovered ? 12 : 8}
                fill={data.risk === 'High' ? 'var(--high-risk)' : data.risk === 'Medium' ? 'var(--medium-risk)' : 'var(--safe-zone)'}
                opacity={0.2}
                className={data.risk === 'High' ? 'pulse-glow-red' : 'pulse-glow-green'}
              />
              <circle
                cx={x}
                cy={y}
                r={isHovered ? 5 : 3.5}
                fill="var(--text-main)"
                stroke={data.risk === 'High' ? 'var(--high-risk)' : data.risk === 'Medium' ? 'var(--medium-risk)' : 'var(--safe-zone)'}
                strokeWidth="1.5"
              />
              {/* Text label */}
              <text
                x={x}
                y={y - 12}
                textAnchor="middle"
                style={{
                  fill: 'var(--text-main)',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  backgroundColor: 'var(--bg-card)',
                  textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                  pointerEvents: 'none'
                }}
              >
                {name}
              </text>
            </g>
          );
        })}

        {/* 5. Incident Markers */}
        {filteredIncidents.map((incident) => {
          const { x, y } = project(incident.lat, incident.lng);
          const isSelected = selectedIncident?.id === incident.id;

          return (
            <g
              key={incident.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIncident(incident);
                if (onMarkerClick) onMarkerClick(incident);
              }}
              style={{ cursor: 'pointer' }}
            >
              {/* Animated outer ring for high-risk markers */}
              {incident.risk === 'High' && (
                <circle cx={x} cy={y} r={14} fill="var(--high-risk)" opacity={0.25} className="pulse-glow-red" />
              )}
              {/* Actual Pin Marker Pinhead */}
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 8 : 6}
                fill={incident.risk === 'High' ? 'var(--high-risk)' : incident.risk === 'Medium' ? 'var(--medium-risk)' : 'var(--safe-zone)'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <circle cx={x} cy={y} r={2} fill="#FFFFFF" />
            </g>
          );
        })}
      </svg>

      {/* Floating Map Controls HUD */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        zIndex: 50
      }}>
        <button onClick={handleZoomIn} className="glass-panel" style={{
          width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-main)', border: '1px solid var(--border)', cursor: 'pointer'
        }} title="Zoom In">
          <ZoomIn size={18} />
        </button>
        <button onClick={handleZoomOut} className="glass-panel" style={{
          width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-main)', border: '1px solid var(--border)', cursor: 'pointer'
        }} title="Zoom Out">
          <ZoomOut size={18} />
        </button>
        <button onClick={handleReset} className="glass-panel" style={{
          width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-main)', border: '1px solid var(--border)', cursor: 'pointer'
        }} title="Reset Position">
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Hover Information / Legends Panel */}
      <div className="glass-panel" style={{
        position: 'absolute',
        bottom: '1rem',
        left: '1rem',
        padding: '0.75rem 1rem',
        borderRadius: '8px',
        fontSize: '0.75rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        maxWidth: '220px',
        zIndex: 50
      }}>
        <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Layers size={14} color="var(--accent)" /> Map Layers Active
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--high-risk)' }}></span>
            <span>High Risk Area (RAG - Red)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--medium-risk)' }}></span>
            <span>Medium Risk (RAG - Amber)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--safe-zone)' }}></span>
            <span>Safe Hubs (RAG - Green)</span>
          </div>
        </div>
      </div>

      {/* Selected Incident Popup Modal */}
      {selectedIncident && (
        <div className="glass-panel animate-fade-in" style={{
          position: 'absolute',
          bottom: '1rem',
          right: '1rem',
          left: 'auto',
          width: '280px',
          padding: '1rem',
          borderRadius: '12px',
          zIndex: 60,
          border: `1px solid ${selectedIncident.risk === 'High' ? 'var(--high-risk)' : selectedIncident.risk === 'Medium' ? 'var(--medium-risk)' : 'var(--safe-zone)'}`
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
            <span style={{
              backgroundColor: selectedIncident.risk === 'High' ? 'rgba(239, 68, 68, 0.15)' : selectedIncident.risk === 'Medium' ? 'rgba(250, 204, 21, 0.15)' : 'rgba(34, 197, 94, 0.15)',
              color: selectedIncident.risk === 'High' ? 'var(--high-risk)' : selectedIncident.risk === 'Medium' ? 'var(--medium-risk)' : 'var(--safe-zone)',
              fontSize: '0.65rem',
              fontWeight: 700,
              padding: '0.15rem 0.4rem',
              borderRadius: '4px',
              textTransform: 'uppercase'
            }}>
              {selectedIncident.risk} Risk • {selectedIncident.type}
            </span>
            <button
              onClick={() => setSelectedIncident(null)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 700 }}
            >
              &times;
            </button>
          </div>

          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.25rem' }}>{selectedIncident.title}</h4>
          <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            <span>{selectedIncident.district}</span>
            <span>•</span>
            <span>{selectedIncident.date} {selectedIncident.time}</span>
          </div>
          <p style={{ fontSize: '0.75rem', lineHeight: 1.4, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
            {selectedIncident.description}
          </p>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => {
                alert(`Alert dispatched to ${selectedIncident.district} local control station. Incident ID #${selectedIncident.id}`);
              }}
              style={{
                fontSize: '0.7rem',
                padding: '0.35rem 0.6rem',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: 'var(--primary)',
                color: '#FFFFFF',
                cursor: 'pointer',
                fontWeight: 600,
                flex: 1
              }}
            >
              Report Details
            </button>
            <button
              onClick={() => setSelectedIncident(null)}
              style={{
                fontSize: '0.7rem',
                padding: '0.35rem 0.6rem',
                borderRadius: '4px',
                border: '1px solid var(--border)',
                backgroundColor: 'transparent',
                color: 'var(--text-main)',
                cursor: 'pointer',
                fontWeight: 500
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
