import { useEffect, useState } from 'react';
import { Sparkles, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface AnnotationPin {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  type: 'issue' | 'success' | 'suggestion';
  label: string;
  description: string;
}

interface AIAnnotationPinsProps {
  componentType: string;
  componentState: string;
}

export function AIAnnotationPins({ componentType, componentState }: AIAnnotationPinsProps) {
  const { theme } = useApp();
  const [componentRect, setComponentRect] = useState<DOMRect | null>(null);
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);

  // Generate annotation pins based on component
  const annotations: AnnotationPin[] = [
    {
      id: '1',
      x: 20,
      y: -10,
      type: 'issue',
      label: 'Contrast',
      description: 'Text contrast is 2.8:1. Minimum required is 4.5:1 for AA compliance.',
    },
    {
      id: '2',
      x: 80,
      y: 50,
      type: 'suggestion',
      label: 'ARIA',
      description: 'Consider adding aria-label for screen reader context.',
    },
    {
      id: '3',
      x: 50,
      y: 110,
      type: 'success',
      label: 'Size',
      description: 'Touch target meets 44x44px requirement (WCAG 2.5.5).',
    },
  ];

  // Detect component position
  useEffect(() => {
    const detectMainComponent = () => {
      const canvas = document.querySelector('#main-stage-canvas');
      if (!canvas) return;

      const preview = canvas.querySelector('[data-component-preview]');
      if (preview) {
        const rect = preview.getBoundingClientRect();
        setComponentRect(rect);
      }
    };

    detectMainComponent();

    const handleUpdate = () => detectMainComponent();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);

    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, [componentType, componentState]);

  if (!componentRect) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[35]">
      {annotations.map((pin) => {
        const pinLeft = componentRect.left + (componentRect.width * pin.x) / 100;
        const pinTop = componentRect.top + (componentRect.height * pin.y) / 100;

        return (
          <div
            key={pin.id}
            className="absolute pointer-events-auto"
            style={{
              left: `${pinLeft}px`,
              top: `${pinTop}px`,
              transform: 'translate(-50%, -50%)',
            }}
            onMouseEnter={() => setHoveredPin(pin.id)}
            onMouseLeave={() => setHoveredPin(null)}
          >
            {/* Pin Pulse Animation */}
            <div className="relative">
              {/* Outer Pulse Ring */}
              <div
                className={`
                  absolute inset-0 rounded-full animate-ping
                  ${pin.type === 'issue' ? 'bg-[#EF4444]' : pin.type === 'success' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'}
                `}
                style={{
                  width: '32px',
                  height: '32px',
                  left: '-16px',
                  top: '-16px',
                  opacity: 0.3,
                }}
              />

              {/* Pin Circle */}
              <button
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  shadow-lg cursor-pointer transition-transform hover:scale-110
                  ${pin.type === 'issue'
                    ? 'bg-[#EF4444] shadow-[#EF4444]/50'
                    : pin.type === 'success'
                      ? 'bg-[#10B981] shadow-[#10B981]/50'
                      : 'bg-[#F59E0B] shadow-[#F59E0B]/50'
                  }
                `}
              >
                {pin.type === 'issue' && <AlertCircle className="w-4 h-4 text-white" />}
                {pin.type === 'success' && <CheckCircle className="w-4 h-4 text-white" />}
                {pin.type === 'suggestion' && <Sparkles className="w-4 h-4 text-white" />}
              </button>

              {/* Connection Line to Component */}
              <div
                className={`
                  absolute w-0.5 h-6 -bottom-6
                  ${pin.type === 'issue' ? 'bg-[#EF4444]' : pin.type === 'success' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'}
                `}
                style={{
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: 0.5,
                }}
              />
            </div>

            {/* Tooltip on Hover */}
            {hoveredPin === pin.id && (
              <div
                className={`
                  absolute top-full mt-2 w-64 z-50
                  ${theme === 'dark'
                    ? 'bg-[#1F2937] border-[#374151]'
                    : 'bg-white border-[#E5E7EB]'
                  }
                  border rounded-xl shadow-2xl p-4
                  animate-in fade-in slide-in-from-top-2 duration-200
                `}
                style={{
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              >
                {/* Header */}
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`
                      w-6 h-6 rounded-lg flex items-center justify-center
                      ${pin.type === 'issue'
                        ? 'bg-[#EF4444]/10'
                        : pin.type === 'success'
                          ? 'bg-[#10B981]/10'
                          : 'bg-[#F59E0B]/10'
                      }
                    `}
                  >
                    {pin.type === 'issue' && <AlertCircle className="w-3.5 h-3.5 text-[#EF4444]" />}
                    {pin.type === 'success' && <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />}
                    {pin.type === 'suggestion' && <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />}
                  </div>
                  <span
                    className={`
                      font-semibold text-sm
                      ${pin.type === 'issue'
                        ? 'text-[#EF4444]'
                        : pin.type === 'success'
                          ? 'text-[#10B981]'
                          : 'text-[#F59E0B]'
                      }
                    `}
                  >
                    {pin.label}
                  </span>
                </div>

                {/* Description */}
                <p className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#6B7280]'}`}>
                  {pin.description}
                </p>

                {/* Arrow pointing to pin */}
                <div
                  className={`
                    absolute -top-2 left-1/2 -translate-x-1/2
                    w-4 h-4 rotate-45
                    ${theme === 'dark' ? 'bg-[#1F2937] border-l border-t border-[#374151]' : 'bg-white border-l border-t border-[#E5E7EB]'}
                  `}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
