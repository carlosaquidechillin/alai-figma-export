import { useState } from 'react';
import { Send, Paperclip, Mic, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface AllyInputBarProps {
  onSendMessage: (message: string) => void;
  onAttachment: () => void;
  componentType?: string;
  componentState?: string;
}

export function AllyInputBar({ onSendMessage, onAttachment, componentType = 'Button', componentState = 'Default' }: AllyInputBarProps) {
  const { theme, language } = useApp();
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // TODO: Implementar reconocimiento de voz
  };

  return (
    <div className="w-full">
      <div className={`
        flex items-center gap-2 px-3 py-2.5 rounded-2xl shadow-2xl
        ${theme === 'dark' 
          ? 'bg-[#1F2937] border-[#374151]' 
          : 'bg-white border-[#E5E7EB]'
        }
        border-2
      `}>
        {/* Context Badge - Compact */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-[#8B5CF6]/10 to-[#A855F7]/10 rounded-lg border border-[#8B5CF6]/20 flex-shrink-0">
          <Sparkles className="w-3 h-3 text-[#8B5CF6]" />
          <span className="text-[10px] text-[#8B5CF6] font-semibold whitespace-nowrap">
            {componentType}
          </span>
        </div>

        {/* Attachment Button */}
        <button
          onClick={onAttachment}
          className={`
            p-2 rounded-lg transition-colors flex-shrink-0
            ${theme === 'dark'
              ? 'hover:bg-[#374151] text-[#9CA3AF] hover:text-white'
              : 'hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]'
            }
          `}
          title={language === 'en' ? 'Attach file or Figma URL' : 'Adjuntar archivo o URL de Figma'}
        >
          <Paperclip className="w-4 h-4" />
        </button>

        {/* Input Field */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={language === 'en' ? 'Ask Ally...' : 'Pregúntale a Ally...'}
          className={`
            flex-1 min-w-0 bg-transparent text-sm
            ${theme === 'dark' ? 'text-white placeholder:text-[#6B7280]' : 'text-[#111827] placeholder:text-[#9CA3AF]'}
            focus:outline-none
          `}
        />

        {/* Microphone Button */}
        <button
          onClick={toggleRecording}
          className={`
            p-2 rounded-lg transition-all flex-shrink-0
            ${isRecording
              ? 'bg-[#EF4444] text-white shadow-lg shadow-[#EF4444]/50 animate-pulse'
              : theme === 'dark'
                ? 'hover:bg-[#374151] text-[#9CA3AF] hover:text-white'
                : 'hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]'
            }
          `}
          title={isRecording 
            ? (language === 'en' ? 'Stop Recording' : 'Detener grabación')
            : (language === 'en' ? 'Voice Input' : 'Entrada de voz')
          }
        >
          <Mic className="w-4 h-4" />
        </button>

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!inputValue.trim()}
          className="
            p-2 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] 
            text-white hover:shadow-lg transition-all flex-shrink-0
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}