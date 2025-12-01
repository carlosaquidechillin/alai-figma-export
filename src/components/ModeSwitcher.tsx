import { Sparkles, Search } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ModeSwitcherProps {
  activeMode: 'inspector' | 'copilot';
  onModeChange: (mode: 'inspector' | 'copilot') => void;
}

export function ModeSwitcher({ activeMode, onModeChange }: ModeSwitcherProps) {
  const { theme } = useApp();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60]">
      <div
        className={`
          ${theme === 'dark'
            ? 'bg-[#1F2937]/95 border-[#374151]'
            : 'bg-white/95 border-[#E5E7EB]'
          }
          backdrop-blur-xl border rounded-full shadow-2xl p-1.5
          flex items-center gap-1
        `}
        style={{
          boxShadow: '0 20px 60px -10px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Inspector Mode */}
        <button
          onClick={() => onModeChange('inspector')}
          className={`
            px-6 py-2.5 rounded-full transition-all duration-300
            flex items-center gap-2
            ${activeMode === 'inspector'
              ? theme === 'dark'
                ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/50'
                : 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/50'
              : theme === 'dark'
                ? 'text-[#9CA3AF] hover:text-[#D1D5DB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }
          `}
        >
          <Search className="w-4 h-4" />
          <span className="font-semibold text-sm">Inspector</span>
        </button>

        {/* Copilot Mode */}
        <button
          onClick={() => onModeChange('copilot')}
          className={`
            px-6 py-2.5 rounded-full transition-all duration-300
            flex items-center gap-2 relative overflow-hidden
            ${activeMode === 'copilot'
              ? 'bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#C026D3] text-white shadow-lg shadow-[#A855F7]/50'
              : theme === 'dark'
                ? 'text-[#9CA3AF] hover:text-[#D1D5DB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }
          `}
        >
          <Sparkles className={`w-4 h-4 ${activeMode === 'copilot' ? 'animate-pulse' : ''}`} />
          <span className={`font-semibold text-sm ${activeMode === 'copilot' ? 'bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent' : ''}`}>
            Copilot
          </span>
          {activeMode === 'copilot' && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" 
              style={{
                animation: 'shimmer 2s infinite',
                backgroundSize: '200% 100%',
              }}
            />
          )}
        </button>
      </div>

      {/* Shimmer Animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `
      }} />
    </div>
  );
}
