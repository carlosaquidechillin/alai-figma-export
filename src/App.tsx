import { AppProvider } from './contexts/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MainStage } from './components/MainStage';
import { DeveloperPanel } from './components/DeveloperPanel';
import { CopilotPanel } from './components/CopilotPanel';
import { HistorySidebar } from './components/HistorySidebar';
import { useApp } from './contexts/AppContext';
import { useState, useRef, useEffect } from 'react';

// Import Poppins font
if (typeof document !== 'undefined') {
  try {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&display=swap';
    link.rel = 'stylesheet';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  } catch (error) {
    // Silently fail if font loading has issues
    console.debug('Font loading handled by browser');
  }
}

function AppContent() {
  const { theme, copilotOpen, language } = useApp();
  const [developerPanelOpen, setDeveloperPanelOpen] = useState(false);
  const [componentContext, setComponentContext] = useState({
    type: 'Button',
    state: 'normal',
    validation: null as any,
    conformanceLevel: 'aa'
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = (message: string) => {
    // This will be passed to CopilotPanel to handle message
    console.log('Message from AllyInputBar:', message);
  };

  const handleAttachment = () => {
    // Trigger file input or Figma URL modal
    fileInputRef.current?.click();
  };
  
  return (
    <div className={`flex flex-col h-screen ${theme === 'dark' ? 'bg-[#0F1419]' : 'bg-[#F8F9FA]'}`}>
      <Header />
      
      <div className="flex flex-1 overflow-hidden relative gap-3 p-3">
        {/* Left Sidebar - Always show Component Library */}
        <Sidebar />
        
        {/* Main Stage (Center - Resizes dynamically) */}
        <div className={`
          flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-300
          ${copilotOpen ? 'mr-0' : 'mr-0'}
        `}>
          <MainStage 
            onContextChange={setComponentContext} 
            allyModeActive={copilotOpen}
          />
        </div>
        
        {/* Developer Panel (Hidden in Ally Mode) */}
        {!copilotOpen && (
          <DeveloperPanel 
            isOpen={developerPanelOpen}
            onToggle={() => setDeveloperPanelOpen(!developerPanelOpen)}
          />
        )}
        
        {/* Ally Chat Panel (Right - Fixed position, not overlay) */}
        {copilotOpen && (
          <CopilotPanel 
            isOpen={copilotOpen}
            onClose={() => {}}
            componentContext={componentContext}
            onSendMessage={handleSendMessage}
            onAttachment={handleAttachment}
          />
        )}
      </div>
      
      {/* Hidden file input for attachments */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}