import { useRef } from 'react';
import { MoreVertical } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';

interface CardPreviewProps {
  selectedState: 'default' | 'hover' | 'focus' | 'active';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
}

export function CardPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme
}: CardPreviewProps) {
  const validation = {
    title: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const
    },
    text: {
      ratio: conformanceLevel === 'aaa' ? '7.0:1' : '4.8:1',
      status: 'pass' as const
    },
    border: {
      ratio: conformanceLevel === 'aaa' ? '4.8:1' : '3.2:1',
      status: 'pass' as const
    },
    button: {
      ratio: '36×36px',
      status: 'pass' as const
    }
  };

  return (
    <div className="relative w-[320px]">
      {hoveredArea === 'title' && (
        <ValidationBadge
          position="top"
          label="Title Contrast"
          ratio={validation.title.ratio}
          status={validation.title.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="card-title"
        />
      )}

      {hoveredArea === 'text' && (
        <ValidationBadge
          position="right"
          label="Text Contrast"
          ratio={validation.text.ratio}
          status={validation.text.status}
          requirement={conformanceLevel === 'aaa' ? 'AAA: 7:1' : 'AA: 4.5:1'}
          targetId="card-text"
        />
      )}

      {hoveredArea === 'border' && (
        <ValidationBadge
          position="left"
          label="Border Contrast"
          ratio={validation.border.ratio}
          status={validation.border.status}
          requirement="WCAG 1.4.11: 3:1"
          targetId="card-border"
        />
      )}

      {hoveredArea === 'button' && (
        <ValidationBadge
          position="right"
          label="Button Target"
          ratio={validation.button.ratio}
          status={validation.button.status}
          requirement="WCAG 2.5.5: Min 44×44px"
          targetId="card-button"
        />
      )}

      <div
        id="card-border"
        className={`rounded-lg border-2 overflow-hidden transition-all ${
          selectedState === 'hover'
            ? 'shadow-lg scale-105'
            : selectedState === 'focus'
              ? 'ring-4 ring-[#3B82F6] ring-opacity-20'
              : selectedState === 'active'
                ? 'scale-98'
                : 'shadow-sm'
        } ${
          theme === 'dark'
            ? 'bg-[#1F2937] border-[#374151]'
            : 'bg-white border-[#E5E7EB]'
        }`}
        onMouseEnter={() => setHoveredArea('border')}
        onMouseLeave={() => setHoveredArea(null)}
      >
        {/* Card Image */}
        <div className={`h-40 ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'} flex items-center justify-center`}>
          <div className={`text-6xl ${theme === 'dark' ? 'text-[#4B5563]' : 'text-[#D1D5DB]'}`}>
            🖼️
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3
              id="card-title"
              className={`font-medium relative inline-block ${
                theme === 'dark' ? 'text-white' : 'text-[#111827]'
              }`}
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('title');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            >
              Card Title
              {hoveredArea === 'title' && (
                <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
              )}
            </h3>

            <button
              id="card-button"
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'hover:bg-[#374151] text-[#9CA3AF]'
                  : 'hover:bg-[#F3F4F6] text-[#6B7280]'
              }`}
              aria-label="More options"
              onMouseEnter={(e) => {
                e.stopPropagation();
                setHoveredArea('button');
              }}
              onMouseLeave={() => setHoveredArea(null)}
            >
              <MoreVertical className="w-5 h-5" />
              {hoveredArea === 'button' && (
                <div className="absolute inset-0 border-2 border-[#F59E0B] rounded-lg bg-[#F59E0B] bg-opacity-20 pointer-events-none" />
              )}
            </button>
          </div>

          <p
            id="card-text"
            className={`text-sm relative ${
              theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
            }`}
            onMouseEnter={(e) => {
              e.stopPropagation();
              setHoveredArea('text');
            }}
            onMouseLeave={() => setHoveredArea(null)}
          >
            This is a description of the card content. It provides additional context and information.
            {hoveredArea === 'text' && (
              <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#3B82F6] rounded bg-[#3B82F6] bg-opacity-20 pointer-events-none" />
            )}
          </p>
        </div>

        {hoveredArea === 'border' && (
          <div className="absolute inset-0 border-4 border-[#EC4899] rounded-lg pointer-events-none z-10 bg-[#EC4899] bg-opacity-10" />
        )}
      </div>
    </div>
  );
}
