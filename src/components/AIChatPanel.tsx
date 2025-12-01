import { Bot, User, Sparkles, Wand2, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  actions?: ChatAction[];
}

interface ChatAction {
  id: string;
  label: string;
  type: 'autofix' | 'suggest' | 'explain';
  icon?: React.ReactNode;
}

interface AIChatPanelProps {
  messages: ChatMessage[];
  onActionClick?: (actionId: string, messageId: string) => void;
}

export function AIChatPanel({ messages, onActionClick }: AIChatPanelProps) {
  const { theme } = useApp();

  return (
    <aside
      className={`
        fixed right-0 top-0 bottom-0 w-[480px] z-40
        ${theme === 'dark'
          ? 'bg-[#111827]/95 border-l border-[#1F2937]'
          : 'bg-white/95 border-l border-[#E5E7EB]'
        }
        backdrop-blur-xl
        flex flex-col
      `}
    >
      {/* Header */}
      <div className="p-6 border-b border-[#374151]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A855F7] flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                Ally Audit
              </h2>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
                <p className="text-xs text-[#10B981]">
                  Online
                </p>
              </div>
            </div>
          </div>

          {/* Model Badge */}
          <div className="flex items-center gap-1 px-2 py-1 bg-[#8B5CF6]/10 rounded-md">
            <Sparkles className="w-3 h-3 text-[#8B5CF6]" />
            <span className="text-[10px] text-[#8B5CF6] font-mono font-medium">GPT-4o</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div className={`
              w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
              ${message.role === 'user'
                ? 'bg-[#3B82F6]'
                : 'bg-gradient-to-br from-[#8B5CF6] to-[#A855F7]'
              }
            `}>
              {message.role === 'user' ? (
                <User className="w-4 h-4 text-white" />
              ) : (
                <Bot className="w-4 h-4 text-white" />
              )}
            </div>

            {/* Message Bubble */}
            <div className={`flex-1 ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div
                className={`
                  px-4 py-3 rounded-2xl max-w-md
                  ${message.role === 'user'
                    ? 'bg-[#3B82F6] text-white rounded-br-sm'
                    : theme === 'dark'
                      ? 'bg-[#1F2937] border border-[#374151] rounded-bl-sm'
                      : 'bg-[#F3F4F6] border border-[#E5E7EB] rounded-bl-sm'
                  }
                `}
              >
                <p className={`text-sm leading-relaxed ${
                  message.role === 'user' 
                    ? 'text-white' 
                    : theme === 'dark' 
                      ? 'text-[#D1D5DB]' 
                      : 'text-[#111827]'
                }`}>
                  {message.content}
                </p>

                {/* Action Buttons - Only for Assistant Messages */}
                {message.role === 'assistant' && message.actions && (
                  <div className="mt-3 space-y-2">
                    {message.actions.map((action) => (
                      <button
                        key={action.id}
                        onClick={() => onActionClick?.(action.id, message.id)}
                        className={`
                          w-full px-3 py-2 rounded-lg
                          flex items-center gap-2
                          transition-all
                          ${action.type === 'autofix'
                            ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white hover:shadow-lg hover:shadow-[#10B981]/50'
                            : action.type === 'suggest'
                              ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white hover:shadow-lg hover:shadow-[#F59E0B]/50'
                              : theme === 'dark'
                                ? 'bg-[#374151] text-[#D1D5DB] hover:bg-[#4B5563]'
                                : 'bg-white text-[#111827] hover:bg-[#F9FAFB] border border-[#E5E7EB]'
                          }
                        `}
                      >
                        {action.type === 'autofix' && <Wand2 className="w-4 h-4" />}
                        {action.type === 'suggest' && <Sparkles className="w-4 h-4" />}
                        <span className="text-sm font-medium">{action.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Message Footer */}
              <div className="flex items-center gap-2 px-1">
                <span className={`text-xs ${theme === 'dark' ? 'text-[#6B7280]' : 'text-[#9CA3AF]'}`}>
                  {message.timestamp}
                </span>
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-1">
                    <button className={`p-1 rounded hover:bg-[#374151] transition-colors ${theme === 'dark' ? 'text-[#6B7280] hover:text-white' : 'text-[#9CA3AF] hover:text-[#111827]'}`} title="Helpful">
                      <ThumbsUp className="w-3 h-3" />
                    </button>
                    <button className={`p-1 rounded hover:bg-[#374151] transition-colors ${theme === 'dark' ? 'text-[#6B7280] hover:text-white' : 'text-[#9CA3AF] hover:text-[#111827]'}`} title="Not Helpful">
                      <ThumbsDown className="w-3 h-3" />
                    </button>
                    <button className={`p-1 rounded hover:bg-[#374151] transition-colors ${theme === 'dark' ? 'text-[#6B7280] hover:text-white' : 'text-[#9CA3AF] hover:text-[#111827]'}`} title="Copy">
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Typing Indicator (Optional) */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#8B5CF6]/10 rounded-lg border border-[#8B5CF6]/20">
          <Bot className="w-4 h-4 text-[#8B5CF6]" />
          <span className="text-xs text-[#8B5CF6] font-medium">
            Ally is analyzing your component...
          </span>
          <div className="flex gap-1 ml-auto">
            <div className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    </aside>
  );
}