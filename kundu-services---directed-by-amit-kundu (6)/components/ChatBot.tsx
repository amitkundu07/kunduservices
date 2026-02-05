
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Message } from '../types.ts';
import { SERVICES, WHATSAPP_NUMBER } from '../constants.tsx';

interface ChatBotProps {
  darkMode: boolean;
}

interface LeadData {
  name?: string;
  phone?: string;
  service?: string;
  requirement?: string;
}

const ChatBot: React.FC<ChatBotProps> = ({ darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0); // 0: Start, 1: Name, 2: Phone, 3: Service, 4: Req, 5: Complete
  const [leadData, setLeadData] = useState<LeadData>({});
  
  const initialGreeting = `🌟 Welcome to KunduServices! 🌟

Hello 👋 
Thank you for contacting KunduServices — One Company. Many Solutions.

We provide reliable and professional services in:
✅ Catering Services
✅ Travel & Transport
✅ Software & IT Management
✅ Construction Services
✅ B2B Solutions
✅ Guitar & Music Services

Our team is here to understand your needs and deliver the best solution with quality and commitment.

To get started, may I know your full name?`;

  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: initialGreeting }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateWhatsAppUrl = (data: LeadData) => {
    const text = `Hello Amit Kundu, 
I am reaching out via your website.

*Customer Details:*
- Name: ${data.name}
- Contact: ${data.phone}
- Interested In: ${data.service}

*Requirement:*
${data.requirement}

(Sent via Website Assistant)`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleSend = async (customInput?: string) => {
    const val = customInput || input;
    if (!val.trim() || isLoading) return;

    const userMsg = val.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      let responseText = "";
      
      if (step === 0) {
        setLeadData(prev => ({ ...prev, name: userMsg }));
        setStep(1);
        responseText = `Nice to meet you, ${userMsg}! May I have your phone number or WhatsApp number for our records?`;
      } else if (step === 1) {
        setLeadData(prev => ({ ...prev, phone: userMsg }));
        setStep(2);
        responseText = `Thank you. Which service are you interested in today? You can select one from the options below.`;
      } else if (step === 2) {
        setLeadData(prev => ({ ...prev, service: userMsg }));
        setStep(3);
        responseText = `Excellent. Could you please share some brief details about your requirement for ${userMsg}?`;
      } else if (step === 3) {
        setLeadData(prev => ({ ...prev, requirement: userMsg }));
        setStep(4);
        responseText = `Perfect! I've gathered all your information. To finalize your inquiry and speak directly with Amit Kundu, please click the button below to send this via WhatsApp.`;
      } else {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [...messages.map(m => m.text), userMsg].join('\n'),
          config: {
            systemInstruction: `You are the AI Assistant for Kundu Services directed by Amit Kundu. 
            User info captured: ${JSON.stringify(leadData)}. 
            Be professional, helpful, and encourage the user to use the WhatsApp button to confirm their details.`,
            temperature: 0.7,
          },
        });
        responseText = response.text || "I'm ready to help! Please use the WhatsApp button to finalize your business inquiry.";
      }

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm experiencing a minor connection issue. Please use the WhatsApp button at the bottom right to contact us directly!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const selectService = (serviceName: string) => {
    handleSend(serviceName);
  };

  return (
    <div className="fixed bottom-8 left-8 z-50">
      {isOpen ? (
        <div className={`w-[350px] md:w-[400px] h-[550px] flex flex-col rounded-[35px] border shadow-2xl overflow-hidden transition-all duration-300 ${
          darkMode ? 'bg-[#0a0a0a] border-white/10' : 'bg-white border-gray-200'
        }`}>
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-between text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <i className="fas fa-robot text-lg"></i>
              </div>
              <div>
                <p className="font-black text-sm uppercase tracking-wider">Kundu Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <p className="text-[10px] font-bold opacity-80 uppercase">Active Now</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/10 transition-colors flex items-center justify-center">
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-hide">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-br-none shadow-md' 
                    : darkMode 
                      ? 'bg-white/5 text-gray-200 border border-white/5 rounded-bl-none shadow-sm' 
                      : 'bg-gray-100 text-gray-800 rounded-bl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>

                {/* Service chips shown at step 2 */}
                {msg.role === 'model' && step === 2 && i === messages.length - 1 && (
                  <div className="mt-4 grid grid-cols-2 gap-2 w-full">
                    {SERVICES.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => selectService(s.title)}
                        className={`text-[10px] font-bold py-2 px-3 rounded-xl border transition-all text-left flex items-center gap-2 ${
                          darkMode 
                          ? 'border-white/10 bg-white/5 hover:bg-cyan-500/20 hover:border-cyan-500 text-cyan-400' 
                          : 'border-gray-200 bg-gray-50 hover:bg-cyan-50 text-cyan-700'
                        }`}
                      >
                        <i className={`${s.icon} text-xs`}></i>
                        {s.title}
                      </button>
                    ))}
                  </div>
                )}

                {/* Final Button at step 4 */}
                {msg.role === 'model' && step === 4 && i === messages.length - 1 && (
                  <div className="mt-4 w-full">
                    <a 
                      href={generateWhatsAppUrl(leadData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all animate-bounce-subtle"
                    >
                      <i className="fab fa-whatsapp text-lg"></i>
                      Confirm Details on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className={`p-4 rounded-2xl ${darkMode ? 'bg-white/5' : 'bg-gray-100'} flex gap-1.5`}>
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className={`p-5 border-t ${darkMode ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-gray-50'}`}>
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={step === 4 ? "Information secured..." : "Type here..."}
                disabled={step === 4}
                className={`w-full pl-5 pr-14 py-4 rounded-2xl text-sm outline-none transition-all shadow-inner ${
                  darkMode ? 'bg-black/40 focus:bg-black/60 text-white' : 'bg-white focus:bg-gray-50 text-gray-900'
                } ${step === 4 ? 'opacity-50' : ''}`}
              />
              <button 
                onClick={() => handleSend()}
                disabled={step === 4}
                className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  input.trim() ? 'bg-cyan-500 text-white shadow-lg' : 'text-gray-400'
                }`}
              >
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className={`w-16 h-16 rounded-[24px] flex items-center justify-center text-2xl shadow-2xl transition-all hover:scale-110 active:scale-95 group relative overflow-hidden ${
            darkMode ? 'bg-white/5 border border-white/10 text-cyan-400' : 'bg-white border border-gray-200 text-cyan-600'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <i className="fas fa-comment-dots relative z-10"></i>
          <span className="absolute left-20 top-1/2 -translate-y-1/2 bg-black text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 whitespace-nowrap shadow-2xl">
            Professional Assistance
          </span>
        </button>
      )}
      <style>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle { animation: bounce-subtle 2s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default ChatBot;
