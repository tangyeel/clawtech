import React, { useState } from 'react';
import { User, Bell, Lock, Shield, EyeOff, Moon, Monitor, HardDrive, Download, Trash2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import './Settings.css';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('account');

  // Staggered animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="settings-container animate-fade">
      
      <header className="settings-header glass-panel">
        <div>
          <h2 className="section-title" style={{marginBottom: 0}}>Platform Preferences</h2>
          <p className="text-tertiary">Manage your account, privacy, and system configuration.</p>
        </div>
      </header>

      <div className="settings-layout">
        
        {/* Sidebar Nav */}
        <div className="settings-nav glass-panel">
          <button className={`settings-tab pill ${activeTab === 'account' ? 'active' : ''}`} onClick={() => setActiveTab('account')}>
            <User size={18}/> Account & Profile
          </button>
          <button className={`settings-tab pill ${activeTab === 'privacy' ? 'active' : ''}`} onClick={() => setActiveTab('privacy')}>
            <Shield size={18}/> Privacy & Security
          </button>
          <button className={`settings-tab pill ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
            <Bell size={18}/> Notifications
          </button>
          <button className={`settings-tab pill ${activeTab === 'appearance' ? 'active' : ''}`} onClick={() => setActiveTab('appearance')}>
            <Monitor size={18}/> Appearance
          </button>
          <button className={`settings-tab pill ${activeTab === 'data' ? 'active' : ''}`} onClick={() => setActiveTab('data')}>
            <HardDrive size={18}/> Data Vault Storage
          </button>
        </div>

        {/* Content Pane */}
        <div className="settings-content glass-panel" style={{overflowY: 'auto', maxHeight: 'calc(100vh - 250px)'}}>
          
          <motion.div variants={containerVars} initial="hidden" animate="show">
            
            {activeTab === 'account' && (
              <div className="settings-section">
                <motion.h3 variants={itemVars} style={{marginBottom: '1.5rem', fontSize: '1.25rem'}}>Profile Details</motion.h3>
                
                <motion.div variants={itemVars} className="settings-form-grid">
                  <div className="input-group">
                    <label>Display Name</label>
                    <input type="text" defaultValue="Elena Vance" className="glass-input pill" />
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <input type="email" defaultValue="elena.v@example.com" className="glass-input pill" />
                  </div>
                </motion.div>

                <motion.div variants={itemVars} style={{marginTop: '2rem'}}>
                  <h4 style={{marginBottom: '0.5rem'}}>Role Designation</h4>
                  <div className="role-badge pill green-glow" style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(106, 253, 178, 0.1)', color: 'var(--accent-green)', fontWeight: 600}}>
                    <Shield size={16}/> Sanctuary Survivor Account
                  </div>
                </motion.div>

                <motion.div variants={itemVars} style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)'}}>
                  <div style={{display: 'flex', justifyContent: 'flex-end', gap: '1rem'}}>
                    <button className="btn-secondary pill">Cancel Changes</button>
                    <button className="btn-primary gradient-green pill flex-center"><CheckCircle size={16}/> Save Profile</button>
                  </div>
                </motion.div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="settings-section">
                 <motion.h3 variants={itemVars} style={{marginBottom: '1.5rem', fontSize: '1.25rem'}}>Privacy Configuration</motion.h3>
                 
                 <motion.div variants={itemVars} className="setting-row">
                   <div className="setting-info">
                     <h4>Incognito Vault Mode</h4>
                     <p className="text-tertiary">Masks all recognizable locations and identities until explicit authorization is granted.</p>
                   </div>
                   <div className="toggle-switch active"></div>
                 </motion.div>

                 <motion.div variants={itemVars} className="setting-row">
                   <div className="setting-info">
                     <h4>Auto-Lock Timer</h4>
                     <p className="text-tertiary">Automatically scramble session and require passphrase if idle.</p>
                   </div>
                   <select className="glass-input pill" style={{width: '200px'}}>
                     <option>After 5 minutes</option>
                     <option>After 15 minutes</option>
                     <option>After 30 minutes</option>
                   </select>
                 </motion.div>

                 <motion.div variants={itemVars} className="setting-row">
                   <div className="setting-info">
                     <h4>Advanced Encryption Ledger</h4>
                     <p className="text-tertiary">Enable zero-knowledge proof logging. (Requires platform restart).</p>
                   </div>
                   <div className="toggle-switch"></div>
                 </motion.div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="settings-section">
                <motion.h3 variants={itemVars} style={{marginBottom: '1.5rem', fontSize: '1.25rem'}}>Aesthetic Preferences</motion.h3>
                
                <motion.div variants={itemVars} style={{display: 'flex', gap: '1.5rem'}}>
                  <div className="theme-card active pill">
                     <Moon size={24} style={{marginBottom: '0.5rem', color: 'var(--accent-lavender)'}}/>
                     <h4>Midnight Glass</h4>
                     <p className="text-tertiary text-sm">Deep obsidian with neon glassmorphism.</p>
                  </div>
                  <div className="theme-card pill" style={{opacity: 0.5, cursor: 'not-allowed'}}>
                     <Monitor size={24} style={{marginBottom: '0.5rem'}}/>
                     <h4>System Match</h4>
                     <p className="text-tertiary text-sm">Syncs with OS preferences.</p>
                  </div>
                </motion.div>

                <motion.div variants={itemVars} className="setting-row" style={{marginTop: '3rem'}}>
                   <div className="setting-info">
                     <h4>Reduce Motion</h4>
                     <p className="text-tertiary">Disables page transitions, glowing pulses, and UI stagger effects.</p>
                   </div>
                   <div className="toggle-switch"></div>
                 </motion.div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="settings-section">
                <motion.h3 variants={itemVars} style={{marginBottom: '1.5rem', fontSize: '1.25rem'}}>Vault Storage & Integrity</motion.h3>
                
                <motion.div variants={itemVars} className="storage-meter-container">
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                    <span style={{fontWeight: 600}}>Encrypted Storage Used</span>
                    <span className="text-tertiary">1.2 GB / 5.0 GB</span>
                  </div>
                  <div className="storage-track pill">
                    <div className="storage-fill gradient-green pill" style={{width: '24%'}}></div>
                  </div>
                </motion.div>

                <motion.div variants={itemVars} className="setting-row" style={{marginTop: '3rem'}}>
                   <div className="setting-info">
                     <h4>Export Local Dossier Archive</h4>
                     <p className="text-tertiary">Download a completely offline, cryptographically signed `.zip` of all fragments, ledgers, and evidence.</p>
                   </div>
                   <button className="btn-secondary pill flex-center"><Download size={16}/> Export ZIP</button>
                </motion.div>

                <motion.div variants={itemVars} className="setting-row" style={{marginTop: '1.5rem', padding: '1.5rem', background: 'rgba(255, 113, 108, 0.05)', border: '1px solid rgba(255, 113, 108, 0.2)', borderRadius: 'var(--radius-lg)'}}>
                   <div className="setting-info">
                     <h4 style={{color: '#ff716c'}}>Danger Zone: Erase Vault</h4>
                     <p className="text-tertiary">Permanently wipe all evidence, ledgers, and narrative map entries. Cannot be undone.</p>
                   </div>
                   <button className="btn-primary pill flex-center" style={{background: 'rgba(255, 113, 108, 0.1)', color: '#ff716c', border: '1px solid #ff716c'}}><Trash2 size={16}/> Wipe Account</button>
                </motion.div>

              </div>
            )}

          </motion.div>
        </div>
      </div>
    </div>
  );
}
