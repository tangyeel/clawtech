import React from 'react';
import { Fingerprint, Lock, ShieldCheck, CheckCircle } from 'lucide-react';
import './AuditLedger.css';

export default function AuditLedger() {
  const auditLogs = [
    { id: 'AL-001', time: 'Dec 14, 2023 - 14:25:12 UTC', user: 'Elena Vance (Survivor)', event: 'Asset Upload & Hash Generated', artifact: 'Audio_Recording_001.mp3', hash: '8a2c...94f1' },
    { id: 'AL-002', time: 'Dec 14, 2023 - 18:30:05 UTC', user: 'J. Sullivan (Counsel)', event: 'Asset Upload & Hash Generated', artifact: 'Hospital_Records_Dec14.pdf', hash: 'e3b0...1c14' },
    { id: 'AL-003', time: 'Dec 15, 2023 - 09:12:44 UTC', user: 'D. Marcos (Agency)', event: 'Chain of Custody Verfication', artifact: 'Audio_Recording_001.mp3', hash: '8a2c...94f1' }
  ];

  return (
    <div className="audit-container animate-fade">
      
      <div className="audit-header">
        <h2 className="section-title">Cryptographic Audit Ledger</h2>
        <p className="text-tertiary">Immutable, append-only record of all case actions, data access, and chain-of-custody verifications.</p>
      </div>

      <div className="audit-table-container glass-panel">
        <table className="audit-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Actor</th>
              <th>System Event</th>
              <th>Artifact / SHA-256 Hash</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map(log => (
              <tr key={log.id}>
                <td className="text-tertiary" style={{fontSize: '0.9rem'}}>{log.time}</td>
                <td style={{fontWeight: 600}}>{log.user}</td>
                <td>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                     {log.event.includes('Verfication') ? <ShieldCheck size={14} className="text-accent-green"/> : <Lock size={14} className="text-tertiary"/> }
                     {log.event}
                  </div>
                </td>
                <td>
                  <div className="hash-block-small">
                     <span style={{color: '#fff'}}>{log.artifact}</span>
                     <span className="hash-text text-tertiary"><Fingerprint size={12}/> {log.hash}</span>
                  </div>
                </td>
                <td>
                  <span className="status-badge live pill">
                     <CheckCircle size={14} /> Recorded
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
