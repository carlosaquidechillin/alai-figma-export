import { Eye, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function ModeToggle() {
  const { theme, language, copilotOpen, setCopilotOpen } = useApp();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className={`
        flex items-center gap-1 p-1.5 rounded-full shadow-2xl bg-black/70 border-white/10 border-2 backdrop-blur-[32px]
      `}>
        {/* Inspector Mode */}
        <button
          onClick={() => setCopilotOpen(false)}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm
            transition-all duration-300
            ${!copilotOpen
              ? theme === 'dark'
                ? 'bg-[#374151] text-white shadow-lg'
                : 'bg-[#F3F4F6] text-[#111827] shadow-lg'
              : theme === 'dark'
                ? 'text-[#9CA3AF] hover:text-white'
                : 'text-[#6B7280] hover:text-[#374151]'
            }
          `}
        >
          <Eye className="w-4 h-4" />
          <span>{language === 'en' ? 'Inspector' : 'Inspector'}</span>
        </button>

        {/* Ally Mode */}
        <button
          onClick={() => setCopilotOpen(true)}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm
            transition-all duration-300 relative overflow-hidden
            ${copilotOpen
              ? 'bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#A855F7] text-white shadow-lg glow-gradient'
              : theme === 'dark'
                ? 'text-[#9CA3AF] hover:text-white'
                : 'text-[#6B7280] hover:text-[#374151]'
            }
          `}
        >
          <Sparkles className={`w-4 h-4 ${copilotOpen ? 'animate-pulse' : ''}`} />
          <span>{language === 'en' ? 'Ally Mode' : 'Modo Ally'}</span>
          {copilotOpen && (
            <>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full border-2 border-white animate-pulse" />
              {/* Gradient shimmer effect */}
              <div className="absolute inset-0 shimmer opacity-30" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}