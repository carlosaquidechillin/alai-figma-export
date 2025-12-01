import { useState, useEffect, useCallback, RefObject } from 'react';
import {
  getContrastRatio,
  formatContrastRatio,
  validateTextContrast,
  validateNonTextContrast,
  validateTargetSize,
  getValidationStatus,
  getColorFromElement,
  getElementDimensions,
  isLargeText as checkIsLargeText,
} from '../utils/wcagCalculations';

export interface ValidationResult {
  ratio: string;
  status: 'pass' | 'warning' | 'fail';
  rawRatio: number;
  pass: boolean;
  required: number | string;
}

export interface AccessibilityValidation {
  text: ValidationResult;
  icon: ValidationResult;
  background: ValidationResult;
  target: ValidationResult & { width: number; height: number };
}

export function useAccessibilityValidation(
  buttonRef: RefObject<HTMLButtonElement>,
  textRef: RefObject<HTMLSpanElement>,
  iconRef: RefObject<SVGSVGElement>,
  conformanceLevel: 'aa' | 'aaa',
  state: 'default' | 'hover' | 'focus' | 'active' | 'disabled',
  theme: 'light' | 'dark'
) {
  const [validation, setValidation] = useState<AccessibilityValidation>({
    text: { ratio: '0:1', status: 'fail', rawRatio: 0, pass: false, required: 4.5 },
    icon: { ratio: '0:1', status: 'fail', rawRatio: 0, pass: false, required: 3 },
    background: { ratio: '0:1', status: 'fail', rawRatio: 0, pass: false, required: 3 },
    target: { ratio: '0×0px', status: 'fail', rawRatio: 0, pass: false, required: '24×24px', width: 0, height: 0 },
  });

  const calculateValidation = useCallback(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const text = textRef.current;
    const icon = iconRef.current;
    
    // Get colors based on state and theme
    const buttonBg = state === 'disabled' 
      ? '#9CA3AF' 
      : state === 'hover'
        ? '#1E40AF'
        : state === 'focus' || state === 'active'
          ? '#1E3A8A'
          : '#2563EB';
    
    const textColor = '#FFFFFF';
    const iconColor = '#FFFFFF';
    const pageBg = theme === 'dark' ? '#1F2937' : '#FFFFFF';
    
    // Calculate text contrast
    const textRatio = getContrastRatio(textColor, buttonBg);
    const isLarge = text ? checkIsLargeText(text) : false;
    const textValidation = validateTextContrast(textRatio, conformanceLevel, isLarge);
    
    // Calculate icon contrast
    const iconRatio = getContrastRatio(iconColor, buttonBg);
    const iconValidation = validateNonTextContrast(iconRatio, conformanceLevel);
    
    // Calculate background contrast
    const bgRatio = getContrastRatio(buttonBg, pageBg);
    const bgValidation = validateNonTextContrast(bgRatio, conformanceLevel);
    
    // Calculate target size
    const dimensions = getElementDimensions(button);
    const targetValidation = validateTargetSize(dimensions.width, dimensions.height, conformanceLevel);
    
    const isDisabled = state === 'disabled';
    
    setValidation({
      text: {
        ratio: formatContrastRatio(textRatio),
        status: getValidationStatus(textValidation.pass, isDisabled),
        rawRatio: textRatio,
        pass: textValidation.pass,
        required: textValidation.required,
      },
      icon: {
        ratio: formatContrastRatio(iconRatio),
        status: getValidationStatus(iconValidation.pass, isDisabled),
        rawRatio: iconRatio,
        pass: iconValidation.pass,
        required: iconValidation.required,
      },
      background: {
        ratio: formatContrastRatio(bgRatio),
        status: getValidationStatus(bgValidation.pass, isDisabled),
        rawRatio: bgRatio,
        pass: bgValidation.pass,
        required: bgValidation.required,
      },
      target: {
        ratio: `${dimensions.width}×${dimensions.height}px`,
        status: getValidationStatus(targetValidation.pass, false),
        rawRatio: dimensions.width * dimensions.height,
        pass: targetValidation.pass,
        required: targetValidation.required,
        width: dimensions.width,
        height: dimensions.height,
      },
    });
  }, [buttonRef, textRef, iconRef, conformanceLevel, state, theme]);

  // Recalculate when state, theme, or conformance level changes
  useEffect(() => {
    calculateValidation();
    
    // Also recalculate on window resize
    const handleResize = () => calculateValidation();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, [calculateValidation]);

  return validation;
}
