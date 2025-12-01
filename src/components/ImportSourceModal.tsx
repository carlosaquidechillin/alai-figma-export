import { useState } from 'react';
import { X, Link2, Image as ImageIcon, Code, Upload } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import alaiLogo from 'figma:asset/7ad0a45d25772d7f03a14fd506587fe1082a1980.png';

interface ImportSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ImportSourceModal({ isOpen, onClose }: ImportSourceModalProps) {
  const { theme, language } = useApp();
  const [activeTab, setActiveTab] = useState<'figma' | 'image' | 'code'>('figma');
  const [figmaUrl, setFigmaUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const tabs = [
    {
      id: 'figma' as const,
      label: language === 'en' ? 'Figma Link' : 'Link de Figma',
      emoji: '🔗',
      icon: Link2
    },
    {
      id: 'image' as const,
      label: language === 'en' ? 'Upload Image' : 'Subir Imagen',
      emoji: '🖼️',
      icon: ImageIcon
    },
    {
      id: 'code' as const,
      label: language === 'en' ? 'Paste Code' : 'Pegar Código',
      emoji: '💻',
      icon: Code
    }
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Handle file drop
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      console.log('File dropped:', files[0]);
    }
  };

  return (
    <>
      {/* Backdrop with Blur */}
      <div 
        className="fixed inset-0 z-[100] flex items-center justify-center"
        onClick={onClose}
      >
        {/* Blurred background */}
        <div 
          className="absolute inset-0 bg-black/40 backdrop-blur-md"
          style={{ backdropFilter: 'blur(12px)' }}
        />

        {/* Modal Container */}
        <div 
          className="relative z-10 w-full max-w-2xl mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Glassmorphic Modal */}
          <div 
            className={`
              relative overflow-hidden rounded-2xl
              ${theme === 'dark' 
                ? 'bg-[#1F2937]/90 border-[#374151]' 
                : 'bg-white/90 border-[#E5E7EB]'
              }
              border shadow-2xl
            `}
            style={{
              backdropFilter: 'blur(20px)',
              boxShadow: '0 25px 80px -15px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Gradient Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#A855F7]" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#EC4899] via-[#8B5CF6] to-[#A855F7] rounded-lg flex items-center justify-center">
                  <Upload className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                    {language === 'en' ? 'Import Content to Analyze' : 'Importar Contenido para Analizar'}
                  </h2>
                  <p className={`text-sm ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                    {language === 'en' 
                      ? 'Choose your import method to start analyzing'
                      : 'Elige tu método de importación para comenzar a analizar'
                    }
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className={`
                  p-2 rounded-lg transition-all
                  ${theme === 'dark'
                    ? 'hover:bg-[#374151] text-[#9CA3AF] hover:text-white'
                    : 'hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]'
                  }
                `}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tab Navigation */}
            <div className={`
              flex gap-2 px-6 border-b
              ${theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'}
            `}>
              {tabs.map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      relative flex items-center gap-2 px-4 py-3 font-medium text-sm
                      transition-all duration-200
                      ${isActive
                        ? theme === 'dark'
                          ? 'text-white'
                          : 'text-[#111827]'
                        : theme === 'dark'
                          ? 'text-[#9CA3AF] hover:text-[#D1D5DB]'
                          : 'text-[#6B7280] hover:text-[#374151]'
                      }
                    `}
                  >
                    <span className="text-base">{tab.emoji}</span>
                    <TabIcon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    
                    {/* Active Indicator */}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#A855F7]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Content Area */}
            <div className="p-8">
              {/* Figma Link Tab */}
              {activeTab === 'figma' && (
                <div className="space-y-6">
                  {/* Figma Icon Preview */}
                  <div className="flex justify-center">
                    <div className={`
                      w-20 h-20 rounded-2xl flex items-center justify-center
                      ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'}
                    `}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                        <path d="M8 24C10.2091 24 12 22.2091 12 20V16H8C5.79086 16 4 17.7909 4 20C4 22.2091 5.79086 24 8 24Z" fill="#0ACF83"/>
                        <path d="M4 12C4 9.79086 5.79086 8 8 8H12V16H8C5.79086 16 4 14.2091 4 12Z" fill="#A259FF"/>
                        <path d="M4 4C4 1.79086 5.79086 0 8 0H12V8H8C5.79086 8 4 6.20914 4 4Z" fill="#F24E1E"/>
                        <path d="M12 0H16C18.2091 0 20 1.79086 20 4C20 6.20914 18.2091 8 16 8H12V0Z" fill="#FF7262"/>
                        <path d="M20 12C20 14.2091 18.2091 16 16 16C13.7909 16 12 14.2091 12 12C12 9.79086 13.7909 8 16 8C18.2091 8 20 9.79086 20 12Z" fill="#1ABCFE"/>
                      </svg>
                    </div>
                  </div>

                  {/* Input Field */}
                  <div className="space-y-2">
                    <label className={`text-sm font-medium ${theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'}`}>
                      {language === 'en' ? 'Figma Frame URL' : 'URL del Frame de Figma'}
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M8 24C10.2091 24 12 22.2091 12 20V16H8C5.79086 16 4 17.7909 4 20C4 22.2091 5.79086 24 8 24Z" fill="#0ACF83"/>
                          <path d="M4 12C4 9.79086 5.79086 8 8 8H12V16H8C5.79086 16 4 14.2091 4 12Z" fill="#A259FF"/>
                          <path d="M4 4C4 1.79086 5.79086 0 8 0H12V8H8C5.79086 8 4 6.20914 4 4Z" fill="#F24E1E"/>
                          <path d="M12 0H16C18.2091 0 20 1.79086 20 4C20 6.20914 18.2091 8 16 8H12V0Z" fill="#FF7262"/>
                          <path d="M20 12C20 14.2091 18.2091 16 16 16C13.7909 16 12 14.2091 12 12C12 9.79086 13.7909 8 16 8C18.2091 8 20 9.79086 20 12Z" fill="#1ABCFE"/>
                        </svg>
                      </div>
                      <input
                        type="text"
                        value={figmaUrl}
                        onChange={(e) => setFigmaUrl(e.target.value)}
                        placeholder="https://www.figma.com/file/..."
                        className={`
                          w-full pl-12 pr-4 py-4 rounded-xl text-sm
                          transition-all duration-200
                          ${theme === 'dark'
                            ? 'bg-[#374151] text-white placeholder-[#6B7280] focus:bg-[#4B5563] focus:ring-2 focus:ring-[#8B5CF6]'
                            : 'bg-[#F3F4F6] text-[#111827] placeholder-[#9CA3AF] focus:bg-white focus:ring-2 focus:ring-[#8B5CF6]'
                          }
                          outline-none
                        `}
                      />
                    </div>
                    
                    {/* Helper Text */}
                    <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                      {language === 'en'
                        ? 'Paste a link to a specific Frame to import layers and auto-detect components.'
                        : 'Pega un enlace a un Frame específico para importar capas y detectar componentes automáticamente.'
                      }
                    </p>
                  </div>

                  {/* Connect Button */}
                  <button
                    disabled={!figmaUrl.trim()}
                    className={`
                      w-full py-4 rounded-xl font-semibold text-sm
                      transition-all duration-200
                      ${figmaUrl.trim()
                        ? 'bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#A855F7] text-white shadow-lg shadow-[#8B5CF6]/50 hover:shadow-xl hover:shadow-[#8B5CF6]/60 hover:scale-[1.02] active:scale-[0.98]'
                        : theme === 'dark'
                          ? 'bg-[#374151] text-[#6B7280] cursor-not-allowed'
                          : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                      }
                    `}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Link2 className="w-4 h-4" />
                      {language === 'en' ? 'Connect Frame' : 'Conectar Frame'}
                    </span>
                  </button>
                </div>
              )}

              {/* Upload Image Tab */}
              {activeTab === 'image' && (
                <div className="space-y-6">
                  {/* Drag & Drop Zone */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`
                      relative border-2 border-dashed rounded-xl p-12
                      transition-all duration-200 cursor-pointer
                      ${isDragging
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/10 scale-[1.02]'
                        : theme === 'dark'
                          ? 'border-[#4B5563] hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/5'
                          : 'border-[#D1D5DB] hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/5'
                      }
                    `}
                  >
                    <div className="flex flex-col items-center gap-4">
                      {/* Icon */}
                      <div className={`
                        w-16 h-16 rounded-2xl flex items-center justify-center
                        ${isDragging
                          ? 'bg-gradient-to-br from-[#EC4899] via-[#8B5CF6] to-[#A855F7]'
                          : theme === 'dark'
                            ? 'bg-[#374151]'
                            : 'bg-[#F3F4F6]'
                        }
                        transition-all duration-200
                      `}>
                        <Upload className={`w-8 h-8 ${isDragging ? 'text-white' : theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
                      </div>

                      {/* Text */}
                      <div className="text-center">
                        <p className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                          {language === 'en' ? 'Drag & drop your screenshot here' : 'Arrastra y suelta tu captura aquí'}
                        </p>
                        <p className={`text-sm ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                          {language === 'en' ? 'or click to browse files' : 'o haz clic para buscar archivos'}
                        </p>
                      </div>

                      {/* Supported Formats */}
                      <div className="flex items-center gap-2 mt-2">
                        {['PNG', 'JPG', 'SVG'].map((format) => (
                          <div
                            key={format}
                            className={`
                              px-3 py-1 rounded-md text-xs font-mono font-medium
                              ${theme === 'dark' ? 'bg-[#374151] text-[#9CA3AF]' : 'bg-[#F3F4F6] text-[#6B7280]'}
                            `}
                          >
                            {format}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hidden File Input */}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          console.log('File selected:', e.target.files[0]);
                        }
                      }}
                    />
                  </div>

                  {/* Helper Text */}
                  <p className={`text-xs text-center ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                    {language === 'en'
                      ? 'Upload a screenshot of your design to analyze accessibility issues.'
                      : 'Sube una captura de tu diseño para analizar problemas de accesibilidad.'
                    }
                  </p>
                </div>
              )}

              {/* Paste Code Tab */}
              {activeTab === 'code' && (
                <div className="space-y-6">
                  {/* Code Icon */}
                  <div className="flex justify-center">
                    <div className={`
                      w-20 h-20 rounded-2xl flex items-center justify-center
                      ${theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'}
                    `}>
                      <Code className={`w-10 h-10 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`} />
                    </div>
                  </div>

                  {/* Code Editor */}
                  <div className="space-y-2">
                    <label className={`text-sm font-medium ${theme === 'dark' ? 'text-[#D1D5DB]' : 'text-[#374151]'}`}>
                      {language === 'en' ? 'HTML/CSS Code' : 'Código HTML/CSS'}
                    </label>
                    <textarea
                      placeholder={`<button class="btn-primary">\n  Click me\n</button>\n\n.btn-primary {\n  background: #3B82F6;\n  color: white;\n  padding: 12px 24px;\n}`}
                      rows={8}
                      className={`
                        w-full px-4 py-3 rounded-xl text-sm font-mono
                        transition-all duration-200
                        ${theme === 'dark'
                          ? 'bg-[#374151] text-white placeholder-[#6B7280] focus:bg-[#4B5563] focus:ring-2 focus:ring-[#8B5CF6]'
                          : 'bg-[#F3F4F6] text-[#111827] placeholder-[#9CA3AF] focus:bg-white focus:ring-2 focus:ring-[#8B5CF6]'
                        }
                        outline-none resize-none
                      `}
                    />
                    
                    {/* Helper Text */}
                    <p className={`text-xs ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                      {language === 'en'
                        ? 'Paste your HTML/CSS code to analyze component accessibility.'
                        : 'Pega tu código HTML/CSS para analizar la accesibilidad del componente.'
                      }
                    </p>
                  </div>

                  {/* Analyze Button */}
                  <button
                    className={`
                      w-full py-4 rounded-xl font-semibold text-sm
                      transition-all duration-200
                      bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#A855F7] text-white 
                      shadow-lg shadow-[#8B5CF6]/50 hover:shadow-xl hover:shadow-[#8B5CF6]/60 
                      hover:scale-[1.02] active:scale-[0.98]
                    `}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Code className="w-4 h-4" />
                      {language === 'en' ? 'Analyze Code' : 'Analizar Código'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}