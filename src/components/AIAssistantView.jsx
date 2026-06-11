import React, { useState, useRef, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { MessageSquare, Send, Sparkles, Shield, Cpu, HelpCircle, RefreshCw } from 'lucide-react';
import { AI_KNOWLEDGE_BASE } from '../mockData';

const COLORS = ['#EF4444', '#FACC15', '#06B6D4', '#3B82F6', '#8B5CF6', '#22C55E'];

export default function AIAssistantView({ incidentsList = [] }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: `Greetings. I am the Crime RAG Intelligence assistant. I have mapped **${14284 + incidentsList.length - 12} local events** alongside current municipal lighting and patrol metrics.\n\nAsk me about regional trends, hotspots, or relative safety ratings.`,
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [ragStatus, setRagStatus] = useState('Standby');
  const chatEndRef = useRef(null);

  // Auto-scroll to chat bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const queryText = textToSend || inputText;
    if (!queryText.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: queryText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputText('');

    // Simulate RAG retrieval latency
    setIsTyping(true);
    setRagStatus('Retrieving Local Vectors...');

    setTimeout(() => {
      setRagStatus('Reranking Crime Indices...');
      
      fetch('http://localhost:5000/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText })
      })
        .then(res => res.json())
        .then(data => {
          const replyMessage = {
            id: Date.now() + 1,
            sender: 'assistant',
            text: data.text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            hasChart: data.hasChart,
            chartType: data.chartType,
            chartData: data.chartData
          };
          setMessages(prev => [...prev, replyMessage]);
          setIsTyping(false);
          setRagStatus('System Idle');
        })
        .catch(err => {
          console.error("AI assistant API fetch error, using local fallback:", err);
          
          const matchingIncidents = incidentsList.filter(incident => {
            const q = queryText.toLowerCase();
            return incident.title.toLowerCase().includes(q) ||
                   incident.description.toLowerCase().includes(q) ||
                   incident.district.toLowerCase().includes(q) ||
                   incident.type.toLowerCase().includes(q);
          });

          const matchedKB = AI_KNOWLEDGE_BASE.find(kb => 
            queryText.toLowerCase().includes(kb.query.toLowerCase()) ||
            kb.query.toLowerCase().includes(queryText.toLowerCase())
          );

          let replyMessage = {
            id: Date.now() + 1,
            sender: 'assistant',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          if (matchingIncidents.length > 0 && queryText.length > 2) {
            const incidentDetails = matchingIncidents.slice(0, 3).map((inc, idx) => 
              `**${idx + 1}. [${inc.risk} Risk] ${inc.title}**\n   *Type*: ${inc.type} | *District*: ${inc.district}\n   *Details*: ${inc.description}`
            ).join('\n\n');
            replyMessage.text = `[Offline Mode] I found **${matchingIncidents.length} matching events**:\n\n${incidentDetails}`;
          } else if (matchedKB) {
            replyMessage.text = matchedKB.reply;
            if (matchedKB.hasChart) {
              replyMessage.hasChart = true;
              replyMessage.chartType = matchedKB.chartType;
              replyMessage.chartData = matchedKB.chartData;
            }
          } else {
            replyMessage.text = `I've analyzed your query in offline mode: "${queryText}". No exact matches.`;
          }

          setMessages(prev => [...prev, replyMessage]);
          setIsTyping(false);
          setRagStatus('System Idle');
        });
    }, 600);
  };

  // Helper to render inline charts inside bubble
  const renderInlineChart = (chartType, data) => {
    if (!data) return null;

    return (
      <div style={{
        marginTop: '1rem',
        padding: '1rem',
        backgroundColor: 'var(--bg-app)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        width: '100%',
        height: '220px'
      }}>
        {chartType === 'bar' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ left: -25, right: 10, top: 10, bottom: 0 }}>
              <XAxis dataKey="name" stroke="var(--text-muted)" style={{ fontSize: '0.65rem' }} />
              <YAxis stroke="var(--text-muted)" style={{ fontSize: '0.65rem' }} />
              <Tooltip contentStyle={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }} />
              <Bar dataKey="Safety" fill="var(--safe-zone)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Risk" fill="var(--high-risk)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'line' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ left: -25, right: 10, top: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" style={{ fontSize: '0.65rem' }} />
              <YAxis stroke="var(--text-muted)" style={{ fontSize: '0.65rem' }} />
              <Tooltip contentStyle={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }} />
              <Line type="monotone" dataKey="incidents" stroke="var(--high-risk)" strokeWidth={2.5} />
              <Line type="monotone" dataKey="resolved" stroke="var(--safe-zone)" strokeWidth={1.5} />
            </LineChart>
          </ResponsiveContainer>
        )}

        {chartType === 'pie' && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'calc(100vh - 130px)' }}>
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>AI Crime Intelligence Assistant</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Retrieve crime trend summaries, local safety rankings, or route descriptions via custom RAG indexes.
        </p>
      </div>

      {/* Main split work area */}
      <div className="assistant-layout" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '1.5rem',
        flex: 1,
        minHeight: 0
      }}>
        {/* Left Side: Conversational Chat */}
        <div className="premium-card" style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          backgroundColor: 'var(--bg-card)',
          overflow: 'hidden'
        }}>
          {/* Messages Log Container */}
          <div style={{
            flex: 1,
            padding: '1.5rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} style={{
                  display: 'flex',
                  justifyContent: isUser ? 'flex-end' : 'flex-start',
                  width: '100%'
                }}>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    gap: '0.25rem'
                  }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {isUser ? 'You' : 'Intelligence Engine'} • {msg.time}
                    </span>
                    <div style={{
                      backgroundColor: isUser ? 'var(--accent)' : 'var(--bg-app)',
                      color: isUser ? '#0F172A' : 'var(--text-main)',
                      border: isUser ? 'none' : '1px solid var(--border)',
                      padding: '1rem 1.25rem',
                      borderRadius: isUser ? '16px 16px 0 16px' : '16px 16px 16px 0',
                      lineHeight: 1.5,
                      fontSize: '0.85rem',
                      whiteSpace: 'pre-line'
                    }}>
                      {msg.text}
                      {msg.hasChart && renderInlineChart(msg.chartType, msg.chartData)}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>System Processing...</span>
                  <div style={{
                    backgroundColor: 'var(--bg-app)',
                    border: '1px solid var(--border)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '16px 16px 16px 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)'
                  }}>
                    <RefreshCw size={14} className="spin-animation" style={{ animation: 'spin 1.5s linear infinite' }} />
                    Retrieving database contexts...
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Form panel */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{
              padding: '1rem',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              gap: '0.75rem',
              backgroundColor: 'var(--bg-app)'
            }}
          >
            <input
              type="text"
              placeholder="Ask the security RAG assistant..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-main)',
                fontSize: '0.9rem'
              }}
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="button-primary"
              style={{ padding: '0.75rem 1.25rem', opacity: (!inputText.trim() || isTyping) ? 0.6 : 1 }}
            >
              <Send size={16} /> Send
            </button>
          </form>
        </div>

        {/* Right Side: Quick Prompts & Engine Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Quick Prompts */}
          <div className="premium-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HelpCircle size={16} color="var(--accent)" /> Suggested Queries
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {AI_KNOWLEDGE_BASE.map((kb) => (
                <button
                  key={kb.query}
                  onClick={() => handleSend(kb.query)}
                  disabled={isTyping}
                  style={{
                    textAlign: 'left',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.15s'
                  }}
                  className="quick-prompt-btn"
                >
                  <MessageSquare size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                  <span>{kb.query}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Engine Parameters Card */}
          <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Cpu size={16} color="var(--accent)" /> Retrieval Engine Specs
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                <span style={{ fontWeight: 700, color: 'var(--safe-zone)' }}>{ragStatus}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Context Windows:</span>
                <span style={{ fontWeight: 600 }}>4,096 tokens</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Vector Database:</span>
                <span style={{ fontWeight: 600 }}>In-Memory FAISS (Mock)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Embedding Models:</span>
                <span style={{ fontWeight: 600 }}>Gemini-Embeddings-v1</span>
              </div>
            </div>
            
            {/* Disclaimer */}
            <div style={{
              backgroundColor: 'rgba(6, 182, 212, 0.05)',
              border: '1px solid var(--accent-glow)',
              padding: '0.75rem',
              borderRadius: '6px',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              lineHeight: 1.4
            }}>
              This assistant simulates a full Retrieval-Augmented Generation dashboard. Response templates are populated from vector incident logs of May 2026.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spin-animation {
          animation: spin 1.5s linear infinite;
        }
        .quick-prompt-btn:hover {
          background-color: var(--border) !important;
          border-color: var(--accent) !important;
          transform: translateX(2px);
        }
        @media (max-width: 900px) {
          .assistant-layout {
            grid-template-columns: 1fr !important;
            height: auto !important;
          }
          .assistant-layout > div {
            height: 500px !important;
          }
        }
      `}</style>
    </div>
  );
}
