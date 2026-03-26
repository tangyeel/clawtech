import React from 'react';
import { FileText, Calendar, Edit3 } from 'lucide-react';
import './DossierReport.css';

export default function DossierReport() {
  return (
    <div className="dossier-container animate-fade">
      
      <div className="dossier-header">
        <h2 className="section-title">Case Summary & Linear Narrative</h2>
        <div className="header-actions">
           <button className="btn-secondary pill flex-center"><Edit3 size={16}/> Annotate Report</button>
           <button className="btn-primary gradient-green pill">Export Subpoena PDF</button>
        </div>
      </div>

      <div className="dossier-paper glass-panel">
        
        <div className="dossier-title-block">
           <h1 className="hero-title" style={{fontSize: '2rem'}}>Incident Report: Dec 14th</h1>
           <span className="text-tertiary">Chronological compilation of fragmented narratives & verified evidence.</span>
        </div>

        <div className="timeline-block">
          
          <div className="timeline-row">
            <div className="timeline-date pill highlight-yellow" style={{color: '#6a5f00'}}>
              <Calendar size={14}/> Dec 12, 09:15 AM
            </div>
            <div className="timeline-content">
              <h3>Prior Escalation</h3>
              <p>Witness reported verbal threats. Text message screenshot uploaded and verified by Agency.</p>
              <div className="attached-evidence pill green-glow">
                <FileText size={14}/> Text_Screenshots_Nov.png (Verified)
              </div>
            </div>
          </div>

          <div className="timeline-row">
            <div className="timeline-date pill gradient-green">
              <Calendar size={14}/> Dec 14, 14:20 PM
            </div>
            <div className="timeline-content">
              <h3>Primary Incident</h3>
              <p>Physical altercation occurred at the apartment. Survivor documented memory fragmented over 3 days, consolidated here by Sanctuary narrative engine.</p>
              <div className="attached-evidence pill green-glow">
                <FileText size={14}/> Audio_Recording_001.mp3 (Verified)
              </div>
            </div>
          </div>

          <div className="timeline-row">
            <div className="timeline-date pill lavender-glow">
              <Calendar size={14}/> Dec 14, 18:00 PM
            </div>
            <div className="timeline-content">
              <h3>Post-Incident Hospital Visit</h3>
              <p>Medical evaluation completed. Records uploaded by Legal Counsel.</p>
              <div className="attached-evidence pill lavender-glow">
                <FileText size={14}/> Hospital_Records_Dec14.pdf (Submitted)
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
