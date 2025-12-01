import { useState } from 'react';
import { Search, ChevronRight, Palette, Grid3x3, MousePointer, Brain, Monitor, Smartphone, Tv, Cpu } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { Tooltip } from './Tooltip';

export function Sidebar() {
  const { theme, language, selectedComponent, setSelectedComponent, selectedDevice, setSelectedDevice } = useApp();
  const t = translations[language];
  
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([t.inputs]);
  const [selectedDimension, setSelectedDimension] = useState('components');

  // New hierarchical structure
  const dimensions = [
    {
      id: 'foundations',
      label: t.foundations,
      description: t.foundationsDesc,
      icon: Palette,
      items: [
        { id: 'color', label: t.color, description: t.colorDesc },
        { id: 'typography', label: t.typography, description: t.typographyDesc },
        { id: 'motion', label: t.motion, description: t.motionDesc }
      ]
    },
    {
      id: 'components',
      label: t.components,
      description: t.componentsDesc,
      icon: Grid3x3,
      items: [] // Will use existing component categories structure
    },
    {
      id: 'experience',
      label: t.experience,
      description: t.experienceDesc,
      icon: MousePointer,
      items: [
        { id: 'focus-keyboard', label: t.focusKeyboard, description: t.focusKeyboardDesc },
        { id: 'voice-control', label: t.voiceControl, description: t.voiceControlDesc },
        { id: 'complex-forms', label: t.complexForms, description: t.complexFormsDesc }
      ]
    },
    {
      id: 'cognitive',
      label: t.cognitive,
      description: t.cognitiveDesc,
      icon: Brain,
      items: [
        { id: 'clear-language', label: t.clearLanguage, description: t.clearLanguageDesc },
        { id: 'structure', label: t.structure, description: t.structureDesc }
      ]
    }
  ];

  const components = [
    {
      category: t.inputs,
      items: [
        { id: 'Button', label: t.button },
        { id: 'Text Field', label: t.textField },
        { id: 'Checkbox', label: t.checkbox },
        { id: 'Radio Button', label: t.radioButton },
        { id: 'Toggle Switch', label: t.toggleSwitch },
        { id: 'Dropdown', label: t.dropdown }
      ]
    },
    {
      category: t.navigation,
      items: [
        { id: 'Breadcrumb', label: t.breadcrumb },
        { id: 'Tab', label: t.tab },
        { id: 'Link', label: t.link },
        { id: 'Pagination', label: t.pagination },
        { id: 'Menu', label: t.menu }
      ]
    },
    {
      category: t.feedback,
      items: [
        { id: 'Alert', label: t.alert },
        { id: 'Badge', label: t.badge },
        { id: 'Toast', label: t.toast },
        { id: 'Progress Bar', label: t.progressBar },
        { id: 'Skeleton', label: t.skeleton }
      ]
    },
    {
      category: t.dataDisplay,
      items: [
        { id: 'Card', label: t.card },
        { id: 'Avatar', label: t.avatar },
        { id: 'Table', label: t.table },
        { id: 'List', label: t.list },
        { id: 'Tooltip', label: t.tooltip }
      ]
    }
  ];

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const activeDimension = dimensions.find(d => d.id === selectedDimension);

  return (
    <aside className={`w-[240px] ${theme === 'dark' ? 'bg-[#1A1F2E]' : 'bg-white'} rounded-xl flex flex-col overflow-hidden relative z-[1] shadow-sm`}>
      {/* Selectors Section */}
      <div className={`p-3 ${theme === 'dark' ? 'border-[#2D3748]' : 'border-[#E5E7EB]'} border-b`}>
        <h3 className={`text-[11px] font-semibold mb-2.5 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'} uppercase tracking-wider`}>
          {language === 'en' ? 'Configuration' : 'Configuración'}
        </h3>
        
        <div className="space-y-3">
          {/* Device Selector */}
          <div>
            <label className={`text-[11px] mb-1.5 block ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'} uppercase tracking-wide`}>
              {language === 'en' ? 'Device' : 'Dispositivo'}
            </label>
            <div className={`flex gap-1 ${theme === 'dark' ? 'bg-[#0F1419]' : 'bg-[#F3F4F6]'} rounded-lg p-1`}>
              {[
                { id: 'web' as const, icon: Monitor, tooltip: language === 'en' ? 'Web Desktop' : 'Web Escritorio' },
                { id: 'app' as const, icon: Smartphone, tooltip: language === 'en' ? 'Mobile App' : 'App Móvil' },
                { id: 'tv' as const, icon: Tv, tooltip: language === 'en' ? 'Smart TV' : 'TV Inteligente' },
                { id: 'iot' as const, icon: Cpu, tooltip: language === 'en' ? 'IoT Devices' : 'Dispositivos IoT' }
              ].map((device) => {
                const DeviceIcon = device.icon;
                return (
                  <Tooltip key={device.id} content={device.tooltip} position="bottom">
                    <button
                      onClick={() => setSelectedDevice(device.id)}
                      className={`p-1.5 rounded-md transition-all ${
                        selectedDevice === device.id
                          ? theme === 'dark' 
                            ? 'bg-[#2D3748] text-white shadow-sm' 
                            : 'bg-white text-[#111827] shadow-sm'
                          : theme === 'dark'
                            ? 'text-[#9CA3AF] hover:text-white'
                            : 'text-[#6B7280] hover:text-[#111827]'
                      }`}
                    >
                      <DeviceIcon className="w-3.5 h-3.5 mx-auto" />
                    </button>
                  </Tooltip>
                );
              })}
            </div>
          </div>

          {/* Layer Selector (formerly Dimensions) */}
          <div>
            <label className={`text-[11px] mb-1.5 block ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'} uppercase tracking-wide`}>
              {language === 'en' ? 'Layer' : 'Capa'}
            </label>
            <select
              value={selectedDimension}
              onChange={(e) => setSelectedDimension(e.target.value)}
              className={`w-full pl-2.5 pr-10 py-1.5 appearance-none ${
                theme === 'dark' 
                  ? 'bg-[#0F1419] border-[#2D3748] text-white' 
                  : 'bg-white border-[#E5E7EB] text-[#111827]'
              } border rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='${theme === 'dark' ? '%239CA3AF' : '%236B7280'}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.2em'
              }}
            >
              {dimensions.map(dimension => (
                <option key={dimension.id} value={dimension.id}>
                  {dimension.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Active Dimension Info Banner */}
      {activeDimension && (
        <div className={`px-3 py-2 ${
          theme === 'dark' 
            ? 'bg-[#1E3A8A]/20 border-[#1E40AF]/30' 
            : 'bg-[#EFF6FF] border-[#BFDBFE]'
        } border-b flex items-start gap-2`}>
          <activeDimension.icon className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
            theme === 'dark' ? 'text-[#60A5FA]' : 'text-[#3B82F6]'
          }`} />
          <div className="flex-1 min-w-0">
            <p className={`text-[11px] font-medium ${
              theme === 'dark' ? 'text-[#93C5FD]' : 'text-[#1E40AF]'
            } uppercase tracking-wide`}>
              {activeDimension.label}
            </p>
            <p className={`text-[11px] mt-0.5 ${
              theme === 'dark' ? 'text-[#BFDBFE]' : 'text-[#1E40AF]'
            } opacity-80`}>
              {activeDimension.description}
            </p>
          </div>
        </div>
      )}

      {/* Content Section - Conditional Rendering Based on Dimension */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedDimension === 'components' ? (
          <>
            {/* Search for Components */}
            <div className={`p-3 ${theme === 'dark' ? 'border-[#2D3748]' : 'border-[#E5E7EB]'} border-b`}>
              <div className="relative">
                <Search className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${theme === 'dark' ? 'text-[#6B7280]' : 'text-[#9CA3AF]'}`} />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-8 pr-3 py-1.5 ${
                    theme === 'dark' 
                      ? 'bg-[#0F1419] border-[#2D3748] text-white placeholder:text-[#6B7280]' 
                      : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF]'
                  } border rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent transition-all`}
                />
              </div>
            </div>

            {/* Component List with Scroll */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden py-1 px-2">
              {components.map(({ category, items }) => {
                const isExpanded = expandedCategories.includes(category);
                const filteredItems = items.filter(item =>
                  item.label.toLowerCase().includes(searchQuery.toLowerCase())
                );

                if (searchQuery && filteredItems.length === 0) return null;

                return (
                  <div key={category} className="mb-0.5">
                    <button
                      onClick={() => toggleCategory(category)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 text-[13px] ${
                        theme === 'dark' 
                          ? 'text-[#9CA3AF] hover:bg-[#2D3748]' 
                          : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                      } transition-colors rounded-md`}
                    >
                      <span className="font-medium truncate">{category}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${
                          isExpanded ? 'rotate-90' : ''
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="py-0.5">
                        {filteredItems.map(item => (
                          <button
                            key={item.id}
                            onClick={() => setSelectedComponent(item.id)}
                            className={`w-full text-left px-6 py-1.5 text-[13px] transition-all duration-200 rounded-md truncate ${
                              selectedComponent === item.id
                                ? theme === 'dark'
                                  ? 'bg-gradient-to-r from-[#8B5CF6]/20 to-[#EC4899]/20 text-[#C084FC] font-medium border-l-2 border-[#8B5CF6]'
                                  : 'bg-gradient-to-r from-[#8B5CF6]/10 to-[#EC4899]/10 text-[#8B5CF6] font-medium border-l-2 border-[#8B5CF6]'
                                : theme === 'dark'
                                  ? 'text-[#D1D5DB] hover:bg-[#2D3748] hover:text-white'
                                  : 'text-[#374151] hover:bg-[#F9FAFB] hover:text-[#8B5CF6]'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            {/* Sub-items for other dimensions */}
            <div className="flex-1 overflow-y-auto py-1">
              {activeDimension?.items.map(item => (
                <div
                  key={item.id}
                  className={`mx-2 mb-1.5 p-2.5 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-[#0F1419] hover:bg-[#2D3748]'
                      : 'bg-[#F9FAFB] hover:bg-[#F3F4F6]'
                  } transition-colors cursor-pointer border ${
                    theme === 'dark' ? 'border-[#2D3748]' : 'border-[#E5E7EB]'
                  }`}
                >
                  <h4 className={`text-[13px] font-medium mb-0.5 ${
                    theme === 'dark' ? 'text-white' : 'text-[#111827]'
                  }`}>
                    {item.label}
                  </h4>
                  <p className={`text-[11px] ${
                    theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                  }`}>
                    {item.description}
                  </p>
                </div>
              ))}
              
              {/* Coming Soon Message */}
              <div className={`mx-3 mt-4 p-3 rounded-lg border-2 border-dashed ${
                theme === 'dark'
                  ? 'border-[#2D3748] bg-[#0F1419]'
                  : 'border-[#E5E7EB] bg-[#F9FAFB]'
              }`}>
                <p className={`text-[13px] text-center ${
                  theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                }`}>
                  {language === 'en' 
                    ? '🚧 Coming Soon' 
                    : '🚧 Próximamente'}
                </p>
                <p className={`text-[11px] text-center mt-1.5 ${
                  theme === 'dark' ? 'text-[#6B7280]' : 'text-[#9CA3AF]'
                }`}>
                  {language === 'en'
                    ? 'This dimension is under development'
                    : 'Esta dimensión está en desarrollo'}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Info Footer */}
      <div className={`p-3 ${
        theme === 'dark' 
          ? 'border-[#2D3748] bg-[#0F1419]' 
          : 'border-[#E5E7EB] bg-[#F9FAFB]'
      } border-t`}>
        <p className="text-[11px] text-[#6B7280]">
          <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>{t.wcagStandard}</span>
          <br />
          {t.realtimeValidation}
        </p>
      </div>
    </aside>
  );
}