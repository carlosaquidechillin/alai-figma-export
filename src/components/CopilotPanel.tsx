import { useState, useRef, useEffect } from 'react';
import { Sparkles, Upload, Link as LinkIcon, Wand2, Copy, Check, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { getCopilotResponse, analyzeImage, getMagicFixSuggestions } from '../utils/copilotSimulation';
import { sendMessage } from '../services/geminiService';
import { HistoryDropdown } from './HistoryDropdown';
import { AllyInputBar } from './AllyInputBar';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface CopilotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  componentContext: {
    type: string;
    state: string;
    validation: any;
    conformanceLevel: string;
  };
  onSendMessage: (message: string) => void;
  onAttachment: () => void;
}

export function CopilotPanel({ isOpen, onClose, componentContext, onSendMessage, onAttachment }: CopilotPanelProps) {
  const { theme, language } = useApp();
  const t = translations[language];
  
  const [activeTab, setActiveTab] = useState<'chat' | 'analyze'>('chat');
  const [historyDropdownOpen, setHistoryDropdownOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: language === 'en' 
        ? `Hi! I'm Ally, your accessibility copilot. I'm currently analyzing the **${componentContext.type}** component you're viewing.\n\nI have access to its full accessibility validation (contrast ratios, sizes, WCAG compliance) and can answer specific questions about THIS component.\n\nTry asking:\n• "What happens if I remove the text?"\n• "How can I improve the contrast?"\n• "Is this size accessible?"\n\nWhat would you like to know?`
        : `¡Hola! Soy Ally, tu copiloto de accesibilidad. Estoy analizando el componente **${componentContext.type}** que estás viendo.\n\nTengo acceso a su validación completa de accesibilidad (ratios de contraste, tamaños, cumplimiento WCAG) y puedo responder preguntas específicas sobre ESTE componente.\n\nPrueba preguntar:\n• "¿Qué pasa si elimino el texto?"\n• "¿Cómo puedo mejorar el contraste?"\n• "¿Este tamaño es accesible?"\n\n¿Qué te gustaría saber?`,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [figmaUrl, setFigmaUrl] = useState('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showMagicFixes, setShowMagicFixes] = useState(false);
  const [magicFixes, setMagicFixes] = useState<any[]>([]);
  const [copiedFix, setCopiedFix] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prevMessagesLengthRef = useRef(messages.length);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Only scroll if a new message was added (not on initial mount)
    if (messages.length > prevMessagesLengthRef.current) {
      scrollToBottom();
    }
    prevMessagesLengthRef.current = messages.length;
  }, [messages]);

  // Handle incoming messages from AllyInputBar
  const handleUserMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    // Add user message to chat
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Call Gemini API with conversation history
      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const aiResponse = await sendMessage(
        messageText,
        componentContext,
        conversationHistory,
        language
      );

      // Add AI response to chat
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Fallback error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: language === 'en'
          ? 'Sorry, I encountered an error. Please try again.'
          : 'Lo siento, encontré un error. Por favor intenta de nuevo.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        setUploadedImage(imageUrl);
        analyzeUploadedImage(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeUploadedImage = (imageUrl: string) => {
    setIsTyping(true);
    setShowMagicFixes(false);
    setTimeout(() => {
      const result = analyzeImage(componentContext, language);
      setAnalysisResult(result);
      setIsTyping(false);
    }, 2000);
  };

  const analyzeFigmaUrl = () => {
    if (!figmaUrl.trim()) return;
    
    setIsTyping(true);
    setShowMagicFixes(false);
    setTimeout(() => {
      const result = analyzeImage(componentContext, language);
      setAnalysisResult(result);
      setIsTyping(false);
    }, 2000);
  };

  const handleMagicFix = () => {
    setIsTyping(true);
    setTimeout(() => {
      const fixes = getMagicFixSuggestions(componentContext, language);
      setMagicFixes(fixes);
      setShowMagicFixes(true);
      setIsTyping(false);
    }, 1500);
  };

  const copyFixToClipboard = (fix: any) => {
    const cssCode = `/* ${fix.title} */\n${fix.changes.map((change: any) => change.code).join('\n\n')}`;
    
    navigator.clipboard.writeText(cssCode);
    setCopiedFix(fix.id);
    setTimeout(() => setCopiedFix(null), 2000);
  };

  const hasIssues = analysisResult?.issues?.some((issue: any) => 
    issue.severity === 'error' || issue.severity === 'warning'
  );

  if (!isOpen) return null;

  const handleSelectSession = (sessionId: string) => {
    console.log('Selected session:', sessionId);
    // TODO: Load session data
  };

  return (
    <div className="w-[420px] h-full z-30">
      {/* Outer Glow Effect - Subtle */}
      <div className="absolute -inset-2 bg-gradient-to-br from-[#EC4899]/20 via-[#8B5CF6]/20 to-[#A855F7]/20 blur-xl opacity-50 animate-pulse rounded-xl" 
        style={{ animationDuration: '3s' }} 
      />
      
      {/* Main Panel with Animated Gradient Border */}
      <div className={`
        relative h-full flex flex-col rounded-xl overflow-hidden
        ${theme === 'dark' ? 'bg-[#1A1F2E]' : 'bg-white'}
        shadow-sm backdrop-blur-xl
      `}>
        {/* Animated Gradient Border */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#EC4899] via-[#8B5CF6] to-[#EC4899] opacity-100 animate-gradient" 
          style={{ 
            backgroundSize: '200% 200%',
            animation: 'gradient 3s ease infinite'
          }} 
        />
        <div className={`
          absolute inset-[1px] rounded-xl
          ${theme === 'dark' ? 'bg-[#1A1F2E]' : 'bg-white'}
        `} />
        
        {/* Content (with relative positioning to be above the border) */}
        <div className="relative h-full flex flex-col">
          {/* Header */}
          <div className={`px-4 py-3 ${
            theme === 'dark' ? 'border-[#2D3748]' : 'border-[#E5E7EB]'
          } border-b`}>
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-gradient-to-br from-[#EC4899] to-[#8B5CF6] rounded-lg shadow-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <h2 className={`text-[14px] font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                    {language === 'en' ? 'Ally Assistant' : 'Asistente Ally'}
                  </h2>
                  <span className="text-sm">✨</span>
                </div>
                <p className={`text-[11px] ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                  {language === 'en' ? `Context: ${componentContext.type}` : `Contexto: ${componentContext.type}`}
                </p>
              </div>
              
              {/* History Button */}
              <div className="relative">
                <button
                  onClick={() => setHistoryDropdownOpen(!historyDropdownOpen)}
                  className={`
                    p-2 rounded-lg transition-all
                    ${historyDropdownOpen
                      ? 'bg-[#8B5CF6] text-white'
                      : theme === 'dark'
                        ? 'hover:bg-[#2D3748] text-[#9CA3AF] hover:text-white'
                        : 'hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]'
                    }
                  `}
                  title={language === 'en' ? 'Recent Sessions' : 'Sesiones Recientes'}
                >
                  <Clock className="w-4 h-4" />
                </button>
                
                {/* History Dropdown */}
                <HistoryDropdown 
                  isOpen={historyDropdownOpen}
                  onClose={() => setHistoryDropdownOpen(false)}
                  onSelectSession={handleSelectSession}
                />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className={`flex pl-0.5 ${
            theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'
          } border-b`}>
            {[
              { id: 'chat', label: language === 'en' ? 'Chat' : 'Chat', icon: Sparkles },
              { id: 'analyze', label: language === 'en' ? 'Analyze Design' : 'Analizar Diseño', icon: Upload }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? theme === 'dark'
                      ? 'text-[#60A5FA] border-b-2 border-[#60A5FA] bg-[#1E3A8A] bg-opacity-20'
                      : 'text-[#3B82F6] border-b-2 border-[#3B82F6] bg-[#EFF6FF]'
                    : theme === 'dark'
                      ? 'text-[#9CA3AF] hover:text-white hover:bg-[#374151]'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </div>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            {/* Chat Tab */}
            {activeTab === 'chat' && (
              <div className="h-full flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 pb-4 space-y-4">
                  {messages.map(message => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          message.role === 'user'
                            ? 'bg-[#3B82F6] text-white'
                            : theme === 'dark'
                              ? 'bg-[#374151] text-[#E5E7EB]'
                              : 'bg-[#F3F4F6] text-[#111827]'
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                        <p className={`text-xs mt-2 ${
                          message.role === 'user' 
                            ? 'text-blue-100' 
                            : theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                        }`}>
                          {message.timestamp.toLocaleTimeString(language === 'en' ? 'en-US' : 'es-ES', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className={`rounded-2xl px-4 py-3 ${
                        theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F3F4F6]'
                      }`}>
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-[#6B7280] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-[#6B7280] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-[#6B7280] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Input Bar - Docked at bottom */}
                <div className={`px-6 py-4 border-t ${
                  theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'
                }`}>
                  <AllyInputBar 
                    onSendMessage={handleUserMessage}
                    onAttachment={onAttachment}
                    componentType={componentContext.type}
                    componentState={componentContext.state}
                  />
                </div>
              </div>
            )}

            {/* Analyze Tab */}
            {activeTab === 'analyze' && (
              <div className="h-full overflow-y-auto p-6 space-y-6">
                {!showMagicFixes ? (
                  <>
                    <div>
                      <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        {language === 'en' ? 'Upload Component Screenshot' : 'Subir Captura del Componente'}
                      </h3>
                      
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full p-8 border-2 border-dashed rounded-xl transition-all ${
                          theme === 'dark'
                            ? 'border-[#4B5563] hover:border-[#60A5FA] hover:bg-[#374151]'
                            : 'border-[#D1D5DB] hover:border-[#3B82F6] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        <Upload className={`w-12 h-12 mx-auto mb-3 ${
                          theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                        }`} />
                        <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                          {language === 'en' ? 'Click to upload' : 'Clic para subir'}
                        </p>
                        <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                          PNG, JPG, SVG {language === 'en' ? 'up to' : 'hasta'} 10MB
                        </p>
                      </button>

                      {uploadedImage && (
                        <div className="mt-4">
                          <img src={uploadedImage} alt="Uploaded" className="w-full rounded-lg border border-[#E5E7EB]" />
                        </div>
                      )}
                    </div>

                    <div className={`relative ${
                      theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                    }`}>
                      <div className="absolute inset-0 flex items-center">
                        <div className={`w-full border-t ${
                          theme === 'dark' ? 'border-[#374151]' : 'border-[#E5E7EB]'
                        }`} />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className={`px-2 ${theme === 'dark' ? 'bg-[#1F2937]' : 'bg-white'}`}>
                          {language === 'en' ? 'or' : 'o'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        {language === 'en' ? 'Analyze Figma Frame' : 'Analizar Frame de Figma'}
                      </h3>
                      
                      <div className="flex gap-2">
                        <div className="flex-1 relative">
                          <LinkIcon className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                            theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                          }`} />
                          <input
                            type="text"
                            value={figmaUrl}
                            onChange={(e) => setFigmaUrl(e.target.value)}
                            placeholder="https://figma.com/file/..."
                            className={`w-full pl-10 pr-4 py-3 rounded-lg text-sm ${
                              theme === 'dark'
                                ? 'bg-[#374151] border-[#4B5563] text-white placeholder:text-[#9CA3AF]'
                                : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF]'
                            } border focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent`}
                          />
                        </div>
                        <button
                          onClick={analyzeFigmaUrl}
                          disabled={!figmaUrl.trim()}
                          className="px-6 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                        >
                          {language === 'en' ? 'Analyze' : 'Analizar'}
                        </button>
                      </div>
                    </div>

                    {isTyping && (
                      <div className={`p-6 rounded-xl ${
                        theme === 'dark' ? 'bg-[#374151]' : 'bg-[#F9FAFB]'
                      }`}>
                        <div className="flex items-center gap-3">
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-[#3B82F6] border-t-transparent" />
                          <p className={theme === 'dark' ? 'text-[#E5E7EB]' : 'text-[#111827]'}>
                            {language === 'en' ? 'Analyzing component...' : 'Analizando componente...'}
                          </p>
                        </div>
                      </div>
                    )}

                    {analysisResult && !isTyping && (
                      <>
                        <div className={`p-6 rounded-xl border ${
                          theme === 'dark' 
                            ? 'bg-[#374151] border-[#4B5563]' 
                            : 'bg-[#F9FAFB] border-[#E5E7EB]'
                        }`}>
                          <div className="flex items-center justify-between mb-4">
                            <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                              {language === 'en' ? 'Analysis Results' : 'Resultados del Análisis'}
                            </h4>
                            {hasIssues && (
                              <div className="flex items-center gap-2 text-xs">
                                <AlertCircle className="w-4 h-4 text-[#F59E0B]" />
                                <span className={theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}>
                                  {analysisResult.issues.filter((i: any) => i.severity === 'error' || i.severity === 'warning').length} {language === 'en' ? 'issues found' : 'problemas encontrados'}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="space-y-3">
                            {analysisResult.issues.map((issue: any, index: number) => (
                              <div key={index} className="flex items-start gap-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                                  issue.severity === 'error' ? 'bg-[#FEE2E2] text-[#EF4444]' :
                                  issue.severity === 'warning' ? 'bg-[#FEF3C7] text-[#F59E0B]' :
                                  issue.severity === 'success' ? 'bg-[#D1FAE5] text-[#10B981]' :
                                  'bg-[#DBEAFE] text-[#3B82F6]'
                                }`}>
                                  {issue.severity === 'error' ? '✕' : issue.severity === 'warning' ? '⚠' : issue.severity === 'success' ? '✓' : 'ℹ'}
                                </div>
                                <div className="flex-1">
                                  <p className={`font-medium text-sm ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                                    {issue.title}
                                  </p>
                                  <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                                    {issue.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {hasIssues && (
                          <button
                            onClick={handleMagicFix}
                            disabled={isTyping}
                            className="w-full py-4 px-6 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            <Wand2 className="w-5 h-5" />
                            {language === 'en' ? 'Generate Magic Fixes' : 'Generar Arreglos Mágicos'}
                          </button>
                        )}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {/* Magic Fixes View */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                        {language === 'en' ? 'Magic Fixes' : 'Arreglos Mágicos'}
                      </h3>
                      <button
                        onClick={() => setShowMagicFixes(false)}
                        className={`text-sm ${
                          theme === 'dark' ? 'text-[#60A5FA] hover:text-[#93C5FD]' : 'text-[#3B82F6] hover:text-[#2563EB]'
                        }`}
                      >
                        ← {language === 'en' ? 'Back to Analysis' : 'Volver al Análisis'}
                      </button>
                    </div>

                    <div className={`p-4 rounded-xl ${
                      theme === 'dark' ? 'bg-[#1E3A8A]' : 'bg-[#EFF6FF]'
                    }`}>
                      <p className={`text-sm ${theme === 'dark' ? 'text-[#BFDBFE]' : 'text-[#1E40AF]'}`}>
                        <Wand2 className="w-4 h-4 inline mr-2" />
                        {language === 'en' 
                          ? 'AI-generated fixes based on your design analysis'
                          : 'Correcciones generadas por IA basadas en el análisis de tu diseño'}
                      </p>
                    </div>

                    {magicFixes.map((fix) => (
                      <div
                        key={fix.id}
                        className={`p-6 rounded-xl border ${
                          theme === 'dark' 
                            ? 'bg-[#374151] border-[#4B5563]' 
                            : 'bg-white border-[#E5E7EB]'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-[#111827]'}`}>
                              {fix.title}
                            </h4>
                            <p className={`text-sm ${theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}`}>
                              {fix.description}
                            </p>
                          </div>
                          <button
                            onClick={() => copyFixToClipboard(fix)}
                            className={`p-2 rounded-lg transition-colors ${
                              theme === 'dark' 
                                ? 'hover:bg-[#4B5563] text-[#9CA3AF]' 
                                : 'hover:bg-[#F3F4F6] text-[#6B7280]'
                            }`}
                            title={language === 'en' ? 'Copy code' : 'Copiar código'}
                          >
                            {copiedFix === fix.id ? (
                              <Check className="w-4 h-4 text-[#10B981]" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>

                        <div className="space-y-3 mb-4">
                          {fix.changes.map((change: any, index: number) => (
                            <div key={index} className={`p-3 rounded-lg ${
                              theme === 'dark' ? 'bg-[#1F2937]' : 'bg-[#F9FAFB]'
                            }`}>
                              <p className={`text-xs font-medium mb-2 ${
                                theme === 'dark' ? 'text-[#60A5FA]' : 'text-[#3B82F6]'
                              }`}>
                                {change.property}
                              </p>
                              <div className="flex items-center gap-3 text-sm">
                                <span className={`line-through ${
                                  theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                                }`}>
                                  {change.before}
                                </span>
                                <span className={theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'}>→</span>
                                <span className={`font-medium ${
                                  theme === 'dark' ? 'text-[#10B981]' : 'text-[#059669]'
                                }`}>
                                  {change.after}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {fix.preview && (
                          <div>
                            <p className={`text-xs font-medium mb-2 ${
                              theme === 'dark' ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
                            }`}>
                              {language === 'en' ? 'Preview:' : 'Vista Previa:'}
                            </p>
                            <div className={`p-6 rounded-lg flex items-center justify-center ${
                              theme === 'dark' ? 'bg-[#1F2937]' : 'bg-white'
                            }`}>
                              <button
                                className={fix.preview.className}
                                style={fix.preview.style}
                              >
                                {fix.preview.content}
                              </button>
                            </div>
                          </div>
                        )}

                        <div className={`mt-4 p-3 rounded-lg ${
                          theme === 'dark' ? 'bg-[#1E3A8A]' : 'bg-[#DBEAFE]'
                        }`}>
                          <p className={`text-xs ${theme === 'dark' ? 'text-[#93C5FD]' : 'text-[#1E40AF]'}`}>
                            💡 {fix.impact}
                          </p>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}