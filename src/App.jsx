import React, { useState } from 'react';
import Layout from './components/Layout';
import SurvivorDashboard from './pages/SurvivorDashboard';
import NarrativeCapture from './pages/NarrativeCapture';
import EvidenceVault from './pages/EvidenceVault';
import ShareAccess from './pages/ShareAccess';
import AuthLanding from './pages/AuthLanding';
import ProfessionalPortal from './pages/ProfessionalPortal';
import CaseDetail from './pages/CaseDetail';
import MemoryMap from './pages/MemoryMap';

function App() {
  const [currentPath, setCurrentPath] = useState('auth');
  const [role, setRole] = useState(null); // 'survivor', 'counsel', 'agency'
  const [activeCaseId, setActiveCaseId] = useState(null);

  if (currentPath === 'auth') {
    return (
      <AuthLanding onLogin={(selectedRole) => {
        setRole(selectedRole);
        setCurrentPath('dashboard');
      }} />
    );
  }

  // If we have an active case, we still want to use the main layout handler
  // so that clicking sidebar links properly clears the active case.

  const renderContent = () => {
    // Professional override for dashboard
    if (activeCaseId) {
      return <CaseDetail role={role} caseId={activeCaseId} onBack={() => setActiveCaseId(null)} />;
    }

    if (currentPath === 'dashboard' && (role === 'counsel' || role === 'agency')) {
      return <ProfessionalPortal role={role} onNavigateToCase={setActiveCaseId} />;
    }

    switch (currentPath) {
      case 'dashboard':
        return <SurvivorDashboard />;
      case 'capture':
        return <NarrativeCapture />;
      case 'map':
        return <MemoryMap />;
      case 'vault':
        return <EvidenceVault role={role} />;
      case 'share':
        return <ShareAccess />;
      default:
        // Fallback to role-appropriate layout
        return role === 'survivor' ? <SurvivorDashboard /> : <ProfessionalPortal role={role} onNavigateToCase={setActiveCaseId} />;
    }
  };

  return (
    <Layout 
      currentPath={activeCaseId ? 'dashboard' : currentPath} 
      role={role}
      onNavigate={(path) => {
        // Clear active case if navigating via sidebar
        setActiveCaseId(null);
        setCurrentPath(path);
      }}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;
