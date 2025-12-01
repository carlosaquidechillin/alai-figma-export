import {
  Type,
  Image,
  Square,
  Maximize2,
  Tag,
  Info,
  CircleDot,
  ToggleLeft,
  Minus,
  ChevronDown,
} from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { translations } from "../utils/translations";
import { ValidationBadge } from "./ValidationBadge";
import {
  getComponentConfig,
  ComponentType,
} from "../utils/componentConfig";
import { useState } from "react";

interface ElementsListProps {
  hoveredArea: string | null;
  setHoveredArea: (area: string | null) => void;
  selectedState: string;
  componentType?: string;
  conformanceLevel: "aa" | "aaa";
}

export function ElementsList({
  hoveredArea,
  setHoveredArea,
  selectedState,
  componentType = "Button",
  conformanceLevel,
}: ElementsListProps) {
  const { theme, language } = useApp();
  const t = translations[language];

  // State for expanded items
  const [expandedItems, setExpandedItems] = useState<
    Set<string>
  >(new Set());

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  // Get configuration and elements for the component
  const config = getComponentConfig(
    componentType as ComponentType,
    language,
  );
  const elements = config.elements(
    conformanceLevel,
    selectedState,
    theme,
  );

  // Map icon names to icon components
  const iconMap: Record<string, any> = {
    text: Type,
    icon: Image,
    background: Square,
    target: Maximize2,
    label: Tag,
    tooltipIcon: Info,
    input: Square,
    helperText: Type,
    checkbox: Square,
    radio: CircleDot,
    track: ToggleLeft,
    thumb: CircleDot,
    underline: Minus,
    title: Type,
    border: Square,
    button: Square,
  };

  return (
    <div
      data-elements-list="true"
      className={`w-full xl:w-[340px] ${
        theme === "dark"
          ? "bg-[#1F2937] border-[#374151]"
          : "bg-white border-[#E5E7EB]"
      } rounded-2xl shadow-sm border overflow-hidden flex flex-col`}
    >
      {/* Header */}
      <div
        className={`px-6 py-4 ${
          theme === "dark"
            ? "border-[#374151]"
            : "border-[#E5E7EB]"
        } border-b`}
      >
        <h3
          className={`font-medium ${theme === "dark" ? "text-white" : "text-[#111827]"}`}
        >
          {language === "en"
            ? "Component Elements"
            : "Elementos del Componente"}
        </h3>
        <p
          className={`text-xs mt-1 ${theme === "dark" ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}
        >
          {language === "en"
            ? "Click to expand details for each element"
            : "Haz clic para expandir detalles de cada elemento"}
        </p>
      </div>

      {/* Elements List */}
      <div className="flex-1 p-4 space-y-3 relative">
        {elements.map((element) => {
          const Icon = iconMap[element.id];
          const isHovered = hoveredArea === element.id;
          const isExpanded = expandedItems.has(element.id);

          return (
            <div key={element.id} className="relative">
              <button
                className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                  isHovered || isExpanded
                    ? `${element.bgColor} bg-opacity-10 border-opacity-100 shadow-md`
                    : theme === "dark"
                      ? "bg-[#374151] border-[#374151] hover:border-[#4B5563]"
                      : "bg-[#F9FAFB] border-[#E5E7EB] hover:border-[#D1D5DB]"
                }`}
                style={
                  isHovered || isExpanded
                    ? { borderColor: element.color }
                    : {}
                }
                onMouseEnter={() => setHoveredArea(element.id)}
                onMouseLeave={() => setHoveredArea(null)}
                onClick={() => toggleExpanded(element.id)}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${element.bgColor} bg-opacity-${isHovered || isExpanded ? "100" : "20"} transition-all`}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{
                        color:
                          isHovered || isExpanded
                            ? "white"
                            : element.color,
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        theme === "dark"
                          ? "text-white"
                          : "text-[#111827]"
                      }`}
                    >
                      {element.label}
                    </p>
                    <p
                      className={`text-xs ${
                        theme === "dark"
                          ? "text-[#9CA3AF]"
                          : "text-[#6B7280]"
                      }`}
                    >
                      {element.data.ratio}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      } ${theme === "dark" ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}
                    />
                  </div>
                </div>
              </button>

              {/* Expanded details for small viewports */}
              {isExpanded && (
                <div
                  className={`mt-2 p-4 rounded-lg border ${
                    theme === "dark"
                      ? "bg-[#111827] border-[#374151]"
                      : "bg-[#F9FAFB] border-[#E5E7EB]"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-medium ${
                          theme === "dark"
                            ? "text-[#D1D5DB]"
                            : "text-[#6B7280]"
                        }`}
                      >
                        {language === "en"
                          ? "Ratio"
                          : "Proporción"}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          theme === "dark"
                            ? "text-white"
                            : "text-[#111827]"
                        }`}
                      >
                        {element.data.ratio}
                      </span>
                    </div>
                    <div
                      className={`pt-2 border-t ${
                        theme === "dark"
                          ? "border-[#374151]"
                          : "border-[#E5E7EB]"
                      }`}
                    >
                      <p
                        className={`text-xs ${
                          theme === "dark"
                            ? "text-[#9CA3AF]"
                            : "text-[#6B7280]"
                        }`}
                      >
                        {element.id === "text"
                          ? t.textContrastReq[selectedState]
                          : element.id === "icon"
                            ? t.iconContrastReq[selectedState]
                            : element.id === "background"
                              ? t.backgroundContrastReq[
                                  selectedState
                                ]
                              : t.targetSizeReq[selectedState]}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}