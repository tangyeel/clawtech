import React, { useState } from 'react';
import { Shield, Scale, HeartHandshake, ArrowRight, UserCircle, Briefcase, Mail, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './AuthLanding.css';

export default function AuthLanding({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null); // 'survivor' | 'counsel' | 'agency'
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot'

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <div className="auth-layout" style={{
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'var(--background)',
      padding: '2rem'
    }}>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{textAlign: 'center', marginBottom: '4rem'}}
      >
        <div className="logo-icon pill gradient-green" style={{width: 56, height: 56, margin: '0 auto 1.5rem auto'}}></div>
        <h1 style={{fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '1rem'}}>Luminous Sanctuary</h1>
        <p className="text-tertiary" style={{fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto'}}>
          Secure, trauma-informed evidence capture and cryptographic chain-of-custody platform.
        </p>
      </motion.div>

      <div style={{display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '1200px'}}>
        <AnimatePresence mode="wait">
          {!selectedRole ? (
            <motion.div 
              className="role-cards-container"
              key="role-selector"
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, x: -50}}
              transition={{duration: 0.3}}
              style={{display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center'}}
            >
              {/* Survivor Persona */}
              <motion.div 
                whileHover={{ y: -8 }}
                className="role-card glass-panel"
                onClick={() => setSelectedRole('survivor')}
              >
                <div className="role-icon-header green-glow pill"><HeartHandshake size={32}/></div>
                <div className="role-content">
                  <h2>Survivor Portal</h2>
                  <p className="text-tertiary">Document narratives non-linearly, organize memory maps, and securely hash evidence into the Vault.</p>
                </div>
                <button className="auth-action-btn survivor-btn pill mt-auto">Enter Sanctuary <ArrowRight size={18}/></button>
              </motion.div>

              {/* Legal Counsel Persona */}
              <motion.div 
                whileHover={{ y: -8 }}
                className="role-card glass-panel"
                onClick={() => setSelectedRole('counsel')}
              >
                <div className="role-icon-header lavender-glow pill"><Scale size={32}/></div>
                <div className="role-content">
                  <h2>Legal Counsel</h2>
                  <p className="text-tertiary">Review structured dossiers, verify cryptographically hashed evidence, and manage case files securely.</p>
                </div>
                <button className="auth-action-btn counsel-btn pill mt-auto">Counsel Login <ArrowRight size={18}/></button>
              </motion.div>

              {/* Law Enforcement Persona */}
              <motion.div 
                whileHover={{ y: -8 }}
                className="role-card glass-panel"
                onClick={() => setSelectedRole('agency')}
              >
                <div className="role-icon-header yellow-glow pill"><Shield size={32}/></div>
                <div className="role-content">
                  <h2>Law Enforcement</h2>
                  <p className="text-tertiary">Access shared, time-limited dossiers and verify chain of custody without compromising survivor raw data.</p>
                </div>
                <button className="auth-action-btn agency-btn pill mt-auto">Agency Login <ArrowRight size={18}/></button>
              </motion.div>
            </motion.div>
          ) : (
            /* Auth Form Display */
            <motion.div 
              className="auth-form-container glass-panel"
              key="auth-form"
              initial={{opacity: 0, x: 50}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, y: -20}}
              transition={{duration: 0.3}}
            >
              <button 
                className="btn-text-only" 
                onClick={() => { setSelectedRole(null); setAuthMode('login'); }}
                style={{marginBottom: '1rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '0.25rem', padding: 0}}
              >
                <ArrowRight size={14} style={{transform: 'rotate(180deg)'}}/> Back to roles
              </button>

              <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem'}}>
                <div className={`role-icon-header ${selectedRole === 'survivor' ? 'green-glow' : selectedRole === 'counsel' ? 'lavender-glow' : 'yellow-glow'} pill`} style={{width: 48, height: 48, marginBottom: 0}}>
                   {selectedRole === 'survivor' ? <HeartHandshake size={20}/> : selectedRole === 'counsel' ? <Scale size={20}/> : <Shield size={20}/>}
                </div>
                <h2 className="section-title" style={{margin: 0}}>
                  {selectedRole === 'survivor' ? 'The Sanctuary' : selectedRole === 'counsel' ? 'Counsel Portal' : 'Investigative Portal'}
                </h2>
              </div>
              
              <p className="text-tertiary" style={{marginBottom: '2rem'}}>
                {authMode === 'login' ? 'Enter your credentials to continue.' : authMode === 'signup' ? 'Create your secure account.' : 'Reset your passphrase.'}
              </p>

              {authMode !== 'forgot' && (
                <div className="auth-tabs pill" style={{background: 'rgba(0,0,0,0.3)', padding: '0.25rem', display: 'flex', marginBottom: '1.5rem'}}>
                  <button className={`toggle-btn ${authMode === 'login' ? 'active' : ''}`} style={{flex: 1}} onClick={() => setAuthMode('login')}>Log In</button>
                  <button className={`toggle-btn ${authMode === 'signup' ? 'active' : ''}`} style={{flex: 1}} onClick={() => setAuthMode('signup')}>Sign Up</button>
                </div>
              )}

              <motion.form 
                variants={containerVars} 
                initial="hidden" 
                animate="show" 
                onSubmit={handleAuthSubmit} 
                className="auth-form"
              >
                
                {authMode === 'signup' && (
                  <motion.div variants={itemVars} className="input-group">
                    <label>Full Name</label>
                    <div className="input-with-icon">
                      <UserCircle size={18} className="input-icon"/>
                      <input type="text" placeholder="Your name" required className="pill glass-input" />
                    </div>
                  </motion.div>
                )}

                {authMode === 'signup' && selectedRole === 'counsel' && (
                  <motion.div variants={itemVars} className="input-group">
                    <label>Bar Association Number</label>
                    <div className="input-with-icon">
                      <Briefcase size={18} className="input-icon"/>
                      <input type="text" placeholder="e.g. BAR-12345" required className="pill glass-input" />
                    </div>
                  </motion.div>
                )}

                {authMode === 'signup' && selectedRole === 'agency' && (
                  <motion.div variants={itemVars} className="input-group">
                    <label>Badge / Agency ID</label>
                    <div className="input-with-icon">
                      <Shield size={18} className="input-icon"/>
                      <input type="text" placeholder="e.g. precinct or badge id" required className="pill glass-input" />
                    </div>
                  </motion.div>
                )}

                <motion.div variants={itemVars} className="input-group">
                  <label>Email Address</label>
                  <div className="input-with-icon">
                    <Mail size={18} className="input-icon"/>
                    <input type="email" placeholder="email@example.com" required className="pill glass-input" />
                  </div>
                </motion.div>

                {authMode !== 'forgot' && (
                  <motion.div variants={itemVars} className="input-group">
                    <label>Passphrase</label>
                    <div className="input-with-icon">
                      <Key size={18} className="input-icon"/>
                      <input type="password" placeholder="••••••••" required className="pill glass-input" />
                    </div>
                  </motion.div>
                )}

                {authMode === 'login' && (
                  <motion.div variants={itemVars} style={{textAlign: 'right', marginTop: '-0.5rem', marginBottom: '1rem'}}>
                    <button type="button" className="btn-text-only" onClick={() => setAuthMode('forgot')} style={{fontSize: '0.8rem', color: 'var(--accent-lavender)', padding: 0}}>Forgot Passphrase?</button>
                  </motion.div>
                )}

                <motion.div variants={itemVars}>
                  <button type="submit" className={`btn-primary pill auth-submit-btn ${selectedRole}-gradient`}>
                     {authMode === 'login' ? 'Authenticate' : authMode === 'signup' ? 'Create Account' : 'Send Reset Link'} <ArrowRight size={16}/>
                  </button>
                </motion.div>

                {authMode === 'forgot' && (
                  <motion.div variants={itemVars}>
                    <button type="button" className="btn-secondary pill mt-3" style={{width: '100%', marginTop: '1rem'}} onClick={() => setAuthMode('login')}>Return to Login</button>
                  </motion.div>
                )}
              </motion.form>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
