import React, { useState } from 'react';
import Shell from './components/layout/Shell';
import Overview from './components/dashboard/Overview';
import CaseManager from './components/cases/CaseManager';
import AttendanceRegister from './components/attendance/AttendanceRegister';
import PropertyRegister from './components/registration/PropertyRegister';
import GeneralRegister from './components/registration/GeneralRegister';
import { Toaster } from './components/ui/sonner';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Overview onNavigate={setActiveTab} />;
      case 'cases':
        return <CaseManager />;
      case 'attendance':
        return <AttendanceRegister />;
      case 'property':
        return <PropertyRegister />;
      case 'census':
        return <GeneralRegister />;
      default:
        return <Overview onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Shell activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </Shell>
      <Toaster position="top-center" />
    </div>
  );
};

export default App;