import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';

interface LinkPreviewProps {
  selectedState: 'default' | 'hover' | 'focus' | 'visited' | 'active';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function LinkPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: LinkPreviewProps) {
  const validation = {
    text: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    underline: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    },
    icon: {
      ratio: '16×16px',
      status: 'pass' as const
    },
    target: {
      ratio: '180×24px',
      status: 'pass' as const
    }
  };

  return (
    <div className="relative">
      {hoveredArea === 'text' && (
        <ValidationBadge
          position="top"
          label="Text Contrast"
          ratio={validation.text.ratio}
          status={validation.text.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="link-text"
        />
      )}

      {hoveredArea === 'underline' && (
        <ValidationBadge
          position="bottom"
          label="Underline Indicator"
          ratio={validation.underline.ratio}
          status={validation.underline.status}
          requirement="WCAG 1.4.1: Non-color indicator"
          targetId="link-underline"
        />
      )}

      {hoveredArea === 'icon' && (
        <ValidationBadge
          position="right"
          label="Icon Size"
          ratio={validation.icon.ratio}
          status={validation.icon.status}
          requirement="Min: 3:1"
          targetId="link-icon"
        />
      )}

      {hoveredArea === 'target' && (
        <ValidationBadge
          position="bottom"
          label="Target Size"
          ratio={validation.target.ratio}
          status={validation.target.status}
          requirement="WCAG 2.5.5: Min 24px height"
          targetId="link-target"
        />
      )}

      <div className="space-y-6">
        {/* Inline Link */}
        <div>
          <p className={`text-sm ${theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'}`}>
            Read our{' '}
            <a
              href="#"
              id="link-text"
              className={`relative font-medium transition-colors ${
                selectedState === 'visited'
                  ? theme === 'dark'
                    ? 'text-[#A78BFA]'
                    : 'text-[#7C3AED]'
                  : selectedState === 'active'
                    ? theme === 'dark'
                      ? 'text-[#1E40AF]'
                      : 'text-[#1E3A8A]'
                    : selectedState === 'hover'
                      ? theme === 'dark'
                        ? 'text-[#60A5FA]'
                        : 'text-[#1E40AF]'
                      : selectedState === 'focus'
                        ? 'text-[#2563EB] ring-2 ring-[#3B82F6] ring-opacity-50 rounded px-1 -mx-1'
                        : theme === 'dark'
                          ? 'text-[#3B82F6]'
                          : 'text-[#2563EB]'
              } ${
                selectedState === 'hover' || selectedState === 'default' ? 'underline' : ''
              } decoration-2 underline-offset-2`}
              onMouseEnter={() => setHoveredArea('text')}
              onMouseLeave={() => setHoveredArea(null)}
            >
              privacy policy
              {hoveredArea === 'text' && (
                <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#3B82F6] rounded bg-[#3B82F6] bg-opacity-20 pointer-events-none" />
              )}
            </a>
            {' '}for more information.
          </p>
        </div>

        {/* Standalone Link with Icon */}
        <div className="relative inline-block">
          <a
            href="#"
            className={`inline-flex items-center gap-2 font-medium text-sm transition-colors group ${
              selectedState === 'visited'
                ? theme === 'dark'
                  ? 'text-[#A78BFA]'
                  : 'text-[#7C3AED]'
                : selectedState === 'active'
                  ? theme === 'dark'
                    ? 'text-[#1E40AF]'
                    : 'text-[#1E3A8A]'
                  : selectedState === 'hover'
                    ? theme === 'dark'
                      ? 'text-[#60A5FA]'
                      : 'text-[#1E40AF]'
                    : selectedState === 'focus'
                      ? 'text-[#2563EB] ring-2 ring-[#3B82F6] ring-opacity-50 rounded px-2 py-1 -mx-2 -my-1'
                      : theme === 'dark'
                        ? 'text-[#3B82F6]'
                        : 'text-[#2563EB]'
            }`}
            onMouseEnter={() => setHoveredArea('target')}
            onMouseLeave={() => setHoveredArea(null)}
          >
            <span
              className={`relative ${
                selectedState === 'hover' || selectedState === 'default' ? 'underline' : ''
              } decoration-2 underline-offset-2`}
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('underline');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            >
              Visit our documentation
              {hoveredArea === 'underline' && (
                <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#EC4899] rounded bg-[#EC4899] bg-opacity-20 pointer-events-none" />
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
              <ExternalLink id="link-icon" className="w-4 h-4" />
              {hoveredArea === 'icon' && (
                <div className="absolute inset-0 -m-1 border-2 border-[#F59E0B] rounded bg-[#F59E0B] bg-opacity-20 pointer-events-none" />
              )}
            </div>
          </a>

          {hoveredArea === 'target' && (
            <div className="absolute inset-0 -inset-x-2 border-4 border-[#8B5CF6] rounded pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10" />
          )}
        </div>
      </div>
    </div>
  );
}
