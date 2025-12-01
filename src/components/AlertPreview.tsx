import { useRef } from 'react';
import { Info, AlertTriangle, CheckCircle2, XCircle, X } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';

interface AlertPreviewProps {
  selectedState: 'info' | 'success' | 'warning' | 'error';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function AlertPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: AlertPreviewProps) {
  const validation = {
    icon: {
      ratio: '20×20px',
      status: 'pass' as const
    },
    title: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    text: {
      ratio: conformanceLevel === 'aaa' ? '7.0:1' : '4.8:1',
      status: 'pass' as const
    },
    background: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    }
  };

  const alertConfig = {
    info: {
      icon: Info,
      color: '#3B82F6',
      bgLight: '#EFF6FF',
      bgDark: '#1E3A8A',
      borderLight: '#BFDBFE',
      borderDark: '#1E40AF'
    },
    success: {
      icon: CheckCircle2,
      color: '#10B981',
      bgLight: '#ECFDF5',
      bgDark: '#065F46',
      borderLight: '#A7F3D0',
      borderDark: '#059669'
    },
    warning: {
      icon: AlertTriangle,
      color: '#F59E0B',
      bgLight: '#FFFBEB',
      bgDark: '#78350F',
      borderLight: '#FDE68A',
      borderDark: '#D97706'
    },
    error: {
      icon: XCircle,
      color: '#EF4444',
      bgLight: '#FEF2F2',
      bgDark: '#7F1D1D',
      borderLight: '#FECACA',
      borderDark: '#DC2626'
    }
  };

  // Ensure we have a valid state, default to 'info' if invalid
  const validState = alertConfig[selectedState] ? selectedState : 'info';
  const config = alertConfig[validState];
  const Icon = config.icon;

  return (
    <div className="relative w-[480px]">
      {hoveredArea === 'icon' && (
        <ValidationBadge
          position="left"
          label="Icon Size"
          ratio={validation.icon.ratio}
          status={validation.icon.status}
          requirement="WCAG 1.4.11: Min 3:1"
          targetId="alert-icon"
        />
      )}

      {hoveredArea === 'title' && (
        <ValidationBadge
          position="top"
          label="Title Contrast"
          ratio={validation.title.ratio}
          status={validation.title.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="alert-title"
        />
      )}

      {hoveredArea === 'text' && (
        <ValidationBadge
          position="right"
          label="Text Contrast"
          ratio={validation.text.ratio}
          status={validation.text.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="alert-text"
        />
      )}

      {hoveredArea === 'background' && (
        <ValidationBadge
          position="bottom"
          label="Background Contrast"
          ratio={validation.background.ratio}
          status={validation.background.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="alert-bg"
        />
      )}

      <div
        id="alert-bg"
        role="alert"
        className={`relative rounded-lg border-2 p-4 flex gap-3`}
        style={{
          backgroundColor: theme === 'dark' ? config.bgDark : config.bgLight,
          borderColor: theme === 'dark' ? config.borderDark : config.borderLight
        }}
        onMouseEnter={() => setHoveredArea('background')}
        onMouseLeave={() => setHoveredArea(null)}
      >
        {/* Icon */}
        <div
          className="relative flex-shrink-0"
          onMouseEnter={(e) => {
            e.stopPropagation();
            setHoveredArea('icon');
          }}
          onMouseLeave={() => setHoveredArea(null)}
        >
          <Icon
            id="alert-icon"
            className="w-5 h-5"
            style={{ color: config.color }}
          />
          {hoveredArea === 'icon' && (
            <div className="absolute inset-0 -m-1 border-2 rounded bg-opacity-20 pointer-events-none"
              style={{ borderColor: config.color, backgroundColor: config.color }}
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3
            id="alert-title"
            className={`font-medium text-sm mb-1 relative inline-block ${
              theme === 'dark' ? 'text-white' : 'text-[#111827]'
            }`}
            onMouseEnter={(e) => {
              e.stopPropagation();
              setHoveredArea('title');
            }}
            onMouseLeave={() => setHoveredArea(null)}
          >
            {selectedState === 'info' && 'Information'}
            {selectedState === 'success' && 'Success'}
            {selectedState === 'warning' && 'Warning'}
            {selectedState === 'error' && 'Error'}
            {hoveredArea === 'title' && (
              <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
            )}
          </h3>
          
          <p
            id="alert-text"
            className={`text-sm relative ${
              theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#6B7280]'
            }`}
            onMouseEnter={(e) => {
              e.stopPropagation();
              setHoveredArea('text');
            }}
            onMouseLeave={() => setHoveredArea(null)}
          >
            {selectedState === 'info' && 'This is an informational message for the user.'}
            {selectedState === 'success' && 'Your changes have been saved successfully.'}
            {selectedState === 'warning' && 'Please review your information before continuing.'}
            {selectedState === 'error' && 'An error occurred. Please try again.'}
            {hoveredArea === 'text' && (
              <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#3B82F6] rounded bg-[#3B82F6] bg-opacity-20 pointer-events-none" />
            )}
          </p>
        </div>

        {/* Close Button */}
        <button
          className={`flex-shrink-0 rounded p-1 transition-colors ${
            theme === 'dark'
              ? 'hover:bg-white hover:bg-opacity-10'
              : 'hover:bg-black hover:bg-opacity-5'
          }`}
          aria-label="Close alert"
        >
          <X className={`w-4 h-4 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
        </button>

        {hoveredArea === 'background' && (
          <div className="absolute inset-0 border-4 rounded-lg pointer-events-none z-10 bg-opacity-10"
            style={{ borderColor: config.color, backgroundColor: config.color }}
          />
        )}
      </div>
    </div>
  );
}