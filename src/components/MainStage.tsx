import { useState, useRef, useEffect } from 'react';
import { Bell, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';
import { ElementsList } from './ElementsList';
import { TextFieldPreview } from './TextFieldPreview';
import { CheckboxPreview } from './CheckboxPreview';
import { RadioButtonPreview } from './RadioButtonPreview';
import { ToggleSwitchPreview } from './ToggleSwitchPreview';
import { DropdownPreview } from './DropdownPreview';
import { LinkPreview } from './LinkPreview';
import { AlertPreview } from './AlertPreview';
import { BadgePreview } from './BadgePreview';
import { CardPreview } from './CardPreview';
import { RealityCheckConsole } from './RealityCheckConsole';
import { SessionHistory } from './SessionHistory';
import { AIChatPanel } from './AIChatPanel';
import { AIAnnotationPins } from './AIAnnotationPins';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { useAccessibilityValidation } from '../hooks/useAccessibilityValidation';
import { getComponentConfig, ComponentType } from '../utils/componentConfig';

interface MainStageProps {
  onContextChange?: (context: any) => void;
  allyModeActive?: boolean;
}

export function MainStage({ onContextChange, allyModeActive = false }: MainStageProps) {
  const { theme, language, conformanceLevel, setConformanceLevel, selectedComponent } = useApp();
  const t = translations[language];
  
  // Get available states based on selected component using componentConfig
  const componentConfig = getComponentConfig(selectedComponent as ComponentType, language);
  const states = componentConfig.states;
  
  // Initialize with the first state from componentConfig
  const [selectedState, setSelectedState] = useState<string>(() => {
    return componentConfig.states[0]?.id || 'default';
  });
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);

  // Ally Mode state
  const [activeMode, setActiveMode] = useState<'inspector' | 'ally'>('inspector');
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
    actions?: Array<{ id: string; label: string; type: 'autofix' | 'suggest' | 'explain' }>;
  }>>([
    {
      id: '1',
      role: 'user',
      content: 'Why is this failing AA?',
      timestamp: 'Just now',
    },
    {
      id: '2',
      role: 'assistant',
      content: 'The grey text (#999) on white background has a contrast ratio of 2.8:1. The minimum required for AA compliance is 4.5:1 for normal text.',
      timestamp: 'Just now',
      actions: [
        { id: 'fix-1', label: '✨ Auto-fix Color', type: 'autofix' },
        { id: 'suggest-1', label: 'Show Color Suggestions', type: 'suggest' },
      ],
    },
  ]);

  // Reset state when component changes
  useEffect(() => {
    // Use the first available state from the component config
    const firstState = componentConfig.states[0]?.id || 'normal';
    setSelectedState(firstState);
    setHoveredArea(null);
  }, [selectedComponent]);

  // Refs for accessibility validation
  const buttonRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  // Real accessibility validation
  const validation = useAccessibilityValidation(
    buttonRef,
    textRef,
    iconRef,
    conformanceLevel,
    selectedState,
    theme
  );

  // Update context when validation or state changes
  useEffect(() => {
    if (onContextChange) {
      onContextChange({
        type: selectedComponent,
        state: selectedState,
        validation,
        conformanceLevel
      });
    }
  }, [selectedComponent, selectedState, validation, conformanceLevel, onContextChange]);

  // Handle mode changes
  const handleModeChange = (mode: 'inspector' | 'ally') => {
    setActiveMode(mode);
  };

  // Handle sending messages in Ally mode
  const handleSendMessage = (message: string) => {
    const newUserMessage = {
      id: `msg-${Date.now()}`,
      role: 'user' as const,
      content: message,
      timestamp: 'Just now',
    };
    
    setChatMessages(prev => [...prev, newUserMessage]);
    
    // Simulate AI response (in real app, this would call an API)
    setTimeout(() => {
      const aiResponse = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant' as const,
        content: 'I\'m analyzing your component based on WCAG 2.1 guidelines. Let me check the specific issue you mentioned.',
        timestamp: 'Just now',
        actions: [
          { id: `action-${Date.now()}`, label: '✨ Suggest Improvements', type: 'suggest' as const },
        ],
      };
      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  // Handle action clicks in chat
  const handleActionClick = (actionId: string, messageId: string) => {
    console.log('Action clicked:', actionId, messageId);
    // In real app, this would trigger specific actions
  };

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      {/* Canvas Area */}
      <div id="main-stage-canvas" className="flex-1 min-h-0 overflow-y-auto p-4 pb-[120px]">
        <div className="max-w-7xl mx-auto">

          {/* Main Preview Area with Elements List */}
          <div className={`flex gap-4 md:gap-6 ${
            allyModeActive ? 'flex-col xl:flex-row' : 'flex-col xl:flex-row'
          }`}>
            {/* Component Preview Container */}
            <div className="flex-1 xl:flex-[2]">
              <div className={`relative ${
                theme === 'dark' 
                  ? 'bg-[#1F2937] border-[#374151]' 
                  : 'bg-white border-[#E5E7EB]'
              } rounded-xl md:rounded-2xl shadow-sm border p-6 md:p-8 lg:p-12 transition-all duration-300 ${
                allyModeActive 
                  ? 'ring-4 ring-[#8B5CF6] ring-opacity-50 shadow-2xl shadow-[#8B5CF6]/20' 
                  : ''
              }`}>
                {/* Conformance Level - Top Left Floating Tile */}
                <div className="absolute top-4 left-4 z-20">
                  <div className={`flex items-center gap-2 p-1.5 rounded-lg border shadow-sm backdrop-blur-sm ${
                    theme === 'dark' ? 'bg-[#1F2937]/90 border-[#374151]' : 'bg-white/90 border-[#E5E7EB]'
                  }`}>
                    <span className={`text-[11px] font-medium px-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>{t.conformance}</span>
                    <div className={`flex gap-0.5 ${theme === 'dark' ? 'bg-[#0F1419]' : 'bg-[#F3F4F6]'} rounded p-0.5`}>
                      <button
                        onClick={() => setConformanceLevel('aa')}
                        className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                          conformanceLevel === 'aa'
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-sm'
                            : theme === 'dark'
                              ? 'text-[#9CA3AF] hover:text-white'
                              : 'text-[#6B7280] hover:text-[#111827]'
                        }`}
                      >
                        AA
                      </button>
                      <button
                        onClick={() => setConformanceLevel('aaa')}
                        className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                          conformanceLevel === 'aaa'
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-sm'
                            : theme === 'dark'
                              ? 'text-[#9CA3AF] hover:text-white'
                              : 'text-[#6B7280] hover:text-[#111827]'
                        }`}
                      >
                        AAA
                      </button>
                    </div>
                  </div>
                </div>

                {/* Component State - Bottom Floating Tile */}
                <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center pointer-events-none">
                  <div className={`pointer-events-auto flex items-center gap-2 p-1.5 rounded-lg border shadow-sm backdrop-blur-sm ${
                    theme === 'dark' ? 'bg-[#1F2937]/90 border-[#374151]' : 'bg-white/90 border-[#E5E7EB]'
                  }`}>
                    <span className={`text-[11px] font-medium px-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>{t.componentState}</span>
                    <div className="flex gap-0.5">
                      {states.map(state => (
                        <button
                          key={state.id}
                          onClick={() => setSelectedState(state.id)}
                          className={`px-2 py-0.5 rounded text-[11px] font-medium capitalize transition-all ${
                            selectedState === state.id
                              ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-sm'
                              : theme === 'dark'
                                ? 'bg-[#0F1419] text-[#9CA3AF] hover:bg-[#2D3748]'
                                : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {state.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative min-h-[300px] md:min-h-[400px] lg:min-h-[500px] flex items-center justify-center">
                  {/* Grid Background for Reference */}
                  <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                      backgroundImage: `linear-gradient(${theme === 'dark' ? '#6B7280' : '#9CA3AF'} 1px, transparent 1px), linear-gradient(90deg, ${theme === 'dark' ? '#6B7280' : '#9CA3AF'} 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}
                  />

                  {/* Component - Dynamic Rendering */}
                  <div className="relative z-10 w-full flex items-center justify-center" data-component-preview="true">
                    {selectedComponent === 'Button' && (
                      <>
                        {/* The Button Component */}
                        <div className="relative">
                          <button
                            ref={buttonRef}
                            className={`relative px-6 py-3 rounded-lg font-medium text-white transition-all ${
                              selectedState === 'hover' ? 'bg-[#1E40AF] shadow-lg scale-105' :
                              selectedState === 'focus' ? 'bg-[#1E3A8A] ring-4 ring-[#3B82F6] ring-opacity-50' :
                              selectedState === 'active' ? 'bg-[#1E3A8A] scale-95' :
                              selectedState === 'disabled' ? 'bg-[#9CA3AF] cursor-not-allowed opacity-60' :
                              'bg-[#2563EB]'
                            }`}
                            disabled={selectedState === 'disabled'}
                            style={{ position: 'relative', zIndex: 1 }}
                          >
                            <span className="flex items-center gap-2">
                              <span 
                                className="relative"
                                onMouseEnter={() => setHoveredArea('icon')}
                                onMouseLeave={() => setHoveredArea(null)}
                              >
                                <Bell ref={iconRef} className="w-5 h-5" id="button-icon" />
                                {hoveredArea === 'icon' && (
                                  <div className="absolute inset-0 -m-1 border-2 border-[#F59E0B] rounded bg-[#F59E0B] bg-opacity-20 pointer-events-none" />
                                )}
                              </span>
                              <span 
                                ref={textRef}
                                className="relative"
                                id="button-text"
                                onMouseEnter={() => setHoveredArea('text')}
                                onMouseLeave={() => setHoveredArea(null)}
                              >
                                {t.getAlerts}
                                {hoveredArea === 'text' && (
                                  <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
                                )}
                              </span>
                            </span>
                          </button>

                          {hoveredArea === 'background' && (
                            <div className="absolute inset-0 border-4 border-[#EC4899] rounded-lg pointer-events-none z-10 bg-[#EC4899] bg-opacity-10" />
                          )}
                          
                          {hoveredArea === 'target' && (
                            <>
                              <div className="absolute inset-0 border-4 border-[#8B5CF6] rounded-lg pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10" />
                              <div className="absolute -left-8 top-1/2 -translate-y-1/2 h-px bg-[#8B5CF6] w-[calc(100%+64px)] z-20">
                                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                                <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-[#8B5CF6] text-white text-xs rounded whitespace-nowrap">
                                  {validation.target.width}px
                                </div>
                              </div>
                              <div className="absolute left-1/2 -translate-x-1/2 -top-8 w-px bg-[#8B5CF6] h-[calc(100%+64px)] z-20">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-[#8B5CF6] text-white text-xs rounded whitespace-nowrap">
                                  {validation.target.height}px
                                </div>
                              </div>
                            </>
                          )}

                          <div 
                            className="absolute inset-0 rounded-lg"
                            style={{ zIndex: 0 }}
                            onMouseEnter={() => setHoveredArea('background')}
                            onMouseLeave={() => setHoveredArea(null)}
                          />
                          
                          <div
                            className="absolute -inset-2 rounded-lg"
                            style={{ zIndex: -1 }}
                            onMouseEnter={() => setHoveredArea('target')}
                            onMouseLeave={() => setHoveredArea(null)}
                          />
                        </div>
                      </>
                    )}
                    {selectedComponent === 'Text Field' && (
                      <TextFieldPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Checkbox' && (
                      <CheckboxPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Radio Button' && (
                      <RadioButtonPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Toggle Switch' && (
                      <ToggleSwitchPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Dropdown' && (
                      <DropdownPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Link' && (
                      <LinkPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Alert' && (
                      <AlertPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Badge' && (
                      <BadgePreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                    {selectedComponent === 'Card' && (
                      <CardPreview
                        selectedState={selectedState as any}
                        hoveredArea={hoveredArea}
                        setHoveredArea={setHoveredArea}
                        conformanceLevel={conformanceLevel}
                        theme={theme}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Elements List Panel */}
            <ElementsList
              hoveredArea={hoveredArea}
              setHoveredArea={setHoveredArea}
              selectedState={selectedState}
              componentType={selectedComponent}
              conformanceLevel={conformanceLevel}
            />
          </div>

          {/* Accessibility Considerations */}
          <div className={`mt-4 md:mt-6 ${
            theme === 'dark' 
              ? 'bg-[#1F2937] border-[#374151]' 
              : 'bg-white border-[#E5E7EB]'
          } rounded-lg border p-4 md:p-6`}>
            <h3 className={`text-sm font-medium mb-4 md:mb-6 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              {t.a11yConsiderations}
            </h3>
            
            {/* Grid of Considerations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Keyboard Support */}
              <div>
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                  }`}>
                    <kbd className={`text-xs font-mono ${
                      theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'
                    }`}>Tab</kbd>
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {t.a11yKeyboardSupport}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      {t.a11yKeyboardSupportDesc}
                    </p>
                  </div>
                </div>
                <div className={`flex items-center gap-2 pl-14 ${
                  theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#6B7280]'
                }`}>
                  <kbd className={`px-2 py-1 text-xs ${
                    theme === 'dark' 
                      ? 'bg-[#374151] border-[#4B5563]' 
                      : 'bg-[#F3F4F6] border-[#E5E7EB]'
                  } border rounded`}>Space</kbd>
                  <span className="text-xs">{t.or}</span>
                  <kbd className={`px-2 py-1 text-xs ${
                    theme === 'dark' 
                      ? 'bg-[#374151] border-[#4B5563]' 
                      : 'bg-[#F3F4F6] border-[#E5E7EB]'
                  } border rounded`}>Enter</kbd>
                  <span className="text-xs">{t.activateButton}</span>
                </div>
              </div>

              {/* Focus Management */}
              <div>
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                  }`}>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      theme === 'dark' ? 'border-[#60A5FA]' : 'border-[#3B82F6]'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {t.a11yFocusManagement}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      {t.a11yFocusManagementDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Semantic HTML */}
              <div>
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                  }`}>
                    <code className={`text-xs font-mono ${
                      theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'
                    }`}>{`<>`}</code>
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {t.a11ySemanticHTML}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      {t.a11ySemanticHTMLDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Labeling & Text */}
              <div>
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                  }`}>
                    <span className={`text-sm ${
                      theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'
                    }`}>Aa</span>
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {t.a11yLabeling}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      {t.a11yLabelingDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Disabled State */}
              <div>
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                  }`}>
                    <div className={`w-4 h-4 rounded ${
                      theme === 'dark' ? 'bg-[#4B5563]' : 'bg-[#D1D5DB]'
                    } opacity-50`} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {t.a11yDisabledState}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      {t.a11yDisabledStateDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive States */}
              <div>
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                  }`}>
                    <div className="flex gap-0.5">
                      <div className={`w-2 h-4 rounded-sm ${
                        theme === 'dark' ? 'bg-[#60A5FA]' : 'bg-[#3B82F6]'
                      }`} />
                      <div className={`w-2 h-4 rounded-sm ${
                        theme === 'dark' ? 'bg-[#34D399]' : 'bg-[#10B981]'
                      }`} />
                      <div className={`w-2 h-4 rounded-sm ${
                        theme === 'dark' ? 'bg-[#FBBF24]' : 'bg-[#F59E0B]'
                      }`} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {t.a11yInteractiveStates}
                    </h4>
                    <p className={`text-xs leading-relaxed ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      {t.a11yInteractiveStatesDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reality Check Console - Hidden in Ally Mode */}
      {!allyModeActive && (
        <RealityCheckConsole 
          componentType={selectedComponent}
          componentState={selectedState}
          activeMode={activeMode}
          onModeChange={handleModeChange}
          onSendMessage={handleSendMessage}
        />
      )}

      {/* Ally Mode Components - Only visible in Ally Mode */}
      {activeMode === 'ally' && (
        <>
          {/* Session History Sidebar */}
          <SessionHistory />

          {/* AI Chat Panel */}
          <AIChatPanel
            messages={chatMessages}
            onActionClick={handleActionClick}
          />

          {/* AI Annotation Pins */}
          <AIAnnotationPins
            componentType={selectedComponent}
            componentState={selectedState}
          />

          {/* Ally Mode Background Tint */}
          <div className="fixed inset-0 bg-gradient-to-br from-[#1E1B4B]/30 via-[#312E81]/20 to-[#4C1D95]/30 pointer-events-none z-[30]" />
        </>
      )}
    </main>
  );
}