import React from 'react';
import { Mic, Upload, Plus } from 'lucide-react';
import './NarrativeCapture.css';

export default function NarrativeCapture() {
  return (
    <div className="animate-fade">
      {/* 
        This page acts as a free-form trauma capture tool where the user writes, 
        talks, or drops evidence without chronological pressure.
      */}

      <div className="capture-stage">
        
        <div className="input-zone">
          <h2 className="capture-prompt">What do you remember today, Elena?</h2>
          
          <div className="editor-glass glass-panel">
            <textarea 
              className="memory-textarea" 
              placeholder="Type your fragment here, or press the mic..."
            ></textarea>
            
            <div className="editor-toolbar">
              <button className="icon-btn pulse-glow-pink pill"><Mic size={20}/></button>
              <div className="spacer"></div>
              <button className="btn-primary gradient-green pill flex-center"><Plus size={16}/> Save Fragment</button>
            </div>
          </div>

          {/* Smart Nudge System */}
          <div className="evidence-nudge glass-panel">
            <div className="nudge-text">
              <span className="nudge-label highlight-pink">AI Detected</span>
              <p>You mentioned <strong>"text messages from yesterday"</strong>. Do you want to securely hash and upload those screenshots now?</p>
            </div>
            <button className="btn-secondary pill flex-center"><Upload size={16}/></button>
          </div>
        </div>

        <div className="mindmap-preview glass-panel">
          <h3 className="section-title">Live Memory Map</h3>
          <div className="map-canvas">
            {/* Fake nodes for visual representation of the map */}
            <div className="map-node node-person" style={{ top: '40%', left: '20%' }}>Marcus</div>
            <div className="map-node node-place" style={{ top: '20%', left: '60%' }}>Hospital</div>
            <div className="map-node node-event" style={{ top: '60%', left: '50%' }}>Dec 14th</div>
            
            {/* SVG lines */}
            <svg className="map-edges">
              <path d="M 80 120 Q 150 150 180 80" className="edge-line pink-glow" />
              <path d="M 180 80 Q 200 160 160 200" className="edge-line green-glow" />
              <path d="M 80 120 Q 120 200 160 200" className="edge-line lavender-glow" />
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
}
