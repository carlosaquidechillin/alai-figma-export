import { useRef } from 'react';
import { ValidationBadge } from './ValidationBadge';

interface BadgePreviewProps {
  selectedState: 'default' | 'primary' | 'success' | 'warning' | 'error';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function BadgePreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: BadgePreviewProps) {
  const validation = {
    text: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '4.8:1',
      status: 'pass' as const
    },
    background: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    }
  };

  const badgeConfig = {
    default: {
      text: theme === 'dark' ? '#D1D5DB' : '#374151',
      bg: theme === 'dark' ? '#374151' : '#F3F4F6',
      border: theme === 'dark' ? '#4B5563' : '#E5E7EB'
    },
    primary: {
      text: '#FFFFFF',
      bg: '#2563EB',
      border: '#1E40AF'
    },
    success: {
      text: '#065F46',
      bg: '#D1FAE5',
      border: '#10B981'
    },
    warning: {
      text: '#78350F',
      bg: '#FEF3C7',
      border: '#F59E0B'
    },
    error: {
      text: '#7F1D1D',
      bg: '#FEE2E2',
      border: '#EF4444'
    }
  };

  const config = badgeConfig[selectedState];

  return (
    <div className="relative">
      {hoveredArea === 'text' && (
        <ValidationBadge
          position="top"
          label="Text Contrast"
          ratio={validation.text.ratio}
          status={validation.text.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="badge-text"
        />
      )}

      {hoveredArea === 'background' && (
        <ValidationBadge
          position="bottom"
          label="Background Contrast"
          ratio={validation.background.ratio}
          status={validation.background.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="badge-bg"
        />
      )}

      <div className="flex flex-wrap gap-3">
        {/* Small Badge */}
        <div className="relative inline-block">
          <span
            id="badge-bg"
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
            style={{
              color: config.text,
              backgroundColor: config.bg,
              borderColor: config.border
            }}
            onMouseEnter={() => setHoveredArea('background')}
            onMouseLeave={() => setHoveredArea(null)}
          >
            <span
              id="badge-text"
              className="relative"
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('text');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            >
              Badge
              {hoveredArea === 'text' && (
                <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
              )}
            </span>
          </span>

          {hoveredArea === 'background' && (
            <div className="absolute inset-0 border-4 rounded-full pointer-events-none z-10 bg-opacity-10"
              style={{ borderColor: config.border }}
            />
          )}
        </div>

        {/* Medium Badge */}
        <span
          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border"
          style={{
            color: config.text,
            backgroundColor: config.bg,
            borderColor: config.border
          }}
        >
          Medium
        </span>

        {/* Badge with Dot */}
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border"
          style={{
            color: config.text,
            backgroundColor: config.bg,
            borderColor: config.border
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: config.text }}
          />
          With Dot
        </span>
      </div>
    </div>
  );
}
