import React from 'react';
import { FileText, FolderOpen, CheckCircle, Clock } from 'lucide-react';
import './SurvivorDashboard.css';

export default function SurvivorDashboard() {
  return (
    <div className="animate-fade">
      {/* Hero Title & Stats */}
      <section className="hero-section">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
          <div>
            <h1 className="hero-title" style={{marginBottom: '0.5rem'}}>State vs. DOE</h1>
            <p className="text-tertiary" style={{marginBottom: '2rem'}}>Case ID: <span className="highlight-pink" style={{fontFamily: 'monospace'}}>C-2023-089</span> • Assigned: Legal Counsel Sullivan</p>
          </div>
          
          <div className="status-badge live pill" style={{background: 'rgba(106, 253, 178, 0.1)', color: 'var(--accent-green)', padding: '0.5rem 1rem'}}>
             Status: Active Pre-Trial Investigation
          </div>
        </div>
        
        <div className="stats-bars">
          {/* Massive Green Pill */}
          <div className="stat-pill gradient-green pill">
            <div className="stat-content">
              <span className="stat-label">Verified Evidence</span>
              <span className="stat-value">24</span>
            </div>
            <CheckCircle size={32} opacity={0.5} />
          </div>
          
          {/* Massive Yellow Pill */}
          <div className="stat-pill highlight-yellow pill">
            <div className="stat-content">
              <span className="stat-label">Pending Review</span>
              <span className="stat-value" style={{ color: '#6a5f00' }}>08</span>
            </div>
            <Clock size={32} opacity={0.5} color="#6a5f00" />
          </div>
        </div>
      </section>

      {/* Split Content Area */}
      <section className="dashboard-grid">
        
        {/* Left Column: Narrative Grid */}
        <div className="narrative-grid-container">
          <h2 className="section-title">Narrative Log</h2>
          <div className="narrative-grid">
            
            <div className="narrative-card glass-panel">
              <div className="card-header">
                <div className="icon-wrapper green-glow pill"><FileText size={16}/></div>
                <span className="timestamp text-tertiary">Dec 14, 2023 • 14:20</span>
              </div>
              <h3>Initial Incident Report</h3>
              <div className="card-tags">
                <span className="tag pill">Memory Map</span>
              </div>
            </div>

            <div className="narrative-card glass-panel">
              <div className="card-header">
                <div className="icon-wrapper yellow-glow pill"><FolderOpen size={16}/></div>
                <span className="timestamp text-tertiary">Dec 12, 2023 • 09:15</span>
              </div>
              <h3>Workspace Photo Log</h3>
              <div className="card-tags">
                <span className="tag pill">Evidence</span>
                <span className="tag pill verified">Verified</span>
              </div>
            </div>
            
            <div className="narrative-card glass-panel">
              <div className="card-header">
                <div className="icon-wrapper lavender-glow pill"><FileText size={16}/></div>
                <span className="timestamp text-tertiary">Nov 28, 2023 • 18:45</span>
              </div>
              <h3>Voice Memo: Witness A</h3>
              <div className="card-tags">
                <span className="tag pill">Audio</span>
              </div>
            </div>

            <div className="narrative-card glass-panel">
              <div className="card-header">
                <div className="icon-wrapper green-glow pill"><FolderOpen size={16}/></div>
                <span className="timestamp text-tertiary">Nov 27, 2023 • 23:10</span>
              </div>
              <h3>Geolocation Metadata</h3>
              <div className="card-tags">
                <span className="tag pill">Evidence</span>
                <span className="tag pill verified">Verified</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Activity Stack */}
        <div className="activity-container">
          <h2 className="section-title">Recent Activity</h2>
          
          <div className="activity-stack">
            <div className="activity-card glass-panel overlap-1 color-lavender">
              <div className="activity-avatar pill">EV</div>
              <div className="activity-info">
                <h4>Elena Vance</h4>
                <span className="activity-action">Added a Memory • 2h ago</span>
              </div>
            </div>

            <div className="activity-card glass-panel overlap-2 color-yellow">
              <div className="activity-avatar pill">MT</div>
              <div className="activity-info">
                <h4>Marcus Thorne</h4>
                <span className="activity-action" style={{ color: '#6a5f00' }}>Verified Evidence • 5h ago</span>
              </div>
            </div>

            <div className="activity-card glass-panel overlap-3 color-pink">
              <div className="activity-avatar pill">SJ</div>
              <div className="activity-info">
                <h4>Sarah Jenkins</h4>
                <span className="activity-action" style={{ color: '#9f0519' }}>Requested Review • 1d ago</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
