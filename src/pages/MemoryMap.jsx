import React, { useState } from 'react';
import { Network, ZoomIn, ZoomOut, Maximize, Filter, Clock, FileText, Upload, GripHorizontal, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './MemoryMap.css';

export default function MemoryMap({ inCaseView }) {
  const [viewMode, setViewMode] = useState('freeform'); // 'freeform' | 'chronological'
  const [activeUploadNode, setActiveUploadNode] = useState(null); // ID of node with open modal

  const initialNodes = [
    { id: 1, type: 'person', label: 'Marcus was pacing outside the window looking agitated.', date: 'Dec 10', freePos: { top: '30%', left: '25%' }, chronPos: { top: '50%', left: '15%' }, evidence: null },
    { id: 2, type: 'person', label: 'Elena called and asked if I was safe.', date: 'Dec 11', freePos: { top: '45%', left: '35%' }, chronPos: { top: '50%', left: '30%' }, evidence: null },
    { id: 3, type: 'event', label: 'He left six voicemails threatening to come inside.', date: 'Dec 12', freePos: { top: '75%', left: '30%' }, chronPos: { top: '50%', left: '50%' }, evidence: { label: 'Text_Screenshots', type: 'image' } },
    { id: 4, type: 'place', label: 'I drove to the apartment to pack my things quickly.', date: 'Dec 14', freePos: { top: '65%', left: '70%' }, chronPos: { top: '50%', left: '70%' }, evidence: null },
    { id: 5, type: 'event', label: 'The primary physical confrontation happened near the doorway.', date: 'Dec 14', freePos: { top: '55%', left: '50%' }, chronPos: { top: '50%', left: '90%' }, evidence: { label: 'Audio_Recording', type: 'audio' } },
  ];

  const [nodes, setNodes] = useState(initialNodes);

  // Drag & Drop Swapping Logic
  const handleDragStart = (e, index) => {
    e.dataTransfer.setData('dragIndex', index);
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Allows dropping
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const dragIndex = parseInt(e.dataTransfer.getData('dragIndex'));
    if (dragIndex === dropIndex) return;

    const newNodes = [...nodes];
    
    // Swap their visual map coordinates so they physically switch places on screen (Freeform only)
    const tempFreePos = newNodes[dragIndex].freePos;
    newNodes[dragIndex].freePos = newNodes[dropIndex].freePos;
    newNodes[dropIndex].freePos = tempFreePos;

    // Finally swap them in the array to update the connection order
    const tempNode = newNodes[dragIndex];
    newNodes[dragIndex] = newNodes[dropIndex];
    newNodes[dropIndex] = tempNode;

    setNodes(newNodes);
  };

  // Helper to dynamically calculate linear position based on array index
  const getChronPos = (index) => {
    return { top: '50%', left: `${10 + (index * 20)}%` };
  };

  return (
    <div className="map-container animate-fade">
      
      <header className="map-header glass-panel">
        <div>
          <h2 className="section-title" style={{marginBottom: 0}}>Interactive Memory Map</h2>
          <p className="text-tertiary">Drag fragments to reorder. Connect nodes to Vault evidence.</p>
        </div>
        
        <div className="map-toolbar">
          
          <div className="view-toggle pill">
             <button 
               className={`toggle-btn ${viewMode === 'freeform' ? 'active' : ''}`}
               onClick={() => setViewMode('freeform')}
             >
               <Network size={16}/> Freeform
             </button>
             <button 
               className={`toggle-btn ${viewMode === 'chronological' ? 'active' : ''}`}
               onClick={() => setViewMode('chronological')}
             >
               <Clock size={16}/> Chronological
             </button>
          </div>

          <div className="toolbar-group pill">
             <button className="icon-btn-small pill"><ZoomIn size={18}/></button>
             <button className="icon-btn-small pill"><ZoomOut size={18}/></button>
             <button className="icon-btn-small pill"><Maximize size={18}/></button>
          </div>
          <button className="btn-secondary pill flex-center"><Filter size={16}/> Filter</button>
        </div>
      </header>

      <div className={`full-map-canvas glass-panel mode-${viewMode}`}>
        
        <div className="legend glass-panel">
          <div className="legend-item"><span className="dot" style={{background: 'var(--accent-green)'}}></span> People</div>
          <div className="legend-item"><span className="dot" style={{background: 'var(--accent-pink)'}}></span> Events</div>
          <div className="legend-item"><span className="dot" style={{background: 'var(--accent-lavender)'}}></span> Locations</div>
        </div>

        {/* Nodes */}
        {nodes.map((node, index) => (
          <div 
            key={node.id} 
            className={`map-node node-${node.type} ${viewMode === 'chronological' ? 'linear-node' : ''}`} 
            style={viewMode === 'freeform' ? node.freePos : getChronPos(index)}
            draggable={true}
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
          >
            <div className="node-drag-handle"><GripHorizontal size={14}/></div>
            <div className="node-text-content">{node.label}</div>
            {viewMode === 'chronological' && <div className="node-date">{node.date}</div>}
            
            {/* Attached Evidence Badge */}
            {node.evidence ? (
              <div className="attached-evidence-bubble green-glow pill">
                 <FileText size={12}/> {node.evidence.label}
              </div>
            ) : (
              <div className="attach-evidence-prompt pill" onClick={() => setActiveUploadNode(node.id)}>
                 <Upload size={12}/> Attach
              </div>
            )}

            {/* Evidence Selection Modal */}
            <AnimatePresence>
              {activeUploadNode === node.id && !node.evidence && (
                <motion.div 
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="evidence-modal glass-panel"
                >
                   <div style={{fontWeight: 600, fontSize: '0.8rem', padding: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-tertiary)'}}>Link Evidence</div>
                   <button className="evidence-option"><FileText size={14}/> Hospital_Records_Dec14.pdf</button>
                   <button className="evidence-option"><FileText size={14}/> Witness_Statement_01.docx</button>
                   <button className="evidence-option upload-new"><Plus size={14}/> Upload New to Vault</button>
                   <div style={{textAlign: 'right', marginTop: '0.5rem'}}>
                      <button className="btn-secondary pill" style={{padding: '0.2rem 0.6rem', fontSize: '0.75rem'}} onClick={(e) => {e.stopPropagation(); setActiveUploadNode(null);}}>Cancel</button>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Dynamic Magnetic Edges */}
        <svg className="map-edges" preserveAspectRatio="none">
           {nodes.map((node, i) => {
             if (i === nodes.length - 1) return null; // no edge after last node
             const p1 = viewMode === 'freeform' ? node.freePos : getChronPos(i);
             const p2 = viewMode === 'freeform' ? nodes[i+1].freePos : getChronPos(i+1);
             
             // Alternate glow colors based on index for aesthetic
             const glows = ['pink-glow', 'green-glow', 'lavender-glow'];
             const glow = glows[i % glows.length];

             return (
               <path 
                 key={`edge-${node.id}`}
                 d={`M ${p1.left} ${p1.top} L ${p2.left} ${p2.top}`} 
                 className={`edge-line ${glow}`} 
                 style={{strokeDasharray: viewMode === 'freeform' ? 'none' : '4, 4'}}
               />
             );
           })}
        </svg>

      </div>
    </div>
  );
}
