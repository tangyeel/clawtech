import React from 'react';
import { UploadCloud, Hash, ShieldCheck, Clock, File, MoreVertical } from 'lucide-react';
import './EvidenceVault.css';

export default function EvidenceVault() {
  return (
    <div className="vault-container animate-fade">
      
      {/* Upload Zone */}
      <section className="upload-section glass-panel">
        <div className="upload-dashed-area">
          <div className="upload-icon-wrapper pill pulse-glow-green">
            <UploadCloud size={32} />
          </div>
          <h2>Drop your files here securely</h2>
          <p className="text-tertiary">Files are cryptographically hashed locally before upload to ensure chain of custody.</p>
          <button className="btn-primary gradient-green pill" style={{marginTop: '1.5rem'}}>
            Select Files to Hash & Upload
          </button>
        </div>
      </section>

      {/* Vault Grid */}
      <section className="vault-grid-section">
        <h2 className="section-title">Encrypted Storage</h2>
        
        <div className="vault-grid">
          
          {/* Card 1 - Verified */}
          <div className="vault-card glass-panel">
            <div className="vault-card-header">
              <div className="file-icon-wrapper green-glow pill"><File size={20} /></div>
              <button className="icon-btn-small pill"><MoreVertical size={16}/></button>
            </div>
            
            <h3 className="file-name">Hospital_Records_Dec14.pdf</h3>
            <span className="file-meta text-tertiary">4.2 MB • Uploaded 2 days ago</span>
            
            <div className="hash-block">
              <Hash size={14} className="hash-icon" />
              <span className="hash-string">e3b0c44298fc1c14...</span>
            </div>

            <div className="vault-card-footer">
              <span className="status-badge verified pill">
                <ShieldCheck size={14}/> Verified by M. Thorne
              </span>
            </div>
          </div>

          {/* Card 2 - Pending */}
          <div className="vault-card glass-panel">
            <div className="vault-card-header">
              <div className="file-icon-wrapper yellow-glow pill"><File size={20} /></div>
              <button className="icon-btn-small pill"><MoreVertical size={16}/></button>
            </div>
            
            <h3 className="file-name">Text_Screenshots_Nov.png</h3>
            <span className="file-meta text-tertiary">1.1 MB • Uploaded 5 hours ago</span>
            
            <div className="hash-block">
              <Hash size={14} className="hash-icon" />
              <span className="hash-string">a591a6d40bf42040...</span>
            </div>

            <div className="vault-card-footer">
              <span className="status-badge pending pill">
                <Clock size={14}/> Pending Verification
              </span>
            </div>
          </div>

          {/* Card 3 - Verified */}
          <div className="vault-card glass-panel">
            <div className="vault-card-header">
              <div className="file-icon-wrapper green-glow pill"><File size={20} /></div>
              <button className="icon-btn-small pill"><MoreVertical size={16}/></button>
            </div>
            
            <h3 className="file-name">Audio_Recording_001.mp3</h3>
            <span className="file-meta text-tertiary">12.5 MB • Uploaded 1 week ago</span>
            
            <div className="hash-block">
              <Hash size={14} className="hash-icon" />
              <span className="hash-string">8a2c1f930bc41...</span>
            </div>

            <div className="vault-card-footer">
              <span className="status-badge verified pill">
                <ShieldCheck size={14}/> Verified by E. Vance
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
