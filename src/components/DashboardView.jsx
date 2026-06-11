import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { Shield, AlertTriangle, ShieldCheck, MapPin, Eye, Bell, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import { DISTRICTS, RECENT_ALERTS, RISK_LEVELS } from '../mockData';

// Custom colors matching styling specs
const COLORS = ['#EF4444', '#FACC15', '#06B6D4', '#3B82F6', '#8B5CF6', '#22C55E'];

export default function DashboardView({ setPage, incidentsList = [] }) {
  // Compute dynamic safety scores for districts based on active incidents
  const dynamicDistricts = Object.keys(DISTRICTS).reduce((acc, name) => {
    let score = DISTRICTS[name].safetyScore;
    
    // Deduct safety index points for active user-logged incidents (id > 12)
    const newIncidentsInDistrict = incidentsList.filter(i => i.district === name && i.id > 12);
    newIncidentsInDistrict.forEach(incident => {
      if (incident.risk === 'High') score -= 15;
      else if (incident.risk === 'Medium') score -= 8;
      else score -= 3;
    });
    
    // Cap score between 5% and 99%
    score = Math.max(5, Math.min(99, score));
    
    // Determine risk category dynamically based on safety score
    let risk = RISK_LEVELS.SAFE;
    if (score < 40) risk = RISK_LEVELS.HIGH;
    else if (score < 70) risk = RISK_LEVELS.MEDIUM;
    
    acc[name] = { ...DISTRICTS[name], safetyScore: score, risk };
    return acc;
  }, {});

  // Compute some dashboard statistics
  const totalIncidents = incidentsList.length;
  const highRiskCount = Object.values(dynamicDistricts).filter(d => d.risk === RISK_LEVELS.HIGH).length;

  // Generate alerts dynamically from new incidents
  const dynamicAlerts = [
    ...incidentsList.filter(i => i.id > 12).map(i => ({
      id: `alert-new-${i.id}`,
      title: `New ${i.risk} Alert - ${i.district}`,
      message: `${i.type}: ${i.description}`,
      type: i.risk === 'High' ? 'Warning' : i.risk === 'Medium' ? 'Caution' : 'Info',
      time: 'Just now',
      level: i.risk
    })),
    ...RECENT_ALERTS
  ];
  const activeAlerts = dynamicAlerts.length;
  
  // Weekly Trend Chart Data
  const trendData = [
    { name: 'Mon', Incidents: 8, Resolved: 6 },
    { name: 'Tue', Incidents: 12, Resolved: 9 },
    { name: 'Wed', Incidents: 9, Resolved: 8 },
    { name: 'Thu', Incidents: 15, Resolved: 12 },
    { name: 'Fri', Incidents: 19, Resolved: 15 },
    { name: 'Sat', Incidents: 16, Resolved: 11 },
    { name: 'Sun', Incidents: 11, Resolved: 10 },
  ];

  // Category distribution data calculation
  const categoryCounts = incidentsList.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + 1;
    return acc;
  }, {});

  const distributionData = Object.keys(categoryCounts).map((key, index) => ({
    name: key,
    value: categoryCounts[key]
  }));

  // Rankings of districts by safety index (ascending safety = higher risk)
  const sortedDistricts = Object.entries(dynamicDistricts)
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => a.safetyScore - b.safetyScore); // lowest safety score first

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Executive Crime Intelligence Dashboard</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Real-time geospatial analytics, regional index statistics, and patrol coordinates.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            fontSize: '0.85rem',
            fontWeight: 500
          }}>
            <Calendar size={16} color="var(--accent)" />
            <span>Today: May 29, 2026</span>
          </div>
          <button onClick={() => setPage('map')} className="button-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            <Eye size={16} /> View Map Live
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid-cols-4">
        {/* Card 1: Total Incidents */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ backgroundColor: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent)', padding: '1rem', borderRadius: '12px' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Weekly Incidents</span>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.15rem 0' }}>{totalIncidents * 3 + 14}</h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--safe-zone)', fontWeight: 600 }}>&darr; 4.8% from last week</span>
          </div>
        </div>

        {/* Card 2: Today's Incidents */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--high-risk)', padding: '1rem', borderRadius: '12px' }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Active Incidents</span>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.15rem 0' }}>{totalIncidents}</h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--high-risk)', fontWeight: 600 }}>&uarr; {activeAlerts} unresolved reports</span>
          </div>
        </div>

        {/* Card 3: High-Risk Zones */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ backgroundColor: 'rgba(250, 204, 21, 0.1)', color: 'var(--medium-risk)', padding: '1rem', borderRadius: '12px' }}>
            <MapPin size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>High-Risk Zones</span>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.15rem 0' }}>{highRiskCount}</h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Mayur Vihar & Old Delhi</span>
          </div>
        </div>

        {/* Card 4: Safety Index */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--safe-zone)', padding: '1rem', borderRadius: '12px' }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Overall Safety Index</span>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.15rem 0' }}>71.4%</h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--safe-zone)', fontWeight: 600 }}>Stable (Patrol Force High)</span>
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid-cols-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
        {/* Crime Trend Chart */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Incident Trend vs. Resolution Rate</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Daily Incident Counts</span>
          </div>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" style={{ fontSize: '0.75rem' }} />
                <YAxis stroke="var(--text-muted)" style={{ fontSize: '0.75rem' }} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="chart-tooltip">
                          <p className="chart-tooltip-title">{label} Reports</p>
                          <p className="chart-tooltip-value" style={{ color: 'var(--high-risk)' }}>
                            Logged: {payload[0].value}
                          </p>
                          <p className="chart-tooltip-value" style={{ color: 'var(--safe-zone)' }}>
                            Resolved: {payload[1].value}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '0.8rem', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="Incidents" stroke="var(--high-risk)" strokeWidth={3} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="Resolved" stroke="var(--safe-zone)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Crime Category Distribution */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Incident Categories</h3>
          <div style={{ width: '100%', height: '200px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="chart-tooltip">
                          <p className="chart-tooltip-title">{payload[0].name}</p>
                          <p className="chart-tooltip-value">Count: {payload[0].value}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              pointerEvents: 'none'
            }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>{totalIncidents}</span>
              <br />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>TotalTypes</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.75rem', justifyContent: 'center' }}>
            {distributionData.map((d, index) => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', minWidth: '40%' }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span style={{ fontWeight: 500 }}>{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lists Section: Risk rankings and Recent Alerts */}
      <div className="grid-cols-2">
        {/* District Risk Rankings */}
        <div className="premium-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>District Safety Index Rankings</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Low Score = High Risk</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {sortedDistricts.slice(0, 5).map((district) => {
              // Determine safety color
              let barColor = 'var(--high-risk)';
              if (district.safetyScore >= 75) barColor = 'var(--safe-zone)';
              else if (district.safetyScore >= 50) barColor = 'var(--medium-risk)';

              return (
                <div key={district.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ fontWeight: 600 }}>{district.name}</span>
                    <span style={{ fontWeight: 700, color: barColor }}>{district.safetyScore}% Safety</span>
                  </div>
                  {/* Progress Bar Container */}
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${district.safetyScore}%`, height: '100%', backgroundColor: barColor, borderRadius: '4px' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real-time Alerts Panel */}
        <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={18} color="var(--accent)" /> Real-Time Intelligence Log
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Updates Live</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto', maxHeight: '280px' }}>
            {dynamicAlerts.map((alert) => {
              let alertBadgeColor = 'rgba(6, 182, 212, 0.15)';
              let alertTextColor = 'var(--accent)';
              
              if (alert.level === RISK_LEVELS.HIGH) {
                alertBadgeColor = 'rgba(239, 68, 68, 0.15)';
                alertTextColor = 'var(--high-risk)';
              } else if (alert.level === RISK_LEVELS.MEDIUM) {
                alertBadgeColor = 'rgba(250, 204, 21, 0.15)';
                alertTextColor = 'var(--medium-risk)';
              }

              return (
                <div key={alert.id} style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-app)',
                  borderLeft: `4px solid ${alertTextColor}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{alert.title}</span>
                    <span style={{
                      backgroundColor: alertBadgeColor,
                      color: alertTextColor,
                      fontSize: '0.7rem',
                      padding: '0.15rem 0.4rem',
                      borderRadius: '4px',
                      fontWeight: 700,
                      textTransform: 'uppercase'
                    }}>{alert.type}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{alert.message}</p>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', alignSelf: 'flex-end', fontStyle: 'italic' }}>{alert.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mini Heatmap Preview & CTA */}
      <div className="premium-card glass-panel" style={{
        padding: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
        border: '1px solid var(--accent)'
      }}>
        <div style={{ maxWidth: '60%' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: 'var(--high-risk)', borderRadius: '50%' }} className="pulse-glow-red"></span>
            Geospatial Hotspot Monitor Active
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem', lineHeight: 1.4 }}>
            Explore risk zone polygons and coordinate clusters for all local areas. Drill down into specific sectors by zooming, clicking popups, or layering density heatmaps.
          </p>
        </div>
        <button onClick={() => setPage('map')} className="button-primary" style={{ minWidth: '180px', justifyContent: 'center' }}>
          Open Full Crime Map <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
