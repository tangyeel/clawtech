import React from 'react';
import { Share2, Lock, Link as LinkIcon, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import './ShareAccess.css';

export default function ShareAccess() {
  return (
    <div className="share-container animate-fade">
      
      {/* Generate Link Section */}
      <section className="generate-section glass-panel">
        <div className="generate-content">
          <div className="icon-wrapper lavender-glow pill" style={{width: 64, height: 64}}>
            <Share2 size={28} />
          </div>
          <div className="generate-text">
            <h2>Create New Access Link</h2>
            <p className="text-tertiary">Generate a time-limited, read-only link to share your dossier and hashed evidence with verified professionals.</p>
          </div>
        </div>

        <div className="generate-form">
          <div className="form-group">
            <label>Recipient Role</label>
            <select className="dark-input pill">
              <option>Law Enforcement Officer</option>
              <option>Therapist / Counselor</option>
              <option>Legal Counsel</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Expiration Timer</label>
            <select className="dark-input pill">
              <option>24 Hours</option>
              <option>48 Hours</option>
              <option>7 Days</option>
              <option>Never (Not Recommended)</option>
            </select>
          </div>

          <button className="btn-primary gradient-green pill flex-center" style={{marginTop: 'auto', padding: '1rem'}}>
            <LinkIcon size={18}/> Generate Secure Link
          </button>
        </div>
      </section>

      {/* Active Links Grid */}
      <section className="active-links-section">
        <h2 className="section-title">Active Sharing Sessions</h2>
        
        <div className="share-grid">
          
          {/* Active Share Card */}
          <div className="share-card glass-panel">
            <div className="share-card-header">
              <div className="recipient-info">
                <span className="recipient-role">Legal Counsel</span>
                <h3>Attorney J. Sullivan</h3>
              </div>
              <span className="status-badge live pill"><Eye size={14}/> Active</span>
            </div>
            
            <div className="share-details">
              <div className="detail-row">
                <span className="text-tertiary">Link URL:</span>
                <span className="code-text">sanctuary.app/s/8f2a...</span>
              </div>
              <div className="detail-row">
                <span className="text-tertiary">Expires In:</span>
                <span className="time-left highlight-yellow">14h 22m</span>
              </div>
            </div>

            <div className="share-card-actions">
              <button className="btn-secondary pill flex-center" style={{color: '#ff716c', borderColor: 'rgba(255,113,108,0.2)'}}>
                <AlertTriangle size={16}/> Revoke Access Now
              </button>
            </div>
          </div>

          {/* Expired Share Card */}
          <div className="share-card glass-panel expired">
            <div className="share-card-header">
              <div className="recipient-info">
                <span className="recipient-role">Law Enforcement</span>
                <h3>Officer D. Marcos</h3>
              </div>
              <span className="status-badge revoked pill"><EyeOff size={14}/> Expired</span>
            </div>
            
            <div className="share-details">
              <div className="detail-row">
                <span className="text-tertiary">Link URL:</span>
                <span className="code-text" style={{textDecoration: 'line-through'}}>sanctuary.app/s/1b9c...</span>
              </div>
              <div className="detail-row">
                <span className="text-tertiary">Status:</span>
                <span>Access terminated on Dec 12</span>
              </div>
            </div>

            <div className="share-card-actions">
              <button className="btn-secondary pill flex-center" disabled>
                Permissions Locked
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
