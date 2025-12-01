import { useRef } from 'react';
import { ValidationBadge } from './ValidationBadge';

interface RadioButtonPreviewProps {
  selectedState: 'default' | 'hover' | 'focus' | 'selected' | 'disabled';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function RadioButtonPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: RadioButtonPreviewProps) {
  const validation = {
    label: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    radio: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    },
    target: {
      ratio: '44×44px',
      status: 'pass' as const
    }
  };

  const isSelected = selectedState === 'selected';

  return (
    <div className="relative">
      {hoveredArea === 'label' && (
        <ValidationBadge
          position="right"
          label="Label Contrast"
          ratio={validation.label.ratio}
          status={validation.label.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="radio-label"
        />
      )}

      {hoveredArea === 'radio' && (
        <ValidationBadge
          position="left"
          label="Radio Contrast"
          ratio={validation.radio.ratio}
          status={validation.radio.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="radio-circle"
        />
      )}

      {hoveredArea === 'target' && (
        <ValidationBadge
          position="bottom"
          label="Target Size"
          ratio={validation.target.ratio}
          status={validation.target.status}
          requirement="WCAG 2.5.5: Min 44×44px"
          targetId="radio-target"
        />
      )}

      <div className="space-y-3">
        {['Option 1', 'Option 2', 'Option 3'].map((option, index) => (
          <div key={option} className="flex items-center gap-3 relative">
            <div className="relative">
              <div
                id={index === 1 ? "radio-circle" : undefined}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                  selectedState === 'disabled'
                    ? theme === 'dark'
                      ? 'border-[#4B5563] bg-[#374151] opacity-60'
                      : 'border-[#D1D5DB] bg-[#F3F4F6] opacity-60'
                    : isSelected && index === 1
                      ? 'border-[#2563EB] bg-white'
                      : selectedState === 'hover' && index === 1
                        ? theme === 'dark'
                          ? 'border-[#6B7280] bg-[#374151]'
                          : 'border-[#9CA3AF] bg-[#F9FAFB]'
                        : selectedState === 'focus' && index === 1
                          ? 'border-[#2563EB] ring-4 ring-[#3B82F6] ring-opacity-20'
                          : theme === 'dark'
                            ? 'border-[#4B5563] bg-[#374151]'
                            : 'border-[#D1D5DB] bg-white'
                }`}
                onMouseEnter={() => index === 1 && setHoveredArea('radio')}
                onMouseLeave={() => setHoveredArea(null)}
              >
                {isSelected && index === 1 && (
                  <div className="w-3 h-3 rounded-full bg-[#2563EB]" />
                )}
              </div>

              {hoveredArea === 'radio' && index === 1 && (
                <div className="absolute inset-0 -m-1 border-2 border-[#3B82F6] rounded-full bg-[#3B82F6] bg-opacity-20 pointer-events-none" />
              )}

              {index === 1 && (
                <div
                  className="absolute inset-0 -m-2"
                  style={{ width: 44, height: 44, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                  onMouseEnter={() => setHoveredArea('target')}
                  onMouseLeave={() => setHoveredArea(null)}
                />
              )}

              {hoveredArea === 'target' && index === 1 && (
                <div 
                  className="absolute border-4 border-[#8B5CF6] rounded-full pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10"
                  style={{ width: 44, height: 44, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                />
              )}
            </div>

            <label
              id={index === 1 ? "radio-label" : undefined}
              className={`text-sm font-medium cursor-pointer relative select-none ${
                selectedState === 'disabled' ? 'opacity-60' : ''
              } ${theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'}`}
              onMouseEnter={() => index === 1 && setHoveredArea('label')}
              onMouseLeave={() => setHoveredArea(null)}
            >
              {option}
              {hoveredArea === 'label' && index === 1 && (
                <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
              )}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
