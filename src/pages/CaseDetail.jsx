import React, { useState } from 'react';
import { ChevronLeft, FolderOpen, AlertTriangle, ShieldCheck, Clock, Upload, CheckCircle } from 'lucide-react';
import DossierReport from './DossierReport';
import AuditLedger from './AuditLedger';
import MemoryMap from './MemoryMap';
import './CaseDetail.css';

export default function CaseDetail({ role, caseId, onBack }) {
  const [activeTab, setActiveTab] = useState('evidence'); // 'evidence', 'summary', 'audit'

  // A mock representation of evidence items based on who uploaded them
  const evidenceItems = [
    { id: 1, name: 'Hospital_Records_Dec14.pdf', uploader: 'survivor', status: 'unverified' },
    { id: 2, name: 'Legal_Brief_01.docx', uploader: 'counsel', status: 'submitted' },
    { id: 3, name: 'Camera_Footage_Front.mp4', uploader: 'agency', status: 'verified' }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'unverified':
        return <span className="status pill yellow-glow"><AlertTriangle size={14}/> Unverified (Survivor Upload)</span>;
      case 'submitted':
        return <span className="status pill lavender-glow"><Clock size={14}/> Submitted (Counsel Upload)</span>;
      case 'verified':
        return <span className="status pill green-glow"><ShieldCheck size={14}/> Verified by Agency</span>;
      default:
        return null;
    }
  };

  return (
    <div className="case-detail-container animate-fade">
      <button className="btn-secondary pill mb-4 flex-center" onClick={onBack} style={{width: 'fit-content'}}>
        <ChevronLeft size={16} /> Back to Cases
      </button>

      <div className="case-header glass-panel">
        <div className="case-header-left">
          <span className="case-id highlight-pink">{caseId || 'C-2023-089'}</span>
          <h1 className="hero-title" style={{fontSize: '2.5rem', marginBottom: 0}}>State vs. DOE</h1>
          <p className="text-tertiary">Client: Elena Vance • Assigned Judge: Hon. Mitchell</p>
        </div>
        
        {/* Role-Specific Primary Actions */}
        <div className="case-header-actions">
           {role === 'counsel' && (
             <button className="btn-primary gradient-green pill flex-center pulse-glow-green">
               <Upload size={18}/> Submit Legal Evidence
             </button>
           )}
           {role === 'agency' && (
             <button className="btn-primary highlight-yellow pill flex-center" style={{color: '#6a5f00'}}>
               <CheckCircle size={18}/> Verify Pending Items
             </button>
           )}
        </div>
      </div>

      <div className="case-tabs">
        <button className={`tab-btn pill ${activeTab === 'evidence' ? 'active' : ''}`} onClick={() => setActiveTab('evidence')}>Evidence Ledger</button>
        <button className={`tab-btn pill ${activeTab === 'summary' ? 'active' : ''}`} onClick={() => setActiveTab('summary')}>Case Summary (Dossier)</button>
        <button className={`tab-btn pill ${activeTab === 'map' ? 'active' : ''}`} onClick={() => setActiveTab('map')}>Memory Map</button>
        <button className={`tab-btn pill ${activeTab === 'audit' ? 'active' : ''}`} onClick={() => setActiveTab('audit')}>Audit Ledger</button>
      </div>

      {activeTab === 'evidence' && (
        <section className="evidence-section animate-fade">
          <h2 className="section-title">Case Evidence Ledger</h2>
          <div className="evidence-list">
            {evidenceItems.map(item => (
              <div key={item.id} className="evidence-row glass-panel">
                 <div className="evidence-info">
                   <FolderOpen size={20} className="text-tertiary" />
                   <span className="file-name">{item.name}</span>
                 </div>
                 
                 <div className="evidence-hash text-tertiary" style={{fontFamily: 'monospace', fontSize: '0.9rem'}}>
                   hash: {Math.random().toString(36).substring(2, 10)}...
                 </div>

                 <div className="evidence-status">
                   {getStatusBadge(item.status)}
                 </div>

                 {/* Role-specific row actions */}
                 {role === 'agency' && item.status === 'unverified' && (
                   <button className="btn-secondary pill icon-btn-small" style={{marginLeft: '1rem'}}>
                     Verify
                   </button>
                 )}
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'summary' && <DossierReport />}
      {activeTab === 'map' && <MemoryMap inCaseView={true} />}
      {activeTab === 'audit' && <AuditLedger />}

    </div>
  );
}
