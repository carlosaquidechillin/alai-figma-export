import { createContext, useContext, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Language = 'en' | 'es';
type ConformanceLevel = 'aa' | 'aaa';
type Device = 'web' | 'app' | 'tv' | 'iot';

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  conformanceLevel: ConformanceLevel;
  setConformanceLevel: (level: ConformanceLevel) => void;
  copilotOpen: boolean;
  setCopilotOpen: (open: boolean) => void;
  selectedComponent: string;
  setSelectedComponent: (component: string) => void;
  selectedDevice: Device;
  setSelectedDevice: (device: Device) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('en');
  const [conformanceLevel, setConformanceLevel] = useState<ConformanceLevel>('aa');
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState('Button');
  const [selectedDevice, setSelectedDevice] = useState<Device>('web');

  return (
    <AppContext.Provider value={{ 
      theme, 
      setTheme, 
      language, 
      setLanguage,
      conformanceLevel,
      setConformanceLevel,
      copilotOpen,
      setCopilotOpen,
      selectedComponent,
      setSelectedComponent,
      selectedDevice,
      setSelectedDevice
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}