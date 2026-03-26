import React, { useState } from 'react';
import { Home, FileText, FolderOpen, Settings, Share2, Plus, LogOut, ChevronDown, Network } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout({ children, currentPath, role, onNavigate }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon pill gradient-green"></div>
          <span className="logo-text">Sanctuary</span>
        </div>
        
        <nav className="nav-menu">
           <button onClick={() => onNavigate('dashboard')} className={`nav-item pill ${currentPath === 'dashboard' ? 'active' : ''}`}><Home size={20} /><span>Home</span></button>
           
           {role === 'survivor' && (
             <>
               <button onClick={() => onNavigate('map')} className={`nav-item pill ${currentPath === 'map' ? 'active' : ''}`}><Network size={20} /><span>Memory Map</span></button>
               <button onClick={() => onNavigate('capture')} className={`nav-item pill ${currentPath === 'capture' ? 'active' : ''}`}><FileText size={20} /><span>New Fragment</span></button>
             </>
           )}
           
           <button onClick={() => onNavigate('vault')} className={`nav-item pill ${currentPath === 'vault' ? 'active' : ''}`}><FolderOpen size={20} /><span>Evidence Vault</span></button>
           
           {role === 'survivor' && (
             <button onClick={() => onNavigate('share')} className={`nav-item pill ${currentPath === 'share' ? 'active' : ''}`}><Share2 size={20} /><span>Secure Share</span></button>
           )}
        </nav>
        
        <div className="sidebar-bottom">
          <button onClick={() => onNavigate('settings')} className={`nav-item pill ${currentPath === 'settings' ? 'active' : ''}`}><Settings size={20} /><span>Settings</span></button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-stage">
        {/* Top Header */}
        <header className="header">
          <div className="breadcrumbs text-tertiary">
            <span>Vault</span> <span className="separator">/</span> <span className="current" style={{textTransform: 'capitalize'}}>{currentPath}</span>
          </div>
          <div className="header-actions">
            <button className="btn-secondary pill" onClick={() => onNavigate('share')}>Export Dossier</button>
            <button className="btn-primary gradient-green pill flex-center" onClick={() => onNavigate('capture')}><Plus size={18} /> New Case</button>
            
            <div className="profile-dropdown-wrapper" style={{position: 'relative'}}>
              <button 
                className="user-profile-btn pill flex-center" 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                style={{
                  background: 'var(--surface-highest)', 
                  border: '2px solid var(--surface-low)', 
                  padding: '0.4rem 0.5rem 0.4rem 1rem',
                  gap: '0.75rem',
                  cursor: 'pointer',
                  color: '#fff',
                  fontFamily: 'inherit',
                  fontWeight: 600
                }}
              >
                <span>E. Vance</span>
                <div className="user-avatar pill" style={{width: 32, height: 32, border: 'none'}}></div>
                <ChevronDown size={14} style={{marginRight: '0.2rem'}}/>
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="profile-dropdown glass-panel"
                    style={{
                      position: 'absolute',
                      top: '110%',
                      right: 0,
                      width: '240px',
                      padding: '0.5rem',
                      zIndex: 100,
                      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                  >
                     <div style={{padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                        <div style={{fontWeight: 700}}>Elena Vance</div>
                        <div style={{fontSize: '0.85rem', color: 'var(--text-tertiary)'}}>elena.v@example.com</div>
                     </div>
                     <button 
                       className="nav-item pill" 
                       onClick={() => { setShowProfileMenu(false); onNavigate('auth'); }}
                       style={{width: '100%', marginTop: '0.5rem', color: '#ff716c'}}
                     >
                       <LogOut size={16}/> <span>Secure Log Out</span>
                     </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Animated Page Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{ width: '100%', height: '100%' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>

      </main>
    </div>
  );
}
