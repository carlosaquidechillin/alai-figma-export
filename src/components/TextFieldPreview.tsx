import { useState, useRef, useEffect } from 'react';
import { Info, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ValidationBadge } from './ValidationBadge';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';

interface TextFieldPreviewProps {
  selectedState: 'default' | 'hover' | 'focus' | 'error' | 'success';
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  conformanceLevel: 'aa' | 'aaa';
  theme: 'light' | 'dark';
  onValidationChange?: (validation: any) => void;
}

export function TextFieldPreview({
  selectedState,
  hoveredArea,
  setHoveredArea,
  conformanceLevel,
  theme,
  onValidationChange
}: TextFieldPreviewProps) {
  const { language } = useApp();
  const t = translations[language];
  
  const labelRef = useRef<HTMLLabelElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const helperTextRef = useRef<HTMLParagraphElement>(null);
  const tooltipIconRef = useRef<SVGSVGElement>(null);
  
  const [inputValue, setInputValue] = useState('');

  // Validation data for text field
  const validation = {
    label: {
      ratio: conformanceLevel === 'aaa' ? '7.2:1' : '5.1:1',
      status: 'pass' as const,
      color: theme === 'dark' ? '#E5E7EB' : '#111827',
      bgColor: theme === 'dark' ? '#1F2937' : '#FFFFFF'
    },
    input: {
      ratio: conformanceLevel === 'aaa' ? '7.8:1' : '5.5:1',
      status: 'pass' as const,
      color: theme === 'dark' ? '#FFFFFF' : '#111827',
      bgColor: theme === 'dark' ? '#374151' : '#FFFFFF',
      borderColor: 
        selectedState === 'error' ? '#EF4444' :
        selectedState === 'success' ? '#10B981' :
        selectedState === 'focus' ? '#3B82F6' :
        theme === 'dark' ? '#4B5563' : '#D1D5DB'
    },
    helperText: {
      ratio: conformanceLevel === 'aaa' ? '7.0:1' : '4.8:1',
      status: selectedState === 'error' ? 'fail' as const : 'pass' as const,
      color: 
        selectedState === 'error' ? '#EF4444' :
        selectedState === 'success' ? '#10B981' :
        theme === 'dark' ? '#9CA3AF' : '#6B7280',
      bgColor: theme === 'dark' ? '#1F2937' : '#FFFFFF'
    },
    icon: {
      ratio: conformanceLevel === 'aaa' ? '7.5:1' : '5.2:1',
      status: 'pass' as const,
      size: '20×20px'
    },
    target: {
      ratio: '320×44px',
      status: 'pass' as const,
      width: 320,
      height: 44
    }
  };

  const getHelperText = () => {
    if (selectedState === 'error') {
      return language === 'en' 
        ? 'This field is required. Please enter a valid email address.'
        : 'Este campo es obligatorio. Por favor ingresa un correo electrónico válido.';
    }
    if (selectedState === 'success') {
      return language === 'en'
        ? 'Email address is valid and available.'
        : 'La dirección de correo electrónico es válida y está disponible.';
    }
    return language === 'en'
      ? 'Enter your email address to receive notifications.'
      : 'Ingresa tu dirección de correo electrónico para recibir notificaciones.';
  };

  return (
    <div className="relative">
      {/* Label Contrast Badge - Top Left */}
      {hoveredArea === 'label' && (
        <ValidationBadge
          position="top"
          label={language === 'en' ? 'Label Contrast' : 'Contraste de Etiqueta'}
          ratio={validation.label.ratio}
          status={validation.label.status}
          requirement={
            conformanceLevel === 'aaa'
              ? language === 'en' ? 'AAA: 7:1' : 'AAA: 7:1'
              : language === 'en' ? 'AA: 4.5:1' : 'AA: 4.5:1'
          }
          targetId="textfield-label"
        />
      )}

      {/* Tooltip Icon Badge - Top Right */}
      {hoveredArea === 'tooltipIcon' && (
        <ValidationBadge
          position="right"
          label={language === 'en' ? 'Icon Contrast' : 'Contraste de Icono'}
          ratio={validation.icon.ratio}
          status={validation.icon.status}
          requirement={
            language === 'en'
              ? `${validation.icon.size} - Min: 3:1`
              : `${validation.icon.size} - Mín: 3:1`
          }
          targetId="textfield-tooltip-icon"
        />
      )}

      {/* Input Field Badge - Right */}
      {hoveredArea === 'input' && (
        <ValidationBadge
          position="right"
          label={language === 'en' ? 'Input Contrast' : 'Contraste de Campo'}
          ratio={validation.input.ratio}
          status={validation.input.status}
          requirement={
            conformanceLevel === 'aaa'
              ? language === 'en' ? 'AAA: 7:1' : 'AAA: 7:1'
              : language === 'en' ? 'AA: 4.5:1' : 'AA: 4.5:1'
          }
          targetId="textfield-input"
        />
      )}

      {/* Helper Text Badge - Bottom */}
      {hoveredArea === 'helperText' && (
        <ValidationBadge
          position="bottom"
          label={language === 'en' ? 'Helper Text Contrast' : 'Contraste de Texto de Ayuda'}
          ratio={validation.helperText.ratio}
          status={validation.helperText.status}
          requirement={
            conformanceLevel === 'aaa'
              ? language === 'en' ? 'AAA: 7:1' : 'AAA: 7:1'
              : language === 'en' ? 'AA: 4.5:1' : 'AA: 4.5:1'
          }
          targetId="textfield-helper"
        />
      )}

      {/* Target Size Badge - Bottom */}
      {hoveredArea === 'target' && (
        <ValidationBadge
          position="bottom"
          label={language === 'en' ? 'Target Size' : 'Tamaño de Objetivo'}
          ratio={validation.target.ratio}
          status={validation.target.status}
          requirement={
            language === 'en'
              ? 'WCAG 2.5.5: Min 44×44px'
              : 'WCAG 2.5.5: Mín 44×44px'
          }
          targetId="textfield-target"
        />
      )}

      {/* The TextField Component */}
      <div className="relative w-[320px]">
        {/* Label with Tooltip */}
        <div className="flex items-center gap-2 mb-2">
          <label
            ref={labelRef}
            htmlFor="email-input"
            className={`text-sm font-medium relative ${
              theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'
            }`}
            id="textfield-label"
            onMouseEnter={() => setHoveredArea('label')}
            onMouseLeave={() => setHoveredArea(null)}
          >
            {language === 'en' ? 'Email Address' : 'Dirección de Correo'}
            {hoveredArea === 'label' && (
              <div className="absolute inset-0 -mx-1 -my-0.5 border-2 border-[#10B981] rounded bg-[#10B981] bg-opacity-20 pointer-events-none" />
            )}
          </label>
          
          <button
            type="button"
            className="relative group"
            onMouseEnter={() => setHoveredArea('tooltipIcon')}
            onMouseLeave={() => setHoveredArea(null)}
            aria-label={language === 'en' ? 'More information' : 'Más información'}
          >
            <Info
              ref={tooltipIconRef}
              className={`w-4 h-4 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}
              id="textfield-tooltip-icon"
            />
            {hoveredArea === 'tooltipIcon' && (
              <div className="absolute inset-0 -m-1 border-2 border-[#F59E0B] rounded-full bg-[#F59E0B] bg-opacity-20 pointer-events-none" />
            )}
          </button>
        </div>

        {/* Input Field Container */}
        <div className="relative">
          <input
            ref={inputRef}
            type="email"
            id="email-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={language === 'en' ? 'you@example.com' : 'tu@ejemplo.com'}
            className={`w-full px-4 py-3 rounded-lg text-sm transition-all ${
              theme === 'dark'
                ? 'bg-[#374151] text-white placeholder:text-[#6B7280]'
                : 'bg-white text-[#111827] placeholder:text-[#9CA3AF]'
            } border-2 focus:outline-none ${
              selectedState === 'error'
                ? 'border-[#EF4444] focus:ring-4 focus:ring-[#EF4444] focus:ring-opacity-20'
                : selectedState === 'success'
                  ? 'border-[#10B981] focus:ring-4 focus:ring-[#10B981] focus:ring-opacity-20'
                  : selectedState === 'focus'
                    ? 'border-[#3B82F6] ring-4 ring-[#3B82F6] ring-opacity-20'
                    : selectedState === 'hover'
                      ? theme === 'dark' ? 'border-[#6B7280]' : 'border-[#9CA3AF]'
                      : theme === 'dark' ? 'border-[#4B5563]' : 'border-[#D1D5DB]'
            }`}
            onMouseEnter={() => setHoveredArea('input')}
            onMouseLeave={() => setHoveredArea(null)}
            aria-describedby="email-helper-text"
            aria-invalid={selectedState === 'error'}
          />
          
          {/* Input highlight overlay */}
          {hoveredArea === 'input' && (
            <div className="absolute inset-0 border-4 border-[#3B82F6] rounded-lg pointer-events-none z-10 bg-[#3B82F6] bg-opacity-10" />
          )}
          
          {/* Status Icon */}
          {(selectedState === 'error' || selectedState === 'success') && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {selectedState === 'error' ? (
                <AlertCircle className="w-5 h-5 text-[#EF4444]" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
              )}
            </div>
          )}

          {/* Target size highlight overlay */}
          {hoveredArea === 'target' && (
            <>
              <div className="absolute inset-0 border-4 border-[#8B5CF6] rounded-lg pointer-events-none z-10 bg-[#8B5CF6] bg-opacity-10" />
              {/* Horizontal measurement */}
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 h-px bg-[#8B5CF6] w-[calc(100%+64px)] z-20">
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-[#8B5CF6] text-white text-xs rounded whitespace-nowrap">
                  {validation.target.width}px
                </div>
              </div>
              {/* Vertical measurement */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-8 w-px bg-[#8B5CF6] h-[calc(100%+64px)] z-20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-[#8B5CF6] text-white text-xs rounded whitespace-nowrap">
                  {validation.target.height}px
                </div>
              </div>
            </>
          )}

          {/* Target area indicator */}
          <div
            className="absolute inset-0 rounded-lg"
            style={{ zIndex: -1 }}
            onMouseEnter={() => setHoveredArea('target')}
            onMouseLeave={() => setHoveredArea(null)}
          />
        </div>

        {/* Helper Text */}
        <p
          ref={helperTextRef}
          id="email-helper-text"
          className={`text-xs mt-2 relative ${
            selectedState === 'error'
              ? 'text-[#EF4444]'
              : selectedState === 'success'
                ? 'text-[#10B981]'
                : theme === 'dark'
                  ? 'text-[#9CA3AF]'
                  : 'text-[#6B7280]'
          }`}
          onMouseEnter={() => setHoveredArea('helperText')}
          onMouseLeave={() => setHoveredArea(null)}
        >
          {getHelperText()}
          {hoveredArea === 'helperText' && (
            <span className={`absolute inset-0 -mx-1 -my-0.5 border-2 rounded pointer-events-none block ${
              selectedState === 'error'
                ? 'border-[#EF4444] bg-[#EF4444] bg-opacity-20'
                : 'border-[#10B981] bg-[#10B981] bg-opacity-20'
            }`} />
          )}
        </p>
      </div>
    </div>
  );
}