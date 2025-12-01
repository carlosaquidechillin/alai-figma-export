import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface VisualCaptionsProps {
  componentType: string;
  componentState: string;
}

export function VisualCaptions({ componentType, componentState }: VisualCaptionsProps) {
  const { theme, language } = useApp();
  const [componentRect, setComponentRect] = useState<DOMRect | null>(null);
  const [caption, setCaption] = useState<string>('');

  // Generate screen reader caption based on component type and state
  useEffect(() => {
    const generateCaption = (): string => {
      const voiceOver = '🔊 VoiceOver:';
      
      switch (componentType) {
        case 'Button':
          switch (componentState) {
            case 'default':
              return `${voiceOver} "Get Alerts, button. Double-tap to activate."`;
            case 'hover':
              return `${voiceOver} "Get Alerts, button. Focused. Double-tap to activate."`;
            case 'focus':
              return `${voiceOver} "Get Alerts, button. Has keyboard focus. Press Space or Enter to activate."`;
            case 'active':
              return `${voiceOver} "Get Alerts, button. Activated."`;
            case 'disabled':
              return `${voiceOver} "Get Alerts, button. Dimmed. Not available."`;
            default:
              return `${voiceOver} "Get Alerts, button."`;
          }
        
        case 'Text Field':
          switch (componentState) {
            case 'default':
              return `${voiceOver} "Email address, required, edit text. Double-tap to edit."`;
            case 'focus':
              return `${voiceOver} "Email address, required, editing. Type to enter text."`;
            case 'filled':
              return `${voiceOver} "Email address, required, edit text. Contains user@example.com. Double-tap to edit."`;
            case 'error':
              return `${voiceOver} "Email address, required, invalid entry. Please enter a valid email address. Double-tap to edit."`;
            case 'disabled':
              return `${voiceOver} "Email address, edit text. Dimmed. Not available."`;
            default:
              return `${voiceOver} "Email address, edit text."`;
          }
        
        case 'Checkbox':
          switch (componentState) {
            case 'unchecked':
              return `${voiceOver} "Remember me, checkbox. Not checked. Double-tap to toggle."`;
            case 'checked':
              return `${voiceOver} "Remember me, checkbox. Checked. Double-tap to toggle."`;
            case 'indeterminate':
              return `${voiceOver} "Remember me, checkbox. Mixed. Double-tap to toggle."`;
            case 'disabled':
              return `${voiceOver} "Remember me, checkbox. Not checked. Dimmed. Not available."`;
            default:
              return `${voiceOver} "Remember me, checkbox."`;
          }
        
        case 'Radio Button':
          switch (componentState) {
            case 'unselected':
              return `${voiceOver} "Standard shipping, radio button. Not selected. 1 of 3. Double-tap to select."`;
            case 'selected':
              return `${voiceOver} "Standard shipping, radio button. Selected. 1 of 3."`;
            case 'disabled':
              return `${voiceOver} "Standard shipping, radio button. Not selected. Dimmed. Not available."`;
            default:
              return `${voiceOver} "Standard shipping, radio button. 1 of 3."`;
          }
        
        case 'Toggle Switch':
          switch (componentState) {
            case 'off':
              return `${voiceOver} "Enable notifications, switch. Off. Double-tap to toggle."`;
            case 'on':
              return `${voiceOver} "Enable notifications, switch. On. Double-tap to toggle."`;
            case 'disabled':
              return `${voiceOver} "Enable notifications, switch. Off. Dimmed. Not available."`;
            default:
              return `${voiceOver} "Enable notifications, switch."`;
          }
        
        case 'Dropdown':
          switch (componentState) {
            case 'closed':
              return `${voiceOver} "Select country, popup button. Double-tap to show options."`;
            case 'open':
              return `${voiceOver} "Select country, popup button. Expanded. Swipe up or down to select option."`;
            case 'selected':
              return `${voiceOver} "Select country, popup button. United States. Double-tap to show options."`;
            case 'disabled':
              return `${voiceOver} "Select country, popup button. Dimmed. Not available."`;
            default:
              return `${voiceOver} "Select country, popup button."`;
          }
        
        case 'Link':
          switch (componentState) {
            case 'default':
              return `${voiceOver} "Learn more, link. Double-tap to follow link."`;
            case 'visited':
              return `${voiceOver} "Learn more, visited link. Double-tap to follow link."`;
            case 'focus':
              return `${voiceOver} "Learn more, link. Has keyboard focus. Press Enter to follow."`;
            default:
              return `${voiceOver} "Learn more, link."`;
          }
        
        case 'Alert':
          switch (componentState) {
            case 'info':
              return `${voiceOver} "Alert. Information. Your changes have been saved successfully."`;
            case 'warning':
              return `${voiceOver} "Alert. Warning. Your session will expire in 5 minutes."`;
            case 'error':
              return `${voiceOver} "Alert. Error. Unable to connect to server. Please try again."`;
            case 'success':
              return `${voiceOver} "Alert. Success. Your profile has been updated."`;
            default:
              return `${voiceOver} "Alert."`;
          }
        
        case 'Badge':
          switch (componentState) {
            case 'default':
              return `${voiceOver} "New, badge."`;
            case 'notification':
              return `${voiceOver} "5 notifications, badge."`;
            default:
              return `${voiceOver} "Badge."`;
          }
        
        case 'Card':
          switch (componentState) {
            case 'default':
              return `${voiceOver} "Product Card. Heading. Wireless Headphones. Price: $299. Button. Add to Cart. Double-tap to activate."`;
            case 'hover':
              return `${voiceOver} "Product Card, group. Focused. Contains heading, price, and button."`;
            default:
              return `${voiceOver} "Product Card, group."`;
          }
        
        default:
          return `${voiceOver} "Interactive element."`;
      }
    };

    setCaption(generateCaption());
  }, [componentType, componentState]);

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

  if (!componentRect || !caption) {
    return null;
  }

  // Position caption below component
  const captionTop = componentRect.bottom + 24;
  const captionLeft = componentRect.left + componentRect.width / 2;

  return (
    <div
      className="fixed z-[45] pointer-events-none"
      style={{
        top: `${captionTop}px`,
        left: `${captionLeft}px`,
        transform: 'translateX(-50%)',
      }}
    >
      {/* Caption Bar - YouTube/Subtitle Style */}
      <div className="relative animate-in fade-in slide-in-from-bottom-2 duration-300">
        {/* VoiceOver Icon Indicator */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#3B82F6] rounded-full flex items-center justify-center shadow-lg">
          <Volume2 className="w-3.5 h-3.5 text-white" />
        </div>

        {/* Caption Pill */}
        <div
          className="bg-black/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-2xl border-2 border-white/20 max-w-2xl"
          style={{
            boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.8)',
          }}
        >
          <p className="text-white text-sm font-medium text-center whitespace-nowrap">
            {caption}
          </p>
        </div>

        {/* Animated Sound Wave Indicator */}
        <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex items-center gap-1">
          <div className="w-1 bg-[#3B82F6] rounded-full animate-pulse" style={{ height: '8px', animationDelay: '0ms', animationDuration: '800ms' }} />
          <div className="w-1 bg-[#3B82F6] rounded-full animate-pulse" style={{ height: '14px', animationDelay: '100ms', animationDuration: '800ms' }} />
          <div className="w-1 bg-[#3B82F6] rounded-full animate-pulse" style={{ height: '10px', animationDelay: '200ms', animationDuration: '800ms' }} />
          <div className="w-1 bg-[#3B82F6] rounded-full animate-pulse" style={{ height: '16px', animationDelay: '300ms', animationDuration: '800ms' }} />
        </div>
      </div>
    </div>
  );
}
