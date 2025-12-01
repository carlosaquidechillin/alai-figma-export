import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function FocusModeOverlay() {
  const { theme } = useApp();
  const [componentRect, setComponentRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const detectMainComponent = () => {
      // Find the main component preview area within #main-stage-canvas
      const canvas = document.querySelector('#main-stage-canvas');
      if (!canvas) return;

      // Look for the component preview containers (buttons, forms, etc.)
      const selectors = [
        '.button-preview-container',
        '.textfield-preview-container',
        '.checkbox-preview-container',
        '.radio-preview-container',
        '.toggle-preview-container',
        '.dropdown-preview-container',
        '.link-preview-container',
        '.alert-preview-container',
        '.badge-preview-container',
        '.card-preview-container',
        // Fallback: any focused element or first interactive container
        '[data-component-preview]'
      ];

      for (const selector of selectors) {
        const element = canvas.querySelector(selector);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            setComponentRect(rect);
            return;
          }
        }
      }

      // Fallback: Try to find the largest block-level element in the canvas
      const allElements = canvas.querySelectorAll('div, section, article');
      let largestElement: Element | null = null;
      let largestArea = 0;

      allElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const area = rect.width * rect.height;
        if (area > largestArea && area < window.innerWidth * window.innerHeight * 0.5) {
          largestArea = area;
          largestElement = el;
        }
      });

      if (largestElement) {
        setComponentRect(largestElement.getBoundingClientRect());
      }
    };

    detectMainComponent();

    // Re-detect on window resize or scroll
    const handleUpdate = () => detectMainComponent();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);

    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, []);

  if (!componentRect) {
    // Fallback: dim everything if component not found
    return (
      <div className="fixed inset-0 bg-black/60 pointer-events-none z-[40]" />
    );
  }

  // Add padding around the component for the spotlight effect
  const padding = 24;
  const spotlightRect = {
    left: componentRect.left - padding,
    top: componentRect.top - padding,
    width: componentRect.width + padding * 2,
    height: componentRect.height + padding * 2,
  };

  return (
    <>
      {/* Dark overlay with cutout for component */}
      <div className="fixed inset-0 pointer-events-none z-[40]">
        {/* SVG mask for precise cutout */}
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <mask id="focus-mask">
              {/* White = visible, Black = hidden */}
              <rect x="0" y="0" width="100%" height="100%" fill="white" />
              <rect
                x={spotlightRect.left}
                y={spotlightRect.top}
                width={spotlightRect.width}
                height={spotlightRect.height}
                rx="12"
                fill="black"
              />
            </mask>
          </defs>
          
          {/* Dark overlay with mask applied */}
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="rgba(0, 0, 0, 0.75)"
            mask="url(#focus-mask)"
          />
        </svg>

        {/* Glowing border around focused component */}
        <div
          className="absolute rounded-xl border-2 border-[#F59E0B] shadow-lg shadow-[#F59E0B]/50 animate-pulse"
          style={{
            left: `${spotlightRect.left}px`,
            top: `${spotlightRect.top}px`,
            width: `${spotlightRect.width}px`,
            height: `${spotlightRect.height}px`,
          }}
        />

        {/* Floating Badge - Explanation */}
        <div
          className="absolute"
          style={{
            left: `${spotlightRect.left}px`,
            top: `${spotlightRect.top - 60}px`,
          }}
        >
          <div
            className={`
              ${theme === 'dark'
                ? 'bg-[#F59E0B] text-white'
                : 'bg-[#F59E0B] text-white'
              }
              px-4 py-2.5 rounded-lg shadow-xl
              flex items-start gap-3 max-w-md
              border border-[#F59E0B]/20
            `}
            style={{
              boxShadow: '0 10px 40px -10px rgba(245, 158, 11, 0.5)',
            }}
          >
            <Eye className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <div className="font-semibold text-sm mb-0.5">
                Simulating User Focus Tool
              </div>
              <div className="text-xs opacity-90">
                Context removed. Is the label still self-explanatory?
              </div>
            </div>
          </div>
        </div>

        {/* Tech Badge - Bottom Right */}
        <div
          className="absolute"
          style={{
            left: `${spotlightRect.left + spotlightRect.width - 140}px`,
            top: `${spotlightRect.top + spotlightRect.height + 12}px`,
          }}
        >
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#F59E0B]/10 backdrop-blur-sm rounded-lg border border-[#F59E0B]/20">
            <div className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse" />
            <span className="text-xs text-[#F59E0B] font-mono font-medium">
              A11y Focus Extension
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
