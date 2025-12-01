import { Clock, MessageSquare, Sparkles, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface HistorySession {
  id: string;
  title: string;
  timestamp: string;
  preview: string;
}

interface HistoryDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSession: (sessionId: string) => void;
}

export function HistoryDropdown({ isOpen, onClose, onSelectSession }: HistoryDropdownProps) {
  const { theme, language } = useApp();

  if (!isOpen) return null;

  const sessions: HistorySession[] = [
    {
      id: '1',
      title: language === 'en' ? 'Contrast Fix' : 'Corrección de Contraste',
      timestamp: language === 'en' ? '2m ago' : 'hace 2m',
      preview: language === 'en' 
        ? 'Button contrast ratio adjusted to 4.5:1...' 
        : 'Ratio de contraste del botón ajustado a 4.5:1...'
    },
    {
      id: '2',
      title: language === 'en' ? 'Mobile Check' : 'Revisión Móvil',
      timestamp: language === 'en' ? '1h ago' : 'hace 1h',
      preview: language === 'en'
        ? 'Reviewed touch target sizes for mobile...'
        : 'Revisión de tamaños de objetivos táctiles móviles...'
    },
    {
      id: '3',
      title: language === 'en' ? 'Form Accessibility' : 'Accesibilidad de Formularios',
      timestamp: language === 'en' ? '3h ago' : 'hace 3h',
      preview: language === 'en'
        ? 'Added ARIA labels and improved keyboard...'
        : 'Se agregaron etiquetas ARIA y se mejoró el teclado...'
    },
    {
      id: '4',
      title: language === 'en' ? 'Color Palette Review' : 'Revisión de Paleta de Colores',
      timestamp: language === 'en' ? '1d ago' : 'hace 1d',
      preview: language === 'en'
        ? 'All colors meet WCAG AA standards...'
        : 'Todos los colores cumplen con los estándares WCAG AA...'
    }
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-50"
        onClick={onClose}
      />

      {/* Dropdown Menu */}
      <div className={`
        absolute top-16 right-4 w-[380px] max-h-[500px] overflow-hidden
        rounded-2xl shadow-2xl z-50
        ${theme === 'dark'
          ? 'bg-[#1F2937]/95 backdrop-blur-xl border border-[#374151]'
          : 'bg-white/95 backdrop-blur-xl border border-[#E5E7EB]'
        }
      `}>
        {/* Header */}
        <div className={`
          flex items-center justify-between px-4 py-3 border-b
          ${theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'}
        `}>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#8B5CF6]" />
            <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              {language === 'en' ? 'Recent Sessions' : 'Sesiones Recientes'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className={`
              p-1 rounded-lg transition-colors
              ${theme === 'dark'
                ? 'hover:bg-[#374151] text-[#9CA3AF] hover:text-white'
                : 'hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]'
              }
            `}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sessions List */}
        <div className="overflow-y-auto max-h-[420px]">
          {sessions.map((session, index) => (
            <button
              key={session.id}
              onClick={() => {
                onSelectSession(session.id);
                onClose();
              }}
              className={`
                w-full text-left px-4 py-3 transition-all
                ${theme === 'dark'
                  ? 'hover:bg-[#374151]/50 border-[#374151]'
                  : 'hover:bg-[#F9FAFB] border-[#F3F4F6]'
                }
                ${index !== sessions.length - 1 ? 'border-b' : ''}
              `}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`
                  p-2 rounded-lg mt-0.5
                  ${theme === 'dark' ? 'bg-[#8B5CF6]/10' : 'bg-[#8B5CF6]/10'}
                `}>
                  <MessageSquare className="w-4 h-4 text-[#8B5CF6]" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`
                      font-medium text-sm truncate
                      ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}
                    `}>
                      {session.title}
                    </h4>
                    <span className={`
                      text-xs flex-shrink-0
                      ${theme === 'dark' ? 'text-[#6B7280]' : 'text-[#9CA3AF]'}
                    `}>
                      {session.timestamp}
                    </span>
                  </div>
                  <p className={`
                    text-xs leading-relaxed truncate
                    ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}
                  `}>
                    {session.preview}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className={`
          px-4 py-3 border-t
          ${theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'}
        `}>
          <button className={`
            w-full px-3 py-2 rounded-lg text-sm font-medium transition-all
            flex items-center justify-center gap-2
            ${theme === 'dark'
              ? 'bg-[#8B5CF6]/10 text-[#A78BFA] hover:bg-[#8B5CF6]/20'
              : 'bg-[#8B5CF6]/10 text-[#8B5CF6] hover:bg-[#8B5CF6]/20'
            }
          `}>
            <Sparkles className="w-4 h-4" />
            {language === 'en' ? 'New Session' : 'Nueva Sesión'}
          </button>
        </div>
      </div>
    </>
  );
}
