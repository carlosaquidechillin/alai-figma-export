import { useRef } from 'react';
import { Check } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';

interface CheckboxPreviewProps {
  selectedState: 'default' | 'hover' | 'focus' | 'checked' | 'disabled';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function CheckboxPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: CheckboxPreviewProps) {
  const labelRef = useRef<HTMLLabelElement>(null);
  const checkboxRef = useRef<HTMLDivElement>(null);

  const validation = {
    label: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    checkbox: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    },
    target: {
      ratio: '44×44px',
      status: 'pass' as const,
      width: 44,
      height: 44
    }
  };

  const isChecked = selectedState === 'checked';

  return (
    <div className="relative">
      {/* Label Badge */}
      {hoveredArea === 'label' && (
        <ValidationBadge
          position="right"
          label="Label Contrast"
          ratio={validation.label.ratio}
          status={validation.label.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="checkbox-label"
        />
      )}

      {/* Checkbox Badge */}
      {hoveredArea === 'checkbox' && (
        <ValidationBadge
          position="left"
          label="Checkbox Contrast"
          ratio={validation.checkbox.ratio}
          status={validation.checkbox.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="checkbox-box"
        />
      )}

      {/* Target Size Badge */}
      {hoveredArea === 'target' && (
        <ValidationBadge
          position="bottom"
          label="Target Size"
          ratio={validation.target.ratio}
          status={validation.target.status}
          requirement="WCAG 2.5.5: Min 44×44px"
          targetId="checkbox-target"
        />
      )}

      <div className="flex items-center gap-3 relative">
        {/* Checkbox */}
        <div className="relative">
          <div
            ref={checkboxRef}
            id="checkbox-box"
            className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all cursor-pointer ${
              selectedState === 'disabled'
                ? theme === 'dark'
                  ? 'border-[#4B5563] bg-[#374151] opacity-60'
                  : 'border-[#D1D5DB] bg-[#F3F4F6] opacity-60'
                : isChecked
                  ? 'border-[#2563EB] bg-[#2563EB]'
                  : selectedState === 'hover'
                    ? theme === 'dark'
                      ? 'border-[#6B7280] bg-[#374151]'
                      : 'border-[#9CA3AF] bg-[#F9FAFB]'
                    : selectedState === 'focus'
                      ? 'border-[#2563EB] ring-4 ring-[#3B82F6] ring-opacity-20'
                      : theme === 'dark'
                        ? 'border-[#4B5563] bg-[#374151]'
                        : 'border-[#D1D5DB] bg-white'
            }`}
            onMouseEnter={() => setHoveredArea('checkbox')}
            onMouseLeave={() => setHoveredArea(null)}
          >
            {isChecked && (
              <Check className="w-4 h-4 text-white" strokeWidth={3} />
            )}
          </div>

          {hoveredArea === 'checkbox' && (
            <div className="absolute inset-0 -m-1 border-2 border-[#3B82F6] rounded bg-[#3B82F6] bg-opacity-20 pointer-events-none" />
          )}

          {/* Target area */}
          <div
            className="absolute inset-0 -m-2"
            style={{ width: 44, height: 44, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
            onMouseEnter={() => setHoveredArea('target')}
            onMouseLeave={() => setHoveredArea(null)}
          />

          {hoveredArea === 'target' && (
            <>
              <div 
                className="absolute border-4 border-[#8B5CF6] rounded pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10"
                style={{ width: 44, height: 44, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
              />
              {/* Measurements */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-12 w-px bg-[#8B5CF6] h-[calc(44px+32px)] z-20"
                style={{ top: '50%', transform: 'translate(-50%, -50%)' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-[#8B5CF6] text-white text-xs rounded whitespace-nowrap">
                  44px
                </div>
              </div>
            </>
          )}
        </div>

        {/* Label */}
        <label
          ref={labelRef}
          id="checkbox-label"
          className={`text-sm font-medium cursor-pointer relative select-none ${
            selectedState === 'disabled' ? 'opacity-60' : ''
          } ${theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'}`}
          onMouseEnter={() => setHoveredArea('label')}
          onMouseLeave={() => setHoveredArea(null)}
        >
          I agree to the terms and conditions
          {hoveredArea === 'label' && (
            <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
          )}
        </label>
      </div>
    </div>
  );
}
