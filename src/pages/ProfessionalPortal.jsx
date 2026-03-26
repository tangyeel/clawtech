import React, { useState } from 'react';
import { Search, FolderOpen, ChevronRight, Filter } from 'lucide-react';
import './ProfessionalPortal.css';

export default function ProfessionalPortal({ role, onNavigateToCase }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy cases data
  const cases = [
    { id: 'C-2023-089', title: 'State vs. DOE', client: 'Elena Vance', status: 'Active', updated: '2 hours ago', unverifiedCount: 4 },
    { id: 'C-2023-042', title: 'Smith Restraining Order', client: 'Sarah Jenkins', status: 'Pending Review', updated: '1 day ago', unverifiedCount: 12 },
    { id: 'C-2023-115', title: 'Franklin Custody Dispute', client: 'Marcus Thorne', status: 'Active', updated: '3 days ago', unverifiedCount: 0 },
  ];

  const filteredCases = cases.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="portal-container animate-fade">
      
      <header className="portal-header">
        <div>
          <h1 className="hero-title">{role === 'counsel' ? 'Counsel' : 'Agency'} Dashboard</h1>
          <p className="text-tertiary">Manage your active cases and review encrypted evidence.</p>
        </div>
        
        <div className="search-bar glass-panel">
          <Search size={20} className="text-tertiary" />
          <input 
            type="text" 
            placeholder="Search cases by ID, title, or client..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="icon-btn-small pill"><Filter size={18} /></button>
        </div>
      </header>

      <section className="cases-section">
        <h2 className="section-title">Active Cases ({filteredCases.length})</h2>
        
        <div className="cases-list">
          {filteredCases.map(c => (
            <div key={c.id} className="case-row glass-panel" onClick={() => onNavigateToCase(c.id)}>
              <div className="case-icon-wrapper pill lavender-glow">
                <FolderOpen size={24} />
              </div>
              
              <div className="case-info">
                <div className="case-meta-top">
                  <span className="case-id highlight-pink">{c.id}</span>
                  <span className="case-client text-tertiary">{c.client}</span>
                </div>
                <h3>{c.title}</h3>
                <span className="case-updated">Last updated {c.updated}</span>
              </div>
              
              <div className="case-stats">
                {c.unverifiedCount > 0 && (
                  <div className="stat-badge requires-action pill">
                    {c.unverifiedCount} Items Pending Review
                  </div>
                )}
                {c.status === 'Active' && (
                  <div className="stat-badge active pill">Active Phase</div>
                )}
              </div>
              
              <div className="case-action">
                 <button className="icon-btn pill"><ChevronRight size={24} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
