import { useState, useEffect, useRef } from 'react';
import { X, Terminal, Wifi, Volume2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ScreenReaderTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ScreenReaderTerminal({ isOpen, onClose }: ScreenReaderTerminalProps) {
  const { theme, language, selectedComponent } = useApp();
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Initial connection message
      const initialMessages = [
        '> Initializing A11y Screen Reader Simulation...',
        '> Status: Connected to Native Web Speech API',
        '> Parsing Accessibility Object Model (AOM)...',
        '> VoiceOver Mode: Active',
        '> ',
        `> Current Focus: ${selectedComponent}`,
        '> ',
      ];

      // Simulate streaming output
      let index = 0;
      const interval = setInterval(() => {
        if (index < initialMessages.length) {
          setTerminalOutput(prev => [...prev, initialMessages[index]]);
          index++;
        } else {
          clearInterval(interval);
          // Add component-specific output
          simulateComponentAnnouncement();
        }
      }, 150);

      return () => clearInterval(interval);
    } else {
      setTerminalOutput([]);
    }
  }, [isOpen, selectedComponent]);

  const simulateComponentAnnouncement = () => {
    const componentAnnouncements: { [key: string]: string[] } = {
      'Button': [
        '> VoiceOver: "Button. Submit. Enabled."',
        '> State: Default',
        '> Role: button',
        '> Accessible Name: "Submit"',
        '> Keyboard: Space or Enter to activate',
        '> Touch: Double tap to activate',
        '> ',
        '> WCAG Success: 4.1.2 Name, Role, Value (Level A)',
      ],
      'Input': [
        '> VoiceOver: "Text field. Email. Required."',
        '> State: Empty',
        '> Role: textbox',
        '> Label: "Email address"',
        '> Placeholder: "Enter your email"',
        '> Required: true',
        '> ',
        '> WCAG Success: 3.3.2 Labels or Instructions (Level A)',
      ],
      'Checkbox': [
        '> VoiceOver: "Checkbox. Accept terms. Unchecked."',
        '> State: Not checked',
        '> Role: checkbox',
        '> Label: "I accept the terms and conditions"',
        '> Keyboard: Space to toggle',
        '> ',
        '> WCAG Success: 1.3.1 Info and Relationships (Level A)',
      ],
      'Select': [
        '> VoiceOver: "Popup button. Country. Choose an option."',
        '> State: Collapsed',
        '> Role: combobox',
        '> Label: "Select your country"',
        '> Options: 195 available',
        '> Keyboard: Arrow keys to navigate, Enter to select',
        '> ',
        '> WCAG Success: 4.1.2 Name, Role, Value (Level A)',
      ],
      'Radio': [
        '> VoiceOver: "Radio button. Plan. Basic. Not selected. 1 of 3."',
        '> State: Not checked',
        '> Role: radio',
        '> Group: Subscription plan',
        '> Position: 1 of 3',
        '> Keyboard: Arrow keys to change selection',
        '> ',
        '> WCAG Success: 1.3.1 Info and Relationships (Level A)',
      ],
      'Toggle': [
        '> VoiceOver: "Switch. Notifications. Off."',
        '> State: Unchecked',
        '> Role: switch',
        '> Label: "Enable notifications"',
        '> Keyboard: Space to toggle',
        '> ',
        '> WCAG Success: 4.1.2 Name, Role, Value (Level A)',
      ],
      'Slider': [
        '> VoiceOver: "Slider. Volume. 50 percent."',
        '> State: 50',
        '> Role: slider',
        '> Min: 0, Max: 100',
        '> Label: "Adjust volume"',
        '> Keyboard: Arrow keys to adjust',
        '> ',
        '> WCAG Success: 1.3.1 Info and Relationships (Level A)',
      ],
      'DatePicker': [
        '> VoiceOver: "Date picker. Birthday. Choose a date."',
        '> State: Empty',
        '> Role: textbox with calendar popup',
        '> Label: "Select your birthday"',
        '> Format: MM/DD/YYYY',
        '> Keyboard: Arrow keys to navigate calendar',
        '> ',
        '> WCAG Success: 3.3.2 Labels or Instructions (Level A)',
      ],
      'Search': [
        '> VoiceOver: "Search field. Find products. Search."',
        '> State: Empty',
        '> Role: searchbox',
        '> Label: "Search"',
        '> Autocomplete: Available',
        '> Keyboard: Type to search, Escape to clear',
        '> ',
        '> WCAG Success: 3.3.2 Labels or Instructions (Level A)',
      ],
      'FileUpload': [
        '> VoiceOver: "Button. Choose file. Upload document."',
        '> State: No file selected',
        '> Role: button',
        '> Label: "Upload document"',
        '> Accepted: PDF, DOC, DOCX',
        '> Max size: 10MB',
        '> Keyboard: Enter to open file picker',
        '> ',
        '> WCAG Success: 3.3.2 Labels or Instructions (Level A)',
      ],
    };

    const messages = componentAnnouncements[selectedComponent] || [
      '> VoiceOver: "Element. Interactive."',
      '> Role: generic',
      '> State: Available',
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < messages.length) {
        setTerminalOutput(prev => [...prev, messages[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 200);
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalOutput]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] w-[800px] animate-in slide-in-from-bottom-8 duration-300"
    >
      <div 
        className={`
          ${theme === 'dark' 
            ? 'bg-[#0F1419] border-[#1F2937]' 
            : 'bg-[#1F2937] border-[#374151]'
          }
          border rounded-xl shadow-2xl overflow-hidden
        `}
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Terminal Header */}
        <div className="bg-[#1F2937] border-b border-[#374151] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
              <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
              <div className="w-3 h-3 rounded-full bg-[#10B981]" />
            </div>
            <Terminal className="w-4 h-4 text-[#10B981]" />
            <span className="text-sm font-medium text-white">
              Screen Reader Output
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Connection Status */}
            <div className="flex items-center gap-2 px-3 py-1 bg-[#10B981]/20 rounded-md">
              <Wifi className="w-3 h-3 text-[#10B981]" />
              <span className="text-xs text-[#10B981] font-mono">Connected</span>
            </div>
            
            {/* Tech Badge */}
            <div className="flex items-center gap-2 px-3 py-1 bg-[#3B82F6]/20 rounded-md">
              <Volume2 className="w-3 h-3 text-[#3B82F6]" />
              <span className="text-xs text-[#3B82F6] font-mono">Web Speech API</span>
            </div>
            
            <button
              onClick={onClose}
              className="p-1 hover:bg-[#374151] rounded-md transition-colors"
            >
              <X className="w-4 h-4 text-[#9CA3AF]" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div 
          ref={terminalRef}
          className="p-4 h-[400px] overflow-y-auto font-mono text-sm"
          style={{
            backgroundColor: '#0F1419',
            scrollbarWidth: 'thin',
            scrollbarColor: '#374151 #1F2937'
          }}
        >
          {terminalOutput.map((line, index) => {
            if (!line) return null;
            
            return (
              <div 
                key={index}
                className={`
                  mb-1 leading-relaxed
                  ${line.startsWith('> Status:') || line.startsWith('> Parsing') || line.startsWith('> Initializing')
                    ? 'text-[#3B82F6]'
                    : line.startsWith('> VoiceOver:')
                      ? 'text-[#10B981]'
                      : line.startsWith('> WCAG')
                        ? 'text-[#8B5CF6]'
                        : line.startsWith('> Current Focus:')
                          ? 'text-[#F59E0B]'
                          : 'text-[#9CA3AF]'
                  }
                `}
              >
                {line}
                {index === terminalOutput.length - 1 && (
                  <span className="inline-block w-2 h-4 bg-[#10B981] ml-1 animate-pulse" />
                )}
              </div>
            );
          })}
        </div>

        {/* Terminal Footer */}
        <div className="bg-[#1F2937] border-t border-[#374151] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-[#9CA3AF] font-mono">
            <span>Mode: VoiceOver</span>
            <span>•</span>
            <span>Output: {terminalOutput.length} lines</span>
            <span>•</span>
            <span>Component: {selectedComponent}</span>
          </div>
          <div className="text-xs text-[#6B7280] font-mono">
            Press Esc to close
          </div>
        </div>
      </div>
    </div>
  );
}