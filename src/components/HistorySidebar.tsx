import { History, Clock, MessageSquare, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function HistorySidebar() {
  const { theme, language } = useApp();

  // Mock session history
  const sessions = [
    {
      id: '1',
      title: language === 'en' ? 'Button Contrast Analysis' : 'Análisis de Contraste de Botón',
      timestamp: '2 hours ago',
      messagesCount: 8
    },
    {
      id: '2',
      title: language === 'en' ? 'Form Input Review' : 'Revisión de Input de Formulario',
      timestamp: 'Yesterday',
      messagesCount: 12
    },
    {
      id: '3',
      title: language === 'en' ? 'Card Component Audit' : 'Auditoría de Componente Card',
      timestamp: '2 days ago',
      messagesCount: 5
    },
    {
      id: '4',
      title: language === 'en' ? 'Mobile Navigation Check' : 'Revisión de Navegación Móvil',
      timestamp: '3 days ago',
      messagesCount: 15
    },
    {
      id: '5',
      title: language === 'en' ? 'Color Palette Audit' : 'Auditoría de Paleta de Colores',
      timestamp: 'Last week',
      messagesCount: 7
    }
  ];

  return (
    <div className={`
      w-64 h-full flex-shrink-0
      ${theme === 'dark' 
        ? 'bg-[#1F2937] border-[#374151]' 
        : 'bg-white border-[#E5E7EB]'
      }
      border-r shadow-lg
      animate-in fade-in slide-in-from-left duration-300
    `}>
      {/* Header */}
      <div className={`
        px-4 py-4 border-b
        ${theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'}
      `}>
        <div className="flex items-center gap-2 mb-1">
          <div className="p-1.5 bg-gradient-to-br from-[#EC4899] to-[#8B5CF6] rounded-lg">
            <History className="w-4 h-4 text-white" />
          </div>
          <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
            {language === 'en' ? 'Session History' : 'Historial de Sesiones'}
          </h3>
        </div>
        <p className={`text-xs pl-8 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
          {language === 'en' ? 'Recent Ally conversations' : 'Conversaciones recientes de Ally'}
        </p>
      </div>

      {/* New Session Button */}
      <div className="p-4">
        <button className={`
          w-full px-4 py-3 rounded-lg font-medium text-sm
          bg-gradient-to-r from-[#EC4899] to-[#8B5CF6]
          text-white shadow-lg shadow-[#8B5CF6]/30
          hover:shadow-xl hover:shadow-[#8B5CF6]/40
          transition-all flex items-center justify-center gap-2
        `}>
          <Sparkles className="w-4 h-4" />
          {language === 'en' ? 'New Session' : 'Nueva Sesión'}
        </button>
      </div>

      {/* Sessions List */}
      <div className="overflow-y-auto h-[calc(100%-160px)] px-2">
        <div className={`text-xs font-medium px-3 py-2 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
          {language === 'en' ? 'TODAY' : 'HOY'}
        </div>
        {sessions.slice(0, 2).map((session) => (
          <button
            key={session.id}
            className={`
              w-full p-3 rounded-lg mb-2 text-left
              transition-all group
              ${theme === 'dark'
                ? 'hover:bg-[#374151] border-transparent hover:border-[#4B5563]'
                : 'hover:bg-[#F9FAFB] border-transparent hover:border-[#E5E7EB]'
              }
              border
            `}
          >
            <h4 className={`text-sm font-medium mb-2 line-clamp-2 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              {session.title}
            </h4>
            <div className="flex items-center gap-3 text-xs">
              <span className={`flex items-center gap-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                <Clock className="w-3 h-3" />
                {session.timestamp}
              </span>
              <span className={`flex items-center gap-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                <MessageSquare className="w-3 h-3" />
                {session.messagesCount}
              </span>
            </div>
          </button>
        ))}

        <div className={`text-xs font-medium px-3 py-2 mt-4 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
          {language === 'en' ? 'PREVIOUS' : 'ANTERIORES'}
        </div>
        {sessions.slice(2).map((session) => (
          <button
            key={session.id}
            className={`
              w-full p-3 rounded-lg mb-2 text-left
              transition-all
              ${theme === 'dark'
                ? 'hover:bg-[#374151] border-transparent hover:border-[#4B5563]'
                : 'hover:bg-[#F9FAFB] border-transparent hover:border-[#E5E7EB]'
              }
              border
            `}
          >
            <h4 className={`text-sm font-medium mb-2 line-clamp-2 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              {session.title}
            </h4>
            <div className="flex items-center gap-3 text-xs">
              <span className={`flex items-center gap-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                <Clock className="w-3 h-3" />
                {session.timestamp}
              </span>
              <span className={`flex items-center gap-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                <MessageSquare className="w-3 h-3" />
                {session.messagesCount}
              </span>
            </div>
          </button>
        ))}

        {/* Empty State Hint */}
        <div className={`
          mt-6 mx-2 p-4 rounded-lg border-2 border-dashed
          ${theme === 'dark'
            ? 'border-[#4B5563] bg-[#374151]/50'
            : 'border-[#E5E7EB] bg-[#F9FAFB]'
          }
        `}>
          <p className={`text-xs text-center ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
            {language === 'en'
              ? 'Your conversations with Ally will appear here'
              : 'Tus conversaciones con Ally aparecerán aquí'}
          </p>
        </div>
      </div>
    </div>
  );
}
