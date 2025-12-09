import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import PatientList from './components/PatientList';
import DoctorList from './components/DoctorList';
import AiAssistant from './components/AiAssistant';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <DashboardView />;
      case AppView.PATIENTS:
        return <PatientList />;
      case AppView.DOCTORS:
        return <DoctorList />;
      case AppView.AI_ASSISTANT:
        return <AiAssistant />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Mobile Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center px-4 md:hidden flex-shrink-0">
          <button 
            onClick={() => setIsMobileSidebarOpen(true)}
            className="text-slate-500 hover:text-slate-700 p-2"
          >
            <Menu size={24} />
          </button>
          <span className="ml-3 font-bold text-slate-800">Soleh RSU</span>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto h-full">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;