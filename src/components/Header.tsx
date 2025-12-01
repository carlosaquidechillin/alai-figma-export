import { Globe, Moon, Sun, Eye, Sparkles, Languages, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ImportSourceModal } from './ImportSourceModal';
import { AlaiLogo } from './AlaiLogo';
import { useState } from 'react';

export function Header() {
  const { theme, setTheme, language, setLanguage, copilotOpen, setCopilotOpen } = useApp();
  const [environment, setEnvironment] = useState<'library' | 'assets'>('assets');
  const [importModalOpen, setImportModalOpen] = useState(false);

  return (
    <header className={`
      ${theme === 'dark' 
        ? 'bg-[#1A1F2E]/95 border-[#2D3748]' 
        : 'bg-white/95 border-[#E5E7EB]'
      } 
      border-b px-6 py-3
      backdrop-blur-xl
      sticky top-0 z-50
    `}>
      <div className="flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <AlaiLogo className="h-12 w-auto" />
        </div>

        {/* Center: Mode Toggle (Always visible) */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <div className={`flex items-center gap-0.5 p-0.5 rounded-full ${theme === 'dark' ? 'bg-[#0F1419]' : 'bg-[#F3F4F6]'}`}>
            {/* Inspector Mode */}
            <button
              onClick={() => setCopilotOpen(false)}
              className={`
                flex items-center gap-1.5 px-4 py-1.5 rounded-full font-medium text-[13px]
                transition-all duration-200
                ${!copilotOpen
                  ? theme === 'dark'
                    ? 'bg-[#2D3748] text-white shadow-sm'
                    : 'bg-white text-[#111827] shadow-sm'
                  : theme === 'dark'
                    ? 'text-[#9CA3AF] hover:text-white'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }
              `}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Inspector' : 'Inspector'}</span>
            </button>

            {/* Ally Mode */}
            <button
              onClick={() => setCopilotOpen(true)}
              className={`
                flex items-center gap-1.5 px-4 py-1.5 rounded-full font-medium text-[13px]
                transition-all duration-200 relative overflow-hidden
                ${copilotOpen
                  ? 'bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#A855F7] text-white shadow-sm'
                  : theme === 'dark'
                    ? 'text-[#9CA3AF] hover:text-white'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }
              `}
            >
              <Sparkles className={`w-3.5 h-3.5 ${copilotOpen ? 'animate-pulse' : ''}`} />
              <span>{language === 'en' ? 'Ally Mode' : 'Modo Ally'}</span>
              {copilotOpen && (
                <>
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#10B981] rounded-full border-2 border-white animate-pulse" />
                  {/* Gradient shimmer effect */}
                  <div className="absolute inset-0 shimmer opacity-30" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Theme Selector + Language Selector + User Avatar */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5">
            <Languages className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
            <div className={`flex gap-0.5 ${theme === 'dark' ? 'bg-[#0F1419]' : 'bg-[#F3F4F6]'} rounded-lg p-0.5`}>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-md text-[13px] font-medium transition-all ${
                  language === 'en'
                    ? theme === 'dark' 
                      ? 'bg-[#2D3748] text-white shadow-sm' 
                      : 'bg-white text-[#111827] shadow-sm'
                    : theme === 'dark'
                      ? 'text-[#9CA3AF] hover:text-white'
                      : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('es')}
                className={`px-2.5 py-1 rounded-md text-[13px] font-medium transition-all ${
                  language === 'es'
                    ? theme === 'dark' 
                      ? 'bg-[#2D3748] text-white shadow-sm' 
                      : 'bg-white text-[#111827] shadow-sm'
                    : theme === 'dark'
                      ? 'text-[#9CA3AF] hover:text-white'
                      : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                ES
              </button>
            </div>
          </div>

          {/* Theme Selector */}
          <div className={`flex gap-0.5 ${theme === 'dark' ? 'bg-[#0F1419]' : 'bg-[#F3F4F6]'} rounded-lg p-0.5`}>
            <button
              onClick={() => setTheme('light')}
              className={`p-1.5 rounded-md transition-all ${
                theme === 'light'
                  ? 'bg-white text-[#111827] shadow-sm'
                  : 'text-[#9CA3AF] hover:text-[#111827]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`p-1.5 rounded-md transition-all ${
                theme === 'dark'
                  ? 'bg-[#2D3748] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Divider */}
          <div className={`h-6 w-px ${theme === 'dark' ? 'bg-[#2D3748]' : 'bg-[#E5E7EB]'}`} />

          {/* User Avatar */}
          <button
            className={`
              w-8 h-8 rounded-full flex items-center justify-center
              bg-gradient-to-br from-[#EC4899] via-[#8B5CF6] to-[#A855F7]
              hover:scale-110 active:scale-95
              transition-all duration-200
              ring-2 ring-offset-2
              ${theme === 'dark' 
                ? 'ring-[#1A1F2E] ring-offset-[#0F1419]' 
                : 'ring-white ring-offset-[#F8F9FA]'
              }
            `}
          >
            <User className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Import Source Modal */}
      <ImportSourceModal isOpen={importModalOpen} onClose={() => setImportModalOpen(false)} />
    </header>
  );
}