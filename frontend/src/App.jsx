import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Wallet, ShieldAlert, Bot, MessageSquare, 
  Settings, User, ChevronRight, Activity, ArrowRight,
  CloudRain, ShieldCheck, BadgeCheck, X, Zap, Target
} from 'lucide-react';
import './index.css';

function App() {
  // App States
  const [step, setStep] = useState(1);
  const [policyActive, setPolicyActive] = useState(false);
  
  // User Personalization States
  const [name, setName] = useState('Rahul');
  const [location, setLocation] = useState('Mumbai');
  const [dailyEarnings, setDailyEarnings] = useState(500);
  
  // Dashboard & Simulation States
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [fraudScore, setFraudScore] = useState(8); 
  const [totalSaved, setTotalSaved] = useState(1250);
  
  // AI Help Center State
  const [showAiChat, setShowAiChat] = useState(false);
  const aiChatEndRef = useRef(null);

  // Computed Budgeting Data
  const monthlyEarnings = dailyEarnings * 26; // Assuming 26 working days
  const basePremium = location === 'Mumbai' ? 75 : location === 'Delhi' ? 65 : 55;
  const premiumPercentage = ((basePremium * 4) / monthlyEarnings * 100).toFixed(1);
  
  const handleRegister = async (e) => {
    e.preventDefault();
    setStep(2);
    // Silent backend call implementation unchanged
    try {
      await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location, dailyEarnings: Number(dailyEarnings) })
      });
    } catch (err) {}
  };

  const handleActivate = () => {
    setPolicyActive(true);
    setStep(3);
  };

  const simulateTrigger = async () => {
    setStep(4);
    
    const events = [
      { delay: 800, title: "Severe Weather Detected", desc: `Satellite API confirmed heavy disruption in ${location}` },
      { delay: 2000, title: "Parametric Claim Initiated", desc: "No manual intervention required." },
      { delay: 3500, title: "AI Fraud Assurance", desc: "Geolocation Verified. No anomalies detected." },
      { delay: 5000, title: "Instant Payout Processed", desc: `₹${dailyEarnings} credited to linked account.` }
    ];

    for (let i = 0; i < events.length; i++) {
        setTimeout(() => {
            setTimelineEvents(prev => [...prev, events[i]]);
            if (i === 2) setFraudScore(94);
            if (i === 3) setTotalSaved(prev => prev + Number(dailyEarnings));
        }, events[i].delay);
    }
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <ShieldCheck size={28} color="var(--primary)" />
          ShieldShift Pro
        </div>
        
        <nav>
          <div className="nav-item active"><LayoutDashboard size={18} /> Dashboard</div>
          <div className="nav-item"><Wallet size={18} /> Policies</div>
          <div className="nav-item"><Activity size={18} /> Claims History</div>
          <div className="nav-item"><Target size={18} /> Income Strategy</div>
          <div className="nav-item"><Settings size={18} /> Settings</div>
        </nav>

        <div className="profile-card">
          <div className="avatar">{name.charAt(0)}</div>
          <div>
            <div style={{fontSize: '14px', fontWeight: 600, color: '#fff'}}>{name}</div>
            <div style={{fontSize: '12px', color: 'var(--text-muted)'}}>Independent Contractor</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div>
            <h1 className="header-title">Welcome back, {name}.</h1>
            <p className="header-subtitle">Manage your income protection and risk analytics.</p>
          </div>
          <div className="badge badge-active" style={{padding: '8px 16px', fontSize: '13px'}}>
            System Status: Operational
          </div>
        </header>

        <div className="dashboard-grid">
          
          {/* Card 1: Registration/Setup */}
          <div className="glass-card">
            <h2 className="card-title"><User size={18} /> Verification & Setup</h2>
            {step === 1 ? (
              <form onSubmit={handleRegister}>
                 <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Operating Zone (City)</label>
                  <select className="form-select" value={location} onChange={e => setLocation(e.target.value)}>
                    <option value="Mumbai">Mumbai (High Risk)</option>
                    <option value="Delhi">Delhi (Medium Risk)</option>
                    <option value="Bengaluru">Bengaluru (Variable Risk)</option>
                    <option value="Chennai">Chennai (High Risk)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Target Daily Earnings (₹)</label>
                  <input type="number" className="form-input" value={dailyEarnings} onChange={e => setDailyEarnings(Number(e.target.value))} required />
                </div>
                <button type="submit" className="btn btn-primary">
                  Calculate Personal Strategy <ArrowRight size={18} />
                </button>
              </form>
            ) : (
              <div>
                <div className="budget-item">
                  <div className="budget-label"><span>Verified Operator</span><span>{name}</span></div>
                </div>
                <div className="budget-item">
                  <div className="budget-label"><span>Assigned Zone</span><span>{location}</span></div>
                </div>
                <div className="budget-item">
                  <div className="budget-label"><span>Earnings Baseline</span><span>₹{dailyEarnings}/day</span></div>
                </div>
                <button className="btn btn-outline" onClick={() => {setStep(1); setPolicyActive(false); setTimelineEvents([])}} style={{marginTop: '24px'}}>
                  Update Details
                </button>
              </div>
            )}
          </div>

          {/* Card 2: Income Budgeting & Strategy */}
          <div className="glass-card">
            <h2 className="card-title"><Target size={18} /> Income Strategy & Budget</h2>
            {step >= 2 ? (
              <>
                <div className="metric-value-large">₹{monthlyEarnings}</div>
                <p style={{fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px'}}>Estimated Monthly Earnings</p>
                
                <div className="budget-item">
                  <div className="budget-label"><span>Recommended Emergency Fund</span><span>₹{monthlyEarnings * 3}</span></div>
                  <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '30%'}}></div></div>
                  <p style={{fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px'}}>Based on 3 months of baseline earnings</p>
                </div>

                <div className="budget-item" style={{marginTop: '24px'}}>
                  <div className="budget-label"><span>Premium Allocation</span><span>₹{basePremium}/week</span></div>
                  <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: `${premiumPercentage}%`, background: 'var(--success)'}}></div></div>
                  <p style={{fontSize: '11px', color: 'var(--success)', marginTop: '4px'}}>Highly affordable: Only {premiumPercentage}% of your monthly income</p>
                </div>
              </>
            ) : (
              <div style={{color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', margin: '40px 0'}}>
                Complete setup to generate your personalized income strategy.
              </div>
            )}
          </div>

          {/* Card 3: ShieldShift Policy Operations */}
          <div className="glass-card">
            <h2 className="card-title"><Zap size={18} /> Active Protection</h2>
            {step >= 2 ? (
              <>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
                  <span style={{color: 'var(--text-muted)', fontSize: '14px'}}>Status</span>
                  <span className={policyActive ? "badge badge-active" : "badge badge-pending"}>
                    {policyActive ? "ACTIVE" : "PENDING"}
                  </span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
                  <span style={{color: 'var(--text-muted)', fontSize: '14px'}}>Zone Risk Level</span>
                  <span style={{color: location === 'Mumbai' || location === 'Chennai' ? 'var(--danger)' : 'var(--warning)', fontWeight: 600}}>
                    {location === 'Mumbai' || location === 'Chennai' ? 'Severe' : 'Elevated'}
                  </span>
                </div>

                {!policyActive && (
                  <button onClick={handleActivate} className="btn btn-primary" style={{marginTop: 'auto'}}>
                    <ShieldCheck size={18} /> Activate Income Shield
                  </button>
                )}

                {policyActive && step === 3 && (
                  <button onClick={simulateTrigger} className="btn btn-outline" style={{marginTop: 'auto', borderColor: 'var(--primary)', color: 'var(--primary)'}}>
                    <CloudRain size={18} /> Simulate Network Disruption
                  </button>
                )}

                {step === 4 && (
                  <div style={{background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', padding: '12px', borderRadius: '8px', color: 'var(--success)', fontSize: '13px', display: 'flex', gap: '8px', alignItems: 'center'}}>
                    <CheckCircle2 size={18} /> Payout executed automatically
                  </div>
                )}
              </>
            ) : (
              <div style={{color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', margin: '40px 0'}}>
                Policy dormant. Awaiting zone and income variables.
              </div>
            )}
          </div>

          {/* Card 4: Risk Analytics (Span 2) */}
          {step >= 2 && (
            <div className="glass-card col-span-2">
               <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px'}}>
                 <h2 className="card-title" style={{marginBottom: 0}}><Activity size={18} /> Parametric Zone Forecast</h2>
                 <div className="badge" style={{background: 'rgba(255,255,255,0.05)'}}>AI Model v2.4 Active</div>
               </div>
               <p style={{fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px'}}>7-Day AI Disruption Probability tracking for {location}. Triggers fire automatically upon severe index.</p>
               
               <div className="forecast-grid">
                  <div className="forecast-day"><span>Today</span><div className="risk-dot risk-low"></div></div>
                  <div className="forecast-day"><span>Tomorrow</span><div className="risk-dot risk-low"></div></div>
                  <div className="forecast-day"><span>Wed</span><div className="risk-dot risk-medium"></div></div>
                  <div className="forecast-day"><span>Thu</span><div className="risk-dot risk-high"></div></div>
                  <div className="forecast-day"><span>Fri</span><div className="risk-dot risk-high"></div></div>
                  <div className="forecast-day"><span>Sat</span><div className="risk-dot risk-medium"></div></div>
                  <div className="forecast-day"><span>Sun</span><div className="risk-dot risk-low"></div></div>
               </div>
            </div>
          )}

          {/* Card 5: Timeline & Analytics */}
          {step === 4 && (
            <div className="glass-card col-span-3" style={{display: 'flex', gap: '48px'}}>
              <div style={{flex: 1}}>
                <h2 className="card-title"><Activity size={18} /> Autonomous Execution Log</h2>
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-title">Surveillance Active</div>
                    <div className="timeline-desc">Real-time parameters loaded for {location}.</div>
                  </div>
                  {timelineEvents.map((ev, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-title" style={{color: i === 3 ? 'var(--success)' : '#fff'}}>{ev.title}</div>
                      <div className="timeline-desc">{ev.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{width: '300px', display: 'flex', flexDirection: 'column', gap: '24px'}}>
                 <div style={{background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)', padding: '20px', borderRadius: '12px'}}>
                    <div style={{fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px'}}><ShieldAlert size={16}/> AI Fraud Confidence</div>
                    <div style={{fontSize: '24px', fontWeight: 700, color: timelineEvents.length >= 3 ? 'var(--success)' : '#fff'}}>{fraudScore}%</div>
                    <div style={{fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px'}}>Verified via biometric & geographic cross-referencing.</div>
                 </div>

                 <div style={{background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)', padding: '20px', borderRadius: '12px'}}>
                    <div style={{fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px'}}><BadgeCheck size={16}/> Cumulative Protections</div>
                    <div style={{fontSize: '24px', fontWeight: 700, color: 'var(--primary)'}}>₹{totalSaved}</div>
                    <div style={{fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px'}}>Total earnings safeguarded during active policy periods.</div>
                 </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* AI Help Center Floating Component */}
      <div className="ai-help-btn" onClick={() => setShowAiChat(true)}>
        <Bot size={28} />
      </div>

      {showAiChat && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div style={{display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px'}}>
               <Bot size={18} color="var(--primary)" /> Shield AI Assistant
            </div>
            <button onClick={() => setShowAiChat(false)} style={{background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer'}}>
              <X size={18} />
            </button>
          </div>
          <div className="ai-chat-body">
            <div className="ai-message">
              Hello {name}, I'm your ShieldShift AI. I notice you operate in {location} where the current risk quotient is {location === 'Mumbai' || location === 'Chennai' ? 'Severe' : 'Elevated'}.
            </div>
            {step >= 2 && (
              <div className="ai-message">
                Excellent! I see you've set a target of ₹{dailyEarnings}/day. Based on our predictive modeling, I've categorized your premium at only {premiumPercentage}% of your monthly income. This ensures professional-grade protection without breaking your budget. How can I assist you today?
              </div>
            )}
            <div ref={aiChatEndRef} />
          </div>
          <div className="ai-chat-input">
            <input type="text" placeholder="Ask AI about claims, premiums..." />
            <button style={{background: 'var(--primary-gradient)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#000', cursor: 'pointer'}}>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
