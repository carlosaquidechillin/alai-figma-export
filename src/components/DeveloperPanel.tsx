import { useState } from 'react';
import { Code2, Copy, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';

interface DeveloperPanelProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function DeveloperPanel({ isOpen, onToggle }: DeveloperPanelProps) {
  const { theme, language } = useApp();
  const t = translations[language];
  
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const htmlCode = `<button 
  type="button"
  class="btn-primary"
  aria-label="${t.getAlerts}"
>
  <svg aria-hidden="true">...</svg>
  <span>${t.getAlerts}</span>
</button>`;

  const ariaCode = `role="button"
tabindex="0"
aria-label="${t.getAlerts}"
aria-pressed="false"`;

  const cssCode = `:focus-visible {
  outline: 2px solid #3B82F6;
  outline-offset: 2px;
}

:hover {
  background-color: #1E40AF;
  transform: scale(1.02);
}`;

  return (
    <>
      {/* Toggle Button - Always visible */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className={`fixed right-3 top-1/2 -translate-y-1/2 ${
            theme === 'dark' 
              ? 'bg-[#1A1F2E] text-white hover:bg-[#2D3748]' 
              : 'bg-white text-[#111827] hover:bg-[#F9FAFB]'
          } rounded-xl px-2 py-5 shadow-sm transition-colors z-40`}
          title={language === 'en' ? 'Open Developer Panel' : 'Abrir Panel de Desarrollo'}
        >
          <div className="flex flex-col items-center gap-1.5">
            <Code2 className="w-4 h-4" />
            <div className="writing-mode-vertical text-[11px] font-medium">
              {language === 'en' ? 'Dev' : 'Dev'}
            </div>
          </div>
        </button>
      )}

      {/* Panel - Slides in from right */}
      <aside className={`fixed right-3 top-[4.5rem] bottom-3 w-[360px] ${
        theme === 'dark' 
          ? 'bg-[#1A1F2E]' 
          : 'bg-white'
      } rounded-xl shadow-sm z-50 flex flex-col overflow-hidden transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className={`p-4 ${
          theme === 'dark' ? 'border-[#2D3748]' : 'border-[#E5E7EB]'
        } border-b flex items-center justify-between`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Code2 className="w-4 h-4 text-[#3B82F6]" />
              <h2 className={`text-[14px] font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                {t.development}
              </h2>
            </div>
            <p className={`text-[11px] ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
              {t.semanticHTML}
            </p>
          </div>
          <button
            onClick={onToggle}
            className={`p-1.5 rounded-lg transition-colors ${
              theme === 'dark' 
                ? 'hover:bg-[#2D3748] text-[#9CA3AF]' 
                : 'hover:bg-[#F3F4F6] text-[#6B7280]'
            }`}
            title={language === 'en' ? 'Close' : 'Cerrar'}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Code Sections */}
        <div className="flex-1 overflow-y-auto">
          {/* HTML Structure */}
          <div className={`p-6 ${
            theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'
          } border-b`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                {t.htmlStructure}
              </h3>
              <button
                onClick={() => copyToClipboard(htmlCode, 'html')}
                className={`p-1.5 rounded transition-colors ${
                  theme === 'dark' 
                    ? 'hover:bg-[#374151]' 
                    : 'hover:bg-[#F3F4F6]'
                }`}
                title={t.copyCode}
              >
                {copiedSection === 'html' ? (
                  <Check className="w-4 h-4 text-[#10B981]" />
                ) : (
                  <Copy className={`w-4 h-4 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
                )}
              </button>
            </div>
            <div className="bg-[#1F2937] rounded-lg p-4 overflow-x-auto">
              <pre className="text-xs text-[#E5E7EB] leading-relaxed">
                <code>{htmlCode}</code>
              </pre>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.useSemanticButton} <code className={`px-1.5 py-0.5 rounded ${
                    theme === 'dark' 
                      ? 'bg-[#374151] text-[#D1D5DB]' 
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}>{'<button>'}</code> {t.element}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.includeType} <code className={`px-1.5 py-0.5 rounded ${
                    theme === 'dark' 
                      ? 'bg-[#374151] text-[#D1D5DB]' 
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}>type="button"</code> {t.ifNotForm}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.useAriaHidden} <code className={`px-1.5 py-0.5 rounded ${
                    theme === 'dark' 
                      ? 'bg-[#374151] text-[#D1D5DB]' 
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}>aria-hidden</code> {t.onDecorative}
                </p>
              </div>
            </div>
          </div>

          {/* ARIA Attributes */}
          <div className={`p-6 ${
            theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'
          } border-b`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                {t.ariaAttributes}
              </h3>
              <button
                onClick={() => copyToClipboard(ariaCode, 'aria')}
                className={`p-1.5 rounded transition-colors ${
                  theme === 'dark' 
                    ? 'hover:bg-[#374151]' 
                    : 'hover:bg-[#F3F4F6]'
                }`}
                title={t.copyCode}
              >
                {copiedSection === 'aria' ? (
                  <Check className="w-4 h-4 text-[#10B981]" />
                ) : (
                  <Copy className={`w-4 h-4 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
                )}
              </button>
            </div>
            <div className="bg-[#1F2937] rounded-lg p-4 overflow-x-auto">
              <pre className="text-xs text-[#E5E7EB] leading-relaxed">
                <code>{ariaCode}</code>
              </pre>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.provideDescriptive} <code className={`px-1.5 py-0.5 rounded ${
                    theme === 'dark' 
                      ? 'bg-[#374151] text-[#D1D5DB]' 
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}>aria-label</code> {t.whenNotSufficient}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.useAriaPressed} <code className={`px-1.5 py-0.5 rounded ${
                    theme === 'dark' 
                      ? 'bg-[#374151] text-[#D1D5DB]' 
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}>aria-pressed</code> {t.forToggle}
                </p>
              </div>
            </div>
          </div>

          {/* Focus & States */}
          <div className={`p-6 ${
            theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'
          } border-b`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                {t.focusStates}
              </h3>
              <button
                onClick={() => copyToClipboard(cssCode, 'css')}
                className={`p-1.5 rounded transition-colors ${
                  theme === 'dark' 
                    ? 'hover:bg-[#374151]' 
                    : 'hover:bg-[#F3F4F6]'
                }`}
                title={t.copyCode}
              >
                {copiedSection === 'css' ? (
                  <Check className="w-4 h-4 text-[#10B981]" />
                ) : (
                  <Copy className={`w-4 h-4 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
                )}
              </button>
            </div>
            <div className="bg-[#1F2937] rounded-lg p-4 overflow-x-auto">
              <pre className="text-xs text-[#E5E7EB] leading-relaxed">
                <code>{cssCode}</code>
              </pre>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.useFocusVisible} <code className={`px-1.5 py-0.5 rounded ${
                    theme === 'dark' 
                      ? 'bg-[#374151] text-[#D1D5DB]' 
                      : 'bg-[#F3F4F6] text-[#374151]'
                  }`}>:focus-visible</code> {t.forKeyboardOnly}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5" />
                <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {t.ensureFocusContrast}
                </p>
              </div>
            </div>
          </div>

          {/* Testing Checklist */}
          <div className="p-6">
            <h3 className={`text-sm font-medium mb-3 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
              {t.testingChecklist}
            </h3>
            <div className="space-y-2">
              {[
                t.checkKeyboard,
                t.checkScreenReader,
                t.checkFocusVisibility,
                t.checkColorContrast,
                t.checkTouchTarget,
                t.checkHighContrast
              ].map((item, index) => (
                <label key={index} className="flex items-start gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="mt-0.5 w-4 h-4 text-[#3B82F6] border-[#D1D5DB] rounded focus:ring-2 focus:ring-[#3B82F6] focus:ring-opacity-50"
                  />
                  <span className={`text-xs ${
                    theme === 'dark' 
                      ? 'text-[#9CA3AF] group-hover:text-[#D1D5DB]' 
                      : 'text-[#6B7280] group-hover:text-[#374151]'
                  }`}>
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Resources Footer */}
        <div className={`p-6 ${
          theme === 'dark' 
            ? 'border-[#374151] bg-[#374151]' 
            : 'border-[#E5E7EB] bg-[#F9FAFB]'
        } border-t`}>
          <h3 className={`text-xs font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
            {t.resources}
          </h3>
          <div className="space-y-1">
            <a
              href="https://www.w3.org/WAI/WCAG21/quickref/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#3B82F6] hover:underline block"
            >
              {t.wcagQuickRef}
            </a>
            <a
              href="https://www.w3.org/WAI/ARIA/apg/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#3B82F6] hover:underline block"
            >
              {t.ariaGuide}
            </a>
          </div>
        </div>
      </aside>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-40 transition-opacity"
          onClick={onToggle}
        />
      )}
    </>
  );
}