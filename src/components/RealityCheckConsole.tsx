import { useState } from 'react';
import { Eye, Hand, Brain, Sparkles, MessageSquare, Search, Send, Mic, Paperclip, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { HitAreaOverlay } from './HitAreaOverlay';
import { TremorCursor } from './TremorCursor';
import { FocusModeOverlay } from './FocusModeOverlay';
import { VisualCaptions } from './VisualCaptions';

interface RealityCheckConsoleProps {
  onSimulationChange?: (simulation: any) => void;
  componentType: string;
  componentState: string;
  activeMode?: 'inspector' | 'ally';
  onModeChange?: (mode: 'inspector' | 'ally') => void;
  onSendMessage?: (message: string) => void;
}

interface InteractiveElement {
  element: HTMLElement;
  rect: DOMRect;
  isValid: boolean; // true if >= 44px in both dimensions
  overlaps: boolean; // true if overlays with another element
}

export function RealityCheckConsole({ onSimulationChange, componentType, componentState, activeMode, onModeChange, onSendMessage }: RealityCheckConsoleProps) {
  const { theme, language } = useApp();
  
  // Module A: Vision Simulator
  const [visionActive, setVisionActive] = useState(false);
  const [visionCondition, setVisionCondition] = useState('deuteranopia');
  const [blurIntensity, setBlurIntensity] = useState(0);
  const [visionDropdownOpen, setVisionDropdownOpen] = useState(false);
  
  // Module B: Motor & Mobility
  const [motorActive, setMotorActive] = useState(false);
  const [tremorMode, setTremorMode] = useState(false);
  const [hitAreaOverlay, setHitAreaOverlay] = useState(false);
  const [motorDropdownOpen, setMotorDropdownOpen] = useState(false);
  
  // Module D: Cognitive & Reading
  const [cognitiveActive, setCognitiveActive] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [cognitiveDropdownOpen, setCognitiveDropdownOpen] = useState(false);

  // Module E: Screen Reader Captions
  const [captionsActive, setCaptionsActive] = useState(false);

  // Ally Mode Input state
  const [copilotMessage, setCopilotMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const visionConditions = [
    { id: 'protanopia', label: 'Protanopia', desc: 'Red-blind' },
    { id: 'deuteranopia', label: 'Deuteranopia', desc: 'Green-blind' },
    { id: 'tritanopia', label: 'Tritanopia', desc: 'Blue-blind' },
    { id: 'achromatopsia', label: 'Achromatopsia', desc: 'Total color blind' }
  ];

  const handleVisionConditionChange = (condition: string) => {
    setVisionCondition(condition);
    setVisionActive(true);
    setVisionDropdownOpen(false);
    if (onSimulationChange) {
      onSimulationChange({ type: 'vision', active: true, condition, blur: blurIntensity });
    }
  };

  const handleVisionDeactivate = () => {
    setVisionActive(false);
    setVisionDropdownOpen(false);
    if (onSimulationChange) {
      onSimulationChange({ type: 'vision', active: false, condition: visionCondition, blur: blurIntensity });
    }
  };

  const handleTremorToggle = () => {
    const newValue = !tremorMode;
    setTremorMode(newValue);
    setMotorActive(newValue || hitAreaOverlay);
  };

  const handleHitAreaToggle = () => {
    const newValue = !hitAreaOverlay;
    setHitAreaOverlay(newValue);
    setMotorActive(newValue || tremorMode);
  };

  const handleFocusModeToggle = () => {
    const newValue = !focusMode;
    setFocusMode(newValue);
    setCognitiveActive(newValue);
  };

  const handleCaptionsToggle = () => {
    const newValue = !captionsActive;
    setCaptionsActive(newValue);
  };

  const closeAllDropdowns = () => {
    setVisionDropdownOpen(false);
    setMotorDropdownOpen(false);
    setCognitiveDropdownOpen(false);
  };

  const handleVisionIconClick = () => {
    if (visionDropdownOpen) {
      setVisionDropdownOpen(false);
    } else {
      closeAllDropdowns();
      setVisionDropdownOpen(true);
    }
  };

  const handleMotorIconClick = () => {
    if (motorDropdownOpen) {
      setMotorDropdownOpen(false);
    } else {
      closeAllDropdowns();
      setMotorDropdownOpen(true);
    }
  };

  const handleCognitiveIconClick = () => {
    if (cognitiveDropdownOpen) {
      setCognitiveDropdownOpen(false);
    } else {
      closeAllDropdowns();
      setCognitiveDropdownOpen(true);
    }
  };

  // Ally handlers
  const handleSendCopilotMessage = () => {
    if (copilotMessage.trim() && onSendMessage) {
      onSendMessage(copilotMessage);
      setCopilotMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendCopilotMessage();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <>
      {/* SVG Filters for Color Blindness Simulation */}
      <svg className="absolute w-0 h-0">
        <defs>
          {/* Protanopia (Red-blind) */}
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0
                                                   0.558, 0.442, 0, 0, 0
                                                   0, 0.242, 0.758, 0, 0
                                                   0, 0, 0, 1, 0"/>
          </filter>
          
          {/* Deuteranopia (Green-blind) */}
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0
                                                   0.7, 0.3, 0, 0, 0
                                                   0, 0.3, 0.7, 0, 0
                                                   0, 0, 0, 1, 0"/>
          </filter>
          
          {/* Tritanopia (Blue-blind) */}
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0
                                                   0, 0.433, 0.567, 0, 0
                                                   0, 0.475, 0.525, 0, 0
                                                   0, 0, 0, 1, 0"/>
          </filter>
          
          {/* Achromatopsia (Total color blind) */}
          <filter id="achromatopsia">
            <feColorMatrix type="matrix" values="0.299, 0.587, 0.114, 0, 0
                                                   0.299, 0.587, 0.114, 0, 0
                                                   0.299, 0.587, 0.114, 0, 0
                                                   0, 0, 0, 1, 0"/>
          </filter>
        </defs>
      </svg>

      {/* Floating Console Dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div 
          className={`
            ${theme === 'dark' 
              ? 'bg-[#1F2937]/90 border-[#374151]' 
              : 'bg-white/90 border-[#E5E7EB]'
            }
            backdrop-blur-xl border rounded-2xl shadow-2xl px-4 py-3
            flex items-center gap-3
          `}
          style={{
            boxShadow: '0 20px 60px -10px rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* INSPECTOR MODE: Simulation Modules */}
          {activeMode === 'inspector' && (
            <>
              {/* Module A: Vision Simulator */}
              <div className="relative">
                <button
                  onClick={handleVisionIconClick}
                  className={`
                    relative p-3 rounded-xl transition-all duration-200
                    ${visionActive
                      ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/50'
                      : theme === 'dark'
                        ? 'bg-[#374151] text-[#9CA3AF] hover:bg-[#4B5563]'
                        : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                    }
                  `}
                  title="Vision Simulator"
                >
                  <Eye className="w-5 h-5" />
                  {visionActive && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full border-2 border-[#1F2937] animate-pulse" />
                  )}
                </button>

                {/* Vision Controls Dropdown */}
                {visionDropdownOpen && (
                  <div 
                    className={`
                      absolute bottom-full left-0 mb-3 w-72
                      ${theme === 'dark' 
                        ? 'bg-[#1F2937] border-[#374151]' 
                        : 'bg-white border-[#E5E7EB]'
                      }
                      border rounded-xl shadow-2xl p-4
                      animate-in slide-in-from-bottom-4 duration-200
                    `}
                    onMouseLeave={() => setVisionDropdownOpen(false)}
                  >
                    {/* Header with Tech Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        Vision Simulator
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-[#3B82F6]/10 rounded-md">
                        <div className="w-1.5 h-1.5 bg-[#3B82F6] rounded-full" />
                        <span className="text-[10px] text-[#3B82F6] font-mono">SVG Filters</span>
                      </div>
                    </div>

                    {/* Condition Selector */}
                    <div className="mb-4">
                      <label className={`text-xs font-medium mb-2 block ${theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#6B7280]'}`}>
                        Color Vision Deficiency
                      </label>
                      <div className="space-y-1">
                        {/* None Option */}
                        <button
                          onClick={handleVisionDeactivate}
                          className={`
                            w-full px-3 py-2 rounded-lg text-left transition-all text-sm
                            ${!visionActive
                              ? 'bg-[#EF4444] text-white'
                              : theme === 'dark'
                                ? 'bg-[#374151] text-[#D1D5DB] hover:bg-[#4B5563]'
                                : 'bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB]'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">None</span>
                            <span className={`text-xs ${!visionActive ? 'text-red-200' : 'text-[#9CA3AF]'}`}>
                              Deactivate
                            </span>
                          </div>
                        </button>
                        
                        {visionConditions.map((condition) => (
                          <button
                            key={condition.id}
                            onClick={() => handleVisionConditionChange(condition.id)}
                            className={`
                              w-full px-3 py-2 rounded-lg text-left transition-all text-sm
                              ${visionActive && visionCondition === condition.id
                                ? 'bg-[#3B82F6] text-white'
                                : theme === 'dark'
                                  ? 'bg-[#374151] text-[#D1D5DB] hover:bg-[#4B5563]'
                                  : 'bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB]'
                              }
                            `}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{condition.label}</span>
                              <span className={`text-xs ${visionActive && visionCondition === condition.id ? 'text-blue-200' : 'text-[#9CA3AF]'}`}>
                                {condition.desc}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Blur Intensity Slider */}
                    <div>
                      <label className={`text-xs font-medium mb-2 block ${theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#6B7280]'}`}>
                        Blurred Vision: {blurIntensity}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={blurIntensity}
                        onChange={(e) => {
                          const newValue = Number(e.target.value);
                          setBlurIntensity(newValue);
                          // Auto-activate vision when blur > 1%
                          if (newValue > 1) {
                            setVisionActive(true);
                          } else if (newValue <= 1 && !visionCondition) {
                            setVisionActive(false);
                          }
                        }}
                        className="w-full h-2 bg-[#374151] rounded-lg appearance-none cursor-pointer accent-[#3B82F6]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className={`w-px h-8 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#E5E7EB]'}`} />

              {/* Module B: Motor & Mobility */}
              <div className="relative">
                <button
                  onClick={handleMotorIconClick}
                  className={`
                    relative p-3 rounded-xl transition-all duration-200
                    ${motorActive
                      ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/50'
                      : theme === 'dark'
                        ? 'bg-[#374151] text-[#9CA3AF] hover:bg-[#4B5563]'
                        : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                    }
                  `}
                  title="Motor & Mobility"
                >
                  <Hand className="w-5 h-5" />
                  {motorActive && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full border-2 border-[#1F2937] animate-pulse" />
                  )}
                </button>

                {/* Motor Controls Dropdown */}
                {motorDropdownOpen && (
                  <div 
                    className={`
                      absolute bottom-full left-0 mb-3 w-80
                      ${theme === 'dark' 
                        ? 'bg-[#1F2937] border-[#374151]' 
                        : 'bg-white border-[#E5E7EB]'
                      }
                      border rounded-xl shadow-2xl p-4
                      animate-in slide-in-from-bottom-4 duration-200
                    `}
                    onMouseLeave={() => setMotorDropdownOpen(false)}
                  >
                    {/* Header with Tech Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        Motor & Mobility
                      </h3>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-[#8B5CF6]/10 rounded-md">
                        <div className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full" />
                        <span className="text-[10px] text-[#8B5CF6] font-mono">CSS + WCAG 2.5.5</span>
                      </div>
                    </div>

                    {/* Tremor Mode Toggle */}
                    <div className={`flex items-center justify-between p-3 rounded-lg mb-3 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'}`}>
                      <div>
                        <div className={`font-medium text-sm ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                          Tremor Mode
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                          Simulates jittery cursor
                        </div>
                      </div>
                      <button
                        onClick={handleTremorToggle}
                        className={`
                          relative w-11 h-6 rounded-full transition-colors
                          ${tremorMode ? 'bg-[#8B5CF6]' : theme === 'dark' ? 'bg-[#4B5563]' : 'bg-[#D1D5DB]'}
                        `}
                      >
                        <div className={`
                          absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform
                          ${tremorMode ? 'translate-x-5' : 'translate-x-0.5'}
                        `} />
                      </button>
                    </div>

                    {/* Hit Area Overlay Toggle */}
                    <div className={`flex items-center justify-between p-3 rounded-lg ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'}`}>
                      <div>
                        <div className={`font-medium text-sm ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                          Hit Area Overlay
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                          Shows 44px target grids
                        </div>
                      </div>
                      <button
                        onClick={handleHitAreaToggle}
                        className={`
                          relative w-11 h-6 rounded-full transition-colors
                          ${hitAreaOverlay ? 'bg-[#8B5CF6]' : theme === 'dark' ? 'bg-[#4B5563]' : 'bg-[#D1D5DB]'}
                        `}
                      >
                        <div className={`
                          absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform
                          ${hitAreaOverlay ? 'translate-x-5' : 'translate-x-0.5'}
                        `} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className={`w-px h-8 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#E5E7EB]'}`} />

              {/* Module D: Cognitive & Reading */}
              <div className="relative">
                <button
                  onClick={handleCognitiveIconClick}
                  className={`
                    relative p-3 rounded-xl transition-all duration-200
                    ${cognitiveActive
                      ? 'bg-[#F59E0B] text-white shadow-lg shadow-[#F59E0B]/50'
                      : theme === 'dark'
                        ? 'bg-[#374151] text-[#9CA3AF] hover:bg-[#4B5563]'
                        : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                    }
                  `}
                  title="Cognitive & Reading"
                >
                  <Brain className="w-5 h-5" />
                  {cognitiveActive && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full border-2 border-[#1F2937] animate-pulse" />
                  )}
                </button>

                {/* Cognitive Controls Dropdown */}
                {cognitiveDropdownOpen && (
                  <div 
                    className={`
                      absolute bottom-full left-0 mb-3 w-80
                      ${theme === 'dark' 
                        ? 'bg-[#1F2937] border-[#374151]' 
                        : 'bg-white border-[#E5E7EB]'
                      }
                      border rounded-xl shadow-2xl p-4
                      animate-in slide-in-from-bottom-4 duration-200
                    `}
                    onMouseLeave={() => setCognitiveDropdownOpen(false)}
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        Cognitive & Reading
                      </h3>
                    </div>

                    {/* Focus Mode Toggle */}
                    <div className={`flex items-center justify-between p-3 rounded-lg mb-3 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'}`}>
                      <div>
                        <div className={`font-medium text-sm ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                          Focus Mode
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                          Dims interface surroundings
                        </div>
                      </div>
                      <button
                        onClick={handleFocusModeToggle}
                        className={`
                          relative w-11 h-6 rounded-full transition-colors
                          ${focusMode ? 'bg-[#F59E0B]' : theme === 'dark' ? 'bg-[#4B5563]' : 'bg-[#D1D5DB]'}
                        `}
                      >
                        <div className={`
                          absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform
                          ${focusMode ? 'translate-x-5' : 'translate-x-0.5'}
                        `} />
                      </button>
                    </div>

                    {/* Simplify Text Button */}
                    <button className={`
                      w-full p-3 rounded-lg flex items-center justify-between
                      ${theme === 'dark' 
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#EF4444] hover:shadow-lg' 
                        : 'bg-gradient-to-r from-[#F59E0B] to-[#EF4444] hover:shadow-lg'
                      }
                      text-white transition-all
                    `}>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        <span className="font-medium text-sm">Simplify Text</span>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-white/20 rounded-md">
                        <span className="text-[10px] font-mono">GPT-4o</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className={`w-px h-8 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#E5E7EB]'}`} />

              {/* Module E: Screen Reader Captions */}
              <div className="relative">
                <button
                  onClick={handleCaptionsToggle}
                  className={`
                    relative p-3 rounded-xl transition-all duration-200
                    ${captionsActive
                      ? 'bg-[#34D399] text-white shadow-lg shadow-[#34D399]/50'
                      : theme === 'dark'
                        ? 'bg-[#374151] text-[#9CA3AF] hover:bg-[#4B5563]'
                        : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                    }
                  `}
                  title="Screen Reader Captions"
                >
                  <MessageSquare className="w-5 h-5" />
                  {captionsActive && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full border-2 border-[#1F2937] animate-pulse" />
                  )}
                </button>

                {/* Captions Controls Dropdown */}
                {captionsActive && (
                  <div 
                    className={`
                      absolute bottom-full left-0 mb-3 w-80
                      ${theme === 'dark' 
                        ? 'bg-[#1F2937] border-[#374151]' 
                        : 'bg-white border-[#E5E7EB]'
                      }
                      border rounded-xl shadow-2xl p-4
                      animate-in slide-in-from-bottom-4 duration-200
                    `}
                    onMouseLeave={() => setCaptionsActive(false)}
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        Screen Reader Captions
                      </h3>
                    </div>

                    {/* Captions Toggle */}
                    <div className={`flex items-center justify-between p-3 rounded-lg mb-3 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'}`}>
                      <div>
                        <div className={`font-medium text-sm ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                          Captions
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                          Provides text descriptions
                        </div>
                      </div>
                      <button
                        onClick={handleCaptionsToggle}
                        className={`
                          relative w-11 h-6 rounded-full transition-colors
                          ${captionsActive ? 'bg-[#34D399]' : theme === 'dark' ? 'bg-[#4B5563]' : 'bg-[#D1D5DB]'}
                        `}
                      >
                        <div className={`
                          absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform
                          ${captionsActive ? 'translate-x-5' : 'translate-x-0.5'}
                        `} />
                      </button>
                    </div>

                    {/* Captions Settings */}
                    <div className="mb-4">
                      <label className={`text-xs font-medium mb-2 block ${theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#6B7280]'}`}>
                        Caption Style
                      </label>
                      <div className="space-y-1">
                        {/* Default Option */}
                        <button
                          className={`
                            w-full px-3 py-2 rounded-lg text-left transition-all text-sm
                            ${theme === 'dark'
                              ? 'bg-[#374151] text-[#D1D5DB] hover:bg-[#4B5563]'
                              : 'bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB]'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Default</span>
                            <span className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#9CA3AF]'}`}>
                              Standard
                            </span>
                          </div>
                        </button>
                        
                        {/* Large Option */}
                        <button
                          className={`
                            w-full px-3 py-2 rounded-lg text-left transition-all text-sm
                            ${theme === 'dark'
                              ? 'bg-[#374151] text-[#D1D5DB] hover:bg-[#4B5563]'
                              : 'bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB]'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Large</span>
                            <span className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#9CA3AF]'}`}>
                              Larger Text
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ALLY MODE: AI Input Bar */}
          {activeMode === 'ally' && (
            <>
              {/* Context Badge */}
              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-[#8B5CF6]/10 to-[#A855F7]/10 rounded-lg border border-[#8B5CF6]/20">
                <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#8B5CF6] font-medium opacity-70">Context:</span>
                  <span className="text-xs text-[#8B5CF6] font-semibold">
                    {componentType} ({componentState})
                  </span>
                </div>
              </div>

              {/* Input Field with Attachment Icons */}
              <div className={`
                flex items-center gap-2 flex-1 px-3 py-2 rounded-lg
                ${theme === 'dark' ? 'bg-[#374151]/50' : 'bg-[#F3F4F6]/50'}
              `}>
                {/* Attachment Icons */}
                <div className="flex items-center gap-1">
                  <button
                    className={`
                      p-1.5 rounded-md transition-all
                      ${theme === 'dark'
                        ? 'text-[#9CA3AF] hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10'
                        : 'text-[#6B7280] hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10'
                      }
                    `}
                    title="Attach File"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button
                    className={`
                      p-1.5 rounded-md transition-all
                      ${theme === 'dark'
                        ? 'text-[#9CA3AF] hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10'
                        : 'text-[#6B7280] hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10'
                      }
                    `}
                    title="Upload Image"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>
                </div>

                {/* Divider */}
                <div className={`w-px h-4 ${theme === 'dark' ? 'bg-[#4B5563]' : 'bg-[#D1D5DB]'}`} />

                {/* Input */}
                <input
                  type="text"
                  value={copilotMessage}
                  onChange={(e) => setCopilotMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about color contrast, ARIA roles, or suggest a fix..."
                  className={`
                    flex-1 bg-transparent outline-none
                    ${theme === 'dark' ? 'text-white placeholder-[#6B7280]' : 'text-[#111827] placeholder-[#9CA3AF]'}
                    text-sm min-w-[300px]
                  `}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Microphone Button */}
                <button
                  onClick={toggleRecording}
                  className={`
                    p-2.5 rounded-lg transition-all
                    ${isRecording
                      ? 'bg-[#EF4444] text-white shadow-lg shadow-[#EF4444]/50 animate-pulse'
                      : theme === 'dark'
                        ? 'bg-[#374151] text-[#9CA3AF] hover:bg-[#4B5563] hover:text-white'
                        : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827]'
                    }
                  `}
                  title={isRecording ? 'Stop Recording' : 'Voice Input'}
                >
                  <Mic className="w-4 h-4" />
                </button>

                {/* Send Button */}
                <button
                  onClick={handleSendCopilotMessage}
                  disabled={!copilotMessage.trim()}
                  className={`
                    p-2.5 rounded-lg transition-all
                    ${copilotMessage.trim()
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-lg shadow-[#8B5CF6]/50 hover:shadow-xl hover:scale-105'
                      : theme === 'dark'
                        ? 'bg-[#374151] text-[#6B7280] cursor-not-allowed'
                        : 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed'
                    }
                  `}
                  title="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Shimmer Animation for Copilot */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `
      }} />

      {/* Apply Vision Filter to Body when Active */}
      {visionActive && (
        <style dangerouslySetInnerHTML={{
          __html: `
            #main-stage-canvas {
              filter: url(#${visionCondition}) ${blurIntensity > 0 ? `blur(${blurIntensity / 20}px)` : ''};
            }
          `
        }} />
      )}

      {/* Tremor Mode Animation */}
      {tremorMode && (
        <TremorCursor />
      )}

      {/* Hit Area Overlay - Over Selected Component */}
      {hitAreaOverlay && (
        <HitAreaOverlay />
      )}

      {/* Focus Mode Overlay */}
      {focusMode && (
        <FocusModeOverlay />
      )}

      {/* Screen Reader Captions */}
      {captionsActive && (
        <VisualCaptions 
          componentType={componentType}
          componentState={componentState}
        />
      )}
    </>
  );
}