import { useEffect, useState } from 'react';

interface InteractiveElement {
  id: string;
  rect: DOMRect;
  isValid: boolean; // true if >= 44px in both dimensions
  overlapsWithOthers: number[]; // indices of overlapping elements
}

export function HitAreaOverlay() {
  const [elements, setElements] = useState<InteractiveElement[]>([]);

  useEffect(() => {
    const detectInteractiveElements = () => {
      // Find all interactive elements within #main-stage-canvas
      const canvas = document.querySelector('#main-stage-canvas');
      if (!canvas) return;

      const selectors = [
        'button',
        'a',
        'input',
        'textarea',
        'select',
        '[role="button"]',
        '[role="link"]',
        '[onclick]',
        '[tabindex]:not([tabindex="-1"])'
      ];

      const interactiveElements = canvas.querySelectorAll(selectors.join(', '));
      const foundElements: InteractiveElement[] = [];

      interactiveElements.forEach((el, index) => {
        const htmlEl = el as HTMLElement;
        
        // EXCLUDE: Skip elements inside Component Elements cards
        // These are identified by being inside elements with data-component-card or the ElementsList component area
        const isInsideElementsList = htmlEl.closest('[data-elements-list]') || 
                                       htmlEl.closest('.component-elements-card');
        
        if (isInsideElementsList) return;
        
        const rect = htmlEl.getBoundingClientRect();
        
        // Skip elements that are not visible
        if (rect.width === 0 || rect.height === 0) return;

        // Check if element meets 44px requirement
        const isValid = rect.width >= 44 && rect.height >= 44;

        foundElements.push({
          id: `element-${index}`,
          rect,
          isValid,
          overlapsWithOthers: []
        });
      });

      // Detect overlaps between 44px hit areas
      const MIN_HIT_SIZE = 44;
      
      foundElements.forEach((el, i) => {
        // Calculate the 44px hit area (centered on element)
        const hitArea1 = {
          left: el.rect.left + el.rect.width / 2 - MIN_HIT_SIZE / 2,
          right: el.rect.left + el.rect.width / 2 + MIN_HIT_SIZE / 2,
          top: el.rect.top + el.rect.height / 2 - MIN_HIT_SIZE / 2,
          bottom: el.rect.top + el.rect.height / 2 + MIN_HIT_SIZE / 2,
        };

        foundElements.forEach((other, j) => {
          if (i >= j) return; // Skip self and already checked pairs

          const hitArea2 = {
            left: other.rect.left + other.rect.width / 2 - MIN_HIT_SIZE / 2,
            right: other.rect.left + other.rect.width / 2 + MIN_HIT_SIZE / 2,
            top: other.rect.top + other.rect.height / 2 - MIN_HIT_SIZE / 2,
            bottom: other.rect.top + other.rect.height / 2 + MIN_HIT_SIZE / 2,
          };

          // Check if hit areas overlap
          const overlaps = !(
            hitArea1.right < hitArea2.left ||
            hitArea1.left > hitArea2.right ||
            hitArea1.bottom < hitArea2.top ||
            hitArea1.top > hitArea2.bottom
          );

          if (overlaps) {
            el.overlapsWithOthers.push(j);
            other.overlapsWithOthers.push(i);
          }
        });
      });

      setElements(foundElements);
    };

    detectInteractiveElements();

    // Re-detect on window resize or scroll
    const handleUpdate = () => detectInteractiveElements();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);

    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {elements.map((el) => {
        const centerX = el.rect.left + el.rect.width / 2;
        const centerY = el.rect.top + el.rect.height / 2;
        const hasOverlap = el.overlapsWithOthers.length > 0;
        const hasIssue = !el.isValid || hasOverlap;

        // 44x44px overlay centered on element
        const overlaySize = 44;
        const overlayLeft = centerX - overlaySize / 2;
        const overlayTop = centerY - overlaySize / 2;

        return (
          <div
            key={el.id}
            className="absolute transition-all duration-200"
            style={{
              left: `${overlayLeft}px`,
              top: `${overlayTop}px`,
              width: `${overlaySize}px`,
              height: `${overlaySize}px`,
            }}
          >
            {/* Main overlay box */}
            <div
              className={`
                w-full h-full rounded-lg border-2 transition-all
                ${hasIssue
                  ? 'bg-red-500/20 border-red-500'
                  : 'bg-green-500/20 border-green-500'
                }
              `}
            >
              {/* Center dot */}
              <div 
                className={`
                  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                  w-1.5 h-1.5 rounded-full
                  ${hasIssue ? 'bg-red-500' : 'bg-green-500'}
                `}
              />

              {/* Size label for invalid elements */}
              {!el.isValid && (
                <div 
                  className="absolute -top-6 left-1/2 -translate-x-1/2 
                             bg-red-500 text-white text-[10px] font-mono px-2 py-0.5 rounded
                             whitespace-nowrap shadow-lg"
                >
                  {Math.round(el.rect.width)}×{Math.round(el.rect.height)}px
                </div>
              )}

              {/* Overlap warning */}
              {hasOverlap && (
                <div 
                  className="absolute -bottom-6 left-1/2 -translate-x-1/2 
                             bg-red-500 text-white text-[10px] font-mono px-2 py-0.5 rounded
                             whitespace-nowrap shadow-lg"
                >
                  Overlaps: {el.overlapsWithOthers.length}
                </div>
              )}
            </div>

            {/* Actual element boundary outline (for reference) */}
            <div
              className="absolute border border-dashed border-purple-400/50"
              style={{
                left: `${el.rect.left - overlayLeft}px`,
                top: `${el.rect.top - overlayTop}px`,
                width: `${el.rect.width}px`,
                height: `${el.rect.height}px`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}