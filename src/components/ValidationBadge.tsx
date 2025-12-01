import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ValidationBadgeProps {
  position: 'top' | 'bottom' | 'left' | 'right';
  label: string;
  ratio: string;
  status: 'pass' | 'warning' | 'fail';
  requirement: string;
  targetId: string;
}

export function ValidationBadge({
  position,
  label,
  ratio,
  status,
  requirement
}: ValidationBadgeProps) {
  const { theme } = useApp();

  const positionClasses = {
    top: '-top-48 left-1/2 -translate-x-1/2',
    bottom: '-bottom-48 left-1/2 -translate-x-1/2',
    left: 'left-0 top-1/2 -translate-y-1/2 -translate-x-[calc(100%+48px)]',
    right: 'right-0 top-1/2 -translate-y-1/2 translate-x-[calc(100%+48px)]'
  };

  const connectorClasses = {
    top: 'top-full left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-t',
    left: 'left-full top-1/2 -translate-y-1/2 h-px w-12 bg-gradient-to-r',
    right: 'right-full top-1/2 -translate-y-1/2 h-px w-12 bg-gradient-to-l'
  };

  const statusConfig = {
    pass: {
      icon: CheckCircle2,
      color: 'text-[#10B981]',
      bg: 'bg-[#D1FAE5]',
      border: 'border-[#10B981]',
      glow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]'
    },
    warning: {
      icon: AlertCircle,
      color: 'text-[#F59E0B]',
      bg: 'bg-[#FEF3C7]',
      border: 'border-[#F59E0B]',
      glow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]'
    },
    fail: {
      icon: AlertCircle,
      color: 'text-[#EF4444]',
      bg: 'bg-[#FEE2E2]',
      border: 'border-[#EF4444]',
      glow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]'
    }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  const gradientColor = theme === 'dark' ? 'from-[#8B5CF6] to-transparent' : 'from-[#A855F7] to-transparent';

  return (
    <div
      className={`absolute ${positionClasses[position]} z-50 pointer-events-none`}
    >
      {/* Connection Line */}
      <div className={`absolute ${connectorClasses[position]} ${gradientColor}`} />

      {/* Badge */}
      <div
        className={`relative ${
          theme === 'dark' 
            ? 'bg-[#1A1F2E]/95 border-[#8B5CF6]' 
            : 'bg-white/95 border-[#A855F7]'
        } rounded-xl shadow-sm border-2 transition-all backdrop-blur-xl ${config.glow}`}
        style={{ minWidth: '280px', maxWidth: '320px' }}
      >
        {/* Main Content */}
        <div className="px-3 py-2.5 flex items-center gap-2.5">
          <div className={`${config.bg} p-1.5 rounded-full flex-shrink-0`}>
            <Icon className={`w-3.5 h-3.5 ${config.color}`} />
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-[11px] font-medium ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'} uppercase tracking-wide`}>
              {label}
            </p>
            <p className={`text-[14px] font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              {ratio}
            </p>
          </div>
        </div>

        {/* Expanded Requirement - Always visible */}
        <div className={`${
          theme === 'dark' 
            ? 'border-[#2D3748] bg-[#0F1419]' 
            : 'border-[#E5E7EB] bg-[#F9FAFB]'
        } border-t px-3 py-2.5`}>
          <div className="flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-[#8B5CF6] mt-0.5 flex-shrink-0" />
            <p className={`text-[11px] leading-relaxed ${
              theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'
            }`}>
              {requirement}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}