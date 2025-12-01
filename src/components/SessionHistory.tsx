import { Clock, Sparkles, MessageSquare } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface SessionItem {
  id: string;
  query: string;
  timestamp: string;
  status: 'resolved' | 'pending' | 'active';
}

interface SessionHistoryProps {
  onSelectSession?: (sessionId: string) => void;
}

export function SessionHistory({ onSelectSession }: SessionHistoryProps) {
  const { theme } = useApp();

  // Mock session data
  const sessions: SessionItem[] = [
    { id: '1', query: 'Fixing contrast on hover...', timestamp: '2 min ago', status: 'active' },
    { id: '2', query: 'Mobile touch target analysis...', timestamp: '15 min ago', status: 'resolved' },
    { id: '3', query: 'Generating ARIA labels...', timestamp: '1 hour ago', status: 'resolved' },
    { id: '4', query: 'Color blindness simulation...', timestamp: '2 hours ago', status: 'resolved' },
    { id: '5', query: 'Focus state keyboard nav...', timestamp: '3 hours ago', status: 'resolved' },
  ];

  return (
    <aside
      className={`
        fixed left-0 top-0 bottom-0 w-80 z-40
        ${theme === 'dark'
          ? 'bg-[#111827]/95 border-r border-[#1F2937]'
          : 'bg-white/95 border-r border-[#E5E7EB]'
        }
        backdrop-blur-xl
        flex flex-col
      `}
    >
      {/* Header */}
      <div className="p-6 border-b border-[#374151]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A855F7] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              Ally Sessions
            </h2>
            <p className="text-xs text-[#8B5CF6]">
              AI-Powered Analysis
            </p>
          </div>
        </div>
      </div>

      {/* Session History List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-3 px-2">
          <h3 className={`text-xs font-semibold uppercase tracking-wide ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
            Recent Sessions
          </h3>
          <Clock className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-[#6B7280]' : 'text-[#9CA3AF]'}`} />
        </div>

        <div className="space-y-2">
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession?.(session.id)}
              className={`
                w-full p-3 rounded-lg text-left transition-all
                ${session.status === 'active'
                  ? 'bg-gradient-to-r from-[#8B5CF6]/20 to-[#A855F7]/20 border-2 border-[#8B5CF6]/50'
                  : theme === 'dark'
                    ? 'bg-[#1F2937] hover:bg-[#374151] border border-[#374151]'
                    : 'bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB]'
                }
              `}
            >
              {/* Query Text */}
              <div className="flex items-start gap-2 mb-2">
                <MessageSquare className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                  session.status === 'active' 
                    ? 'text-[#8B5CF6]' 
                    : theme === 'dark' 
                      ? 'text-[#6B7280]' 
                      : 'text-[#9CA3AF]'
                }`} />
                <span className={`text-sm ${
                  session.status === 'active'
                    ? 'text-[#8B5CF6] font-medium'
                    : theme === 'dark'
                      ? 'text-[#D1D5DB]'
                      : 'text-[#111827]'
                }`}>
                  {session.query}
                </span>
              </div>

              {/* Timestamp & Status */}
              <div className="flex items-center justify-between">
                <span className={`text-xs ${theme === 'dark' ? 'text-[#6B7280]' : 'text-[#9CA3AF]'}`}>
                  {session.timestamp}
                </span>
                {session.status === 'active' && (
                  <span className="px-2 py-0.5 bg-[#8B5CF6] text-white text-[10px] font-medium rounded-full">
                    Active
                  </span>
                )}
                {session.status === 'resolved' && (
                  <span className={`text-xs ${theme === 'dark' ? 'text-[#10B981]' : 'text-[#059669]'}`}>
                    ✓ Resolved
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* New Session Button */}
      <div className="p-4 border-t border-[#374151]">
        <button className="w-full px-4 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-[#8B5CF6]/50 transition-all flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          New Analysis Session
        </button>
      </div>
    </aside>
  );
}