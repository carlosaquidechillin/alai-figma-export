import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';

interface DropdownPreviewProps {
  selectedState: 'default' | 'hover' | 'focus' | 'open' | 'disabled';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function DropdownPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: DropdownPreviewProps) {
  const validation = {
    label: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    text: {
      ratio: conformanceLevel === 'aaa' ? '7.8:1' : '5.5:1',
      status: 'pass' as const
    },
    icon: {
      ratio: '20×20px',
      status: 'pass' as const
    },
    target: {
      ratio: '280×44px',
      status: 'pass' as const
    }
  };

  return (
    <div className="relative w-[280px]">
      {hoveredArea === 'label' && (
        <ValidationBadge
          position="top"
          label="Label Contrast"
          ratio={validation.label.ratio}
          status={validation.label.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="dropdown-label"
        />
      )}

      {hoveredArea === 'text' && (
        <ValidationBadge
          position="right"
          label="Text Contrast"
          ratio={validation.text.ratio}
          status={validation.text.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="dropdown-text"
        />
      )}

      {hoveredArea === 'icon' && (
        <ValidationBadge
          position="right"
          label="Icon Size"
          ratio={validation.icon.ratio}
          status={validation.icon.status}
          requirement="Min: 3:1"
          targetId="dropdown-icon"
        />
      )}

      {hoveredArea === 'target' && (
        <ValidationBadge
          position="bottom"
          label="Target Size"
          ratio={validation.target.ratio}
          status={validation.target.status}
          requirement="WCAG 2.5.5: Min 44×44px"
          targetId="dropdown-target"
        />
      )}

      <div className="space-y-2">
        {/* Label */}
        <label
          id="dropdown-label"
          className={`text-sm font-medium block relative ${
            theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'
          }`}
          onMouseEnter={() => setHoveredArea('label')}
          onMouseLeave={() => setHoveredArea(null)}
        >
          Select country
          {hoveredArea === 'label' && (
            <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
          )}
        </label>

        {/* Dropdown */}
        <div className="relative">
          <button
            className={`w-full px-4 py-3 rounded-lg text-sm flex items-center justify-between transition-all border-2 ${
              selectedState === 'disabled'
                ? theme === 'dark'
                  ? 'bg-[#374151] border-[#4B5563] text-[#6B7280] opacity-60'
                  : 'bg-[#F3F4F6] border-[#D1D5DB] text-[#9CA3AF] opacity-60'
                : selectedState === 'open' || selectedState === 'focus'
                  ? theme === 'dark'
                    ? 'bg-[#374151] border-[#3B82F6] text-white ring-4 ring-[#3B82F6] ring-opacity-20'
                    : 'bg-white border-[#3B82F6] text-[#111827] ring-4 ring-[#3B82F6] ring-opacity-20'
                  : selectedState === 'hover'
                    ? theme === 'dark'
                      ? 'bg-[#374151] border-[#6B7280] text-white'
                      : 'bg-white border-[#9CA3AF] text-[#111827]'
                    : theme === 'dark'
                      ? 'bg-[#374151] border-[#4B5563] text-white'
                      : 'bg-white border-[#D1D5DB] text-[#111827]'
            }`}
            onMouseEnter={() => setHoveredArea('target')}
            onMouseLeave={() => setHoveredArea(null)}
          >
            <span
              id="dropdown-text"
              className="relative"
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('text');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            >
              United States
              {hoveredArea === 'text' && (
                <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#3B82F6] rounded bg-[#3B82F6] bg-opacity-20 pointer-events-none" />
              )}
            </span>
            
            <div
              className="relative"
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('icon');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            >
              <ChevronDown
                id="dropdown-icon"
                className={`w-5 h-5 transition-transform ${
                  selectedState === 'open' ? 'rotate-180' : ''
                } ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}
              />
              {hoveredArea === 'icon' && (
                <div className="absolute inset-0 -m-1 border-2 border-[#F59E0B] rounded bg-[#F59E0B] bg-opacity-20 pointer-events-none" />
              )}
            </div>
          </button>

          {hoveredArea === 'target' && (
            <div className="absolute inset-0 border-4 border-[#8B5CF6] rounded-lg pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10" />
          )}

          {/* Dropdown Menu */}
          {selectedState === 'open' && (
            <div className={`absolute top-full left-0 right-0 mt-2 ${
              theme === 'dark' ? 'bg-[#374151] border-[#4B5563]' : 'bg-white border-[#E5E7EB]'
            } border-2 rounded-lg shadow-lg overflow-hidden z-20`}>
              {['United States', 'Canada', 'Mexico', 'United Kingdom'].map((country) => (
                <button
                  key={country}
                  className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                    theme === 'dark'
                      ? 'text-white hover:bg-[#4B5563]'
                      : 'text-[#111827] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
