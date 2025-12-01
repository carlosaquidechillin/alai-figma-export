import { useRef } from 'react';
import { ValidationBadge } from './ValidationBadge';

interface ToggleSwitchPreviewProps {
  selectedState: 'off' | 'on' | 'hover' | 'focus' | 'disabled';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function ToggleSwitchPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: ToggleSwitchPreviewProps) {
  const validation = {
    label: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    track: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    },
    thumb: {
      ratio: conformanceLevel === 'aaa' ? '4.5:1' : '3.1:1',
      status: 'pass' as const
    },
    target: {
      ratio: '60×44px',
      status: 'pass' as const
    }
  };

  const isOn = selectedState === 'on';

  return (
    <div className="relative">
      {hoveredArea === 'label' && (
        <ValidationBadge
          position="right"
          label="Label Contrast"
          ratio={validation.label.ratio}
          status={validation.label.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="toggle-label"
        />
      )}

      {hoveredArea === 'track' && (
        <ValidationBadge
          position="top"
          label="Track Contrast"
          ratio={validation.track.ratio}
          status={validation.track.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="toggle-track"
        />
      )}

      {hoveredArea === 'thumb' && (
        <ValidationBadge
          position="bottom"
          label="Thumb Contrast"
          ratio={validation.thumb.ratio}
          status={validation.thumb.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="toggle-thumb"
        />
      )}

      {hoveredArea === 'target' && (
        <ValidationBadge
          position="bottom"
          label="Target Size"
          ratio={validation.target.ratio}
          status={validation.target.status}
          requirement="WCAG 2.5.5: Min 44×44px"
          targetId="toggle-target"
        />
      )}

      <div className="flex items-center gap-4 relative">
        {/* Toggle Switch */}
        <div className="relative">
          <div
            id="toggle-track"
            className={`w-14 h-8 rounded-full transition-all cursor-pointer flex items-center px-1 ${
              selectedState === 'disabled'
                ? theme === 'dark'
                  ? 'bg-[#374151] opacity-60'
                  : 'bg-[#E5E7EB] opacity-60'
                : isOn
                  ? 'bg-[#2563EB]'
                  : selectedState === 'hover'
                    ? theme === 'dark'
                      ? 'bg-[#4B5563]'
                      : 'bg-[#D1D5DB]'
                    : selectedState === 'focus'
                      ? `${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#D1D5DB]'} ring-4 ring-[#3B82F6] ring-opacity-20`
                      : theme === 'dark'
                        ? 'bg-[#374151]'
                        : 'bg-[#D1D5DB]'
            }`}
            onMouseEnter={() => setHoveredArea('track')}
            onMouseLeave={() => setHoveredArea(null)}
          >
            <div
              id="toggle-thumb"
              className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                isOn ? 'translate-x-6' : 'translate-x-0'
              }`}
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('thumb');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            />
          </div>

          {hoveredArea === 'track' && (
            <div className="absolute inset-0 border-2 border-[#EC4899] rounded-full bg-[#EC4899] bg-opacity-20 pointer-events-none z-10" />
          )}

          {hoveredArea === 'thumb' && (
            <div 
              className="absolute w-6 h-6 border-2 border-[#F59E0B] rounded-full bg-[#F59E0B] bg-opacity-20 pointer-events-none z-10"
              style={{ 
                left: isOn ? 'calc(100% - 32px)' : '4px',
                top: '4px'
              }}
            />
          )}

          {/* Target area */}
          <div
            className="absolute inset-0"
            style={{ width: 60, height: 44, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
            onMouseEnter={() => setHoveredArea('target')}
            onMouseLeave={() => setHoveredArea(null)}
          />

          {hoveredArea === 'target' && (
            <div 
              className="absolute border-4 border-[#8B5CF6] rounded-full pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10"
              style={{ width: 60, height: 44, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
            />
          )}
        </div>

        {/* Label */}
        <label
          id="toggle-label"
          className={`text-sm font-medium cursor-pointer relative select-none ${
            selectedState === 'disabled' ? 'opacity-60' : ''
          } ${theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'}`}
          onMouseEnter={() => setHoveredArea('label')}
          onMouseLeave={() => setHoveredArea(null)}
        >
          Enable notifications
          {hoveredArea === 'label' && (
            <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
          )}
        </label>
      </div>
    </div>
  );
}
