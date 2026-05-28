import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Mic, MicOff, Sparkles, User, Bot, HelpCircle, 
  Clock, Calendar, DollarSign, MapPin, Tag, CheckCircle2, Ticket
} from 'lucide-react';
import { resolveAIChatResponse } from '../data/bookingData';

export default function AIAssistant({ setActiveTab, setBookingPrefill, addToast }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I am your AI Booking Assistant. I can check service availability slots, list our pricing menus, apply discount coupon codes, locate our facility, or guide you through creating a booking. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
      data: null
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const chatEndRef = useRef(null);
  const recognitionTimeoutRef = useRef(null);

  const suggestedQuestions = [
    { text: "Available slots today?", prompt: "Are there any available slots today?" },
    { text: "What are your prices?", prompt: "What are your prices?" },
    { text: "Where are you located?", prompt: "Where are you located?" },
    { text: "Any current offers?", prompt: "Are there any current offers?" },
    { text: "How can I book?", prompt: "How can I book an appointment?" },
    { text: "Cancellation rules?", prompt: "What are the cancellation rules?" }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    const userTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: userTime,
      type: 'text',
      data: null
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const response = resolveAIChatResponse(textToSend);
      const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.text,
        timestamp: botTime,
        type: response.type,
        data: response.data
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestClick = (prompt) => {
    if (isListening || isTyping) return;
    handleSendMessage(prompt);
  };

  const startVoiceInput = () => {
    if (isTyping) return;
    setIsListening(true);
    addToast({
      title: 'Voice Control Active',
      message: 'Listening for appointment request...',
      type: 'info'
    });

    const voiceQuestions = [
      "Are there available slots today?",
      "Show me the pricing menu",
      "Any coupons or discount offers?",
      "How do I book?",
      "Where are you located?"
    ];

    recognitionTimeoutRef.current = setTimeout(() => {
      setIsListening(false);
      const randomPrompt = voiceQuestions[Math.floor(Math.random() * voiceQuestions.length)];
      setQuery(randomPrompt);
      
      addToast({
        title: 'Voice Recognized',
        message: `Transcribed: "${randomPrompt}"`,
        type: 'success'
      });

      setTimeout(() => {
        handleSendMessage(randomPrompt);
      }, 500);
    }, 3000);
  };

  const stopVoiceInput = () => {
    if (recognitionTimeoutRef.current) {
      clearTimeout(recognitionTimeoutRef.current);
    }
    setIsListening(false);
    addToast({
      title: 'Voice Cancelled',
      message: 'Speech input cancelled.',
      type: 'info'
    });
  };

  const handleBookNowShortcut = (serviceId) => {
    setBookingPrefill(serviceId);
    setActiveTab('scheduler');
    addToast({
      title: 'Service prefilled',
      message: 'Opening scheduler with choice prefilled.',
      type: 'success'
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 h-[calc(100vh-6rem)] flex flex-col">
      
      {/* Header Banner */}
      <div className="mb-4 flex items-center justify-between border-b dark:border-white/5 border-slate-200 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
          </div>
          <div className="text-left">
            <h1 className="font-extrabold text-sm md:text-base text-slate-800 dark:text-white">
              AI Scheduling Concierge
            </h1>
            <span className="text-[10px] text-slate-400 font-mono block">Automating appointments v3.0</span>
          </div>
        </div>

        <button 
          onClick={() => {
            setMessages([
              {
                id: Date.now(),
                sender: 'bot',
                text: "Chat session reset. I'm ready for new booking inquiries. What can I answer for you?",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type: 'text',
                data: null
              }
            ]);
            addToast({
              title: 'History Cleared',
              message: 'AI chat history reset.',
              type: 'info'
            });
          }}
          className="text-xs text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 transition-all"
        >
          Reset Session
        </button>
      </div>

      {/* Main Panel Box */}
      <div className="flex-grow rounded-2xl border dark:border-white/5 border-slate-200 bg-white/30 dark:bg-slate-900/20 backdrop-blur-sm shadow-inner flex flex-col overflow-hidden relative min-h-0">
        
        {/* Messages list */}
        <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex gap-3.5 max-w-full ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
              )}

              <div className="flex flex-col gap-1 max-w-[85%] md:max-w-[70%] text-left">
                <div 
                  className={`p-4 rounded-2xl leading-relaxed text-xs sm:text-sm font-normal shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'dark:bg-slate-950/80 bg-white border dark:border-white/5 border-slate-200/80 dark:text-slate-200 text-slate-800 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {/* Inline Rendering Types */}

                  {/* Slots Rendering */}
                  {msg.sender === 'bot' && msg.type === 'slots' && msg.data && (
                    <div className="mt-4 flex flex-col gap-3">
                      {msg.data.map((srv) => (
                        <div 
                          key={srv.id} 
                          className="p-3 rounded-xl border border-white/5 bg-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
                        >
                          <div>
                            <span className="font-bold text-xs text-white block">{srv.title}</span>
                            <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{srv.category} • {srv.duration}</span>
                          </div>
                          
                          {/* Available Slots Row */}
                          <div className="flex gap-2 flex-wrap items-center">
                            {srv.slots.filter(s => s.status === 'available').slice(0, 2).map((s, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleBookNowShortcut(srv.id)}
                                className="px-2.5 py-1 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 font-bold font-mono text-[9px] cursor-pointer"
                              >
                                {s.time}
                              </button>
                            ))}
                            <button
                              onClick={() => handleBookNowShortcut(srv.id)}
                              className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-[9px] font-bold transition-all cursor-pointer"
                            >
                              Scheduler →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pricing Table Rendering */}
                  {msg.sender === 'bot' && msg.type === 'pricing' && msg.data && (
                    <div className="mt-4 border border-white/5 rounded-xl overflow-hidden text-xs font-mono">
                      <div className="grid grid-cols-3 bg-slate-900 text-slate-400 font-bold p-2.5 uppercase tracking-wide text-[9px]">
                        <span>Service</span>
                        <span>Duration</span>
                        <span className="text-right">Price</span>
                      </div>
                      <div className="divide-y divide-white/5 dark:bg-slate-950">
                        {msg.data.map((srv) => (
                          <div 
                            key={srv.id} 
                            onClick={() => handleBookNowShortcut(srv.id)}
                            className="grid grid-cols-3 p-2.5 text-slate-300 hover:bg-white/5 cursor-pointer transition-colors"
                          >
                            <span className="font-bold truncate text-white">{srv.title}</span>
                            <span>{srv.duration}</span>
                            <span className="text-right font-black text-blue-400">${srv.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Offers Banners */}
                  {msg.sender === 'bot' && msg.type === 'offers' && msg.data && (
                    <div className="mt-4 flex flex-col gap-3">
                      {msg.data.map((off) => (
                        <div 
                          key={off.id}
                          className="rounded-xl overflow-hidden border border-white/5 bg-slate-900/60 p-3 flex gap-3 text-left items-center hover:border-amber-500/30 transition-all"
                        >
                          <img src={off.image} alt={off.title} className="w-14 h-14 object-cover rounded-lg flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-xs text-white truncate block">{off.title}</span>
                              <span className="bg-amber-500/10 text-amber-400 font-bold text-[8px] font-mono border border-amber-500/20 px-1 rounded">{off.discount}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1 leading-normal">{off.desc}</p>
                            <div className="mt-2 flex items-center justify-between text-[9px] font-mono">
                              <span className="text-slate-500 font-bold">CODE: <span className="text-white bg-slate-800 px-1.5 py-0.5 rounded border border-white/5">{off.code}</span></span>
                              <button
                                onClick={() => handleBookNowShortcut(servicesData[0].id)}
                                className="text-blue-400 font-bold hover:underline"
                              >
                                Book Now →
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Location Map Rendering */}
                  {msg.sender === 'bot' && msg.type === 'location' && msg.data && (
                    <div className="mt-4 rounded-xl overflow-hidden border border-white/5 bg-slate-900 p-3 flex flex-col gap-3">
                      
                      {/* Mini Map UI Vector */}
                      <div className="w-full h-32 rounded-lg bg-slate-950 relative border border-white/5 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(rgba(59,130,246,0.06)_1.5px,transparent_1.5px)] [background-size:15px_15px]" />
                        <div className="absolute w-24 h-24 border border-dashed border-blue-500/10 rounded-full animate-pulse-slow" />
                        
                        {/* Office Marker */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                          <div className="relative w-6 h-6 rounded-full bg-blue-600 border border-white flex items-center justify-center shadow-lg">
                            <span className="text-white text-[8px]">✪</span>
                            <div className="absolute inset-0 rounded-full border-2 border-blue-500 animate-ping pointer-events-none" />
                          </div>
                          <span className="text-[7px] text-slate-400 font-mono mt-1 font-bold">OFFICE HUB</span>
                        </div>
                      </div>

                      <div className="text-left text-[11px] font-mono">
                        <span className="font-bold text-white block">Directions Summary</span>
                        <p className="text-slate-400 mt-1">{msg.data.location}</p>
                      </div>
                    </div>
                  )}

                  {/* Booking Suggestion Previews */}
                  {msg.sender === 'bot' && msg.type === 'booking-suggest' && msg.data && (
                    <div className="mt-4 p-3.5 rounded-xl border border-blue-500/20 bg-slate-950 text-left font-sans">
                      <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-blue-400 block mb-1">Recommended Booking</span>
                      <h4 className="font-bold text-xs text-white">{msg.data.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-1">{msg.data.description}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3 font-mono">
                        <span className="text-xs font-black text-white">${msg.data.price}</span>
                        <button
                          onClick={() => handleBookNowShortcut(msg.data.id)}
                          className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] transition-all cursor-pointer"
                        >
                          Book Session Now
                        </button>
                      </div>
                    </div>
                  )}

                </div>

                {/* Footer Timestamp */}
                <div className="flex items-center gap-1 text-[9px] text-slate-500 font-mono mt-1">
                  <Clock className="w-2.5 h-2.5" />
                  <span>{msg.timestamp}</span>
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-blue-600 border border-blue-500 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {/* AI Thinking bubbles */}
          {isTyping && (
            <div className="flex gap-3.5 justify-start">
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 text-white flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-blue-400 animate-bounce" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <div className="p-4 rounded-2xl dark:bg-slate-950/80 bg-white border dark:border-white/5 border-slate-200/80 rounded-tl-none flex items-center gap-1.5 py-3">
                  <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                </div>
                <span className="text-[9px] text-slate-500 font-mono pl-1">Agent is typing...</span>
              </div>
            </div>
          )}

          {/* Voice Input Wave Panel */}
          {isListening && (
            <div className="flex gap-3.5 justify-start">
              <div className="w-8 h-8 rounded-lg bg-blue-600 border border-blue-500 text-white flex items-center justify-center flex-shrink-0">
                <Mic className="w-4 h-4 animate-pulse" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <div className="p-4 rounded-2xl bg-blue-900/10 border border-blue-500/30 rounded-tl-none flex items-center gap-4 py-3">
                  <span className="text-xs text-blue-400 font-bold font-mono animate-pulse">Listening...</span>
                  <div className="flex items-end gap-0.5 h-4.5">
                    {[0.6, 0.9, 0.4, 0.8, 0.5, 0.9, 0.3, 0.7].map((h, i) => (
                      <motion.div 
                        key={i}
                        animate={{ height: [`${h*100}%`, `${(1-h)*100}%`, `${h*100}%`] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                        className="w-0.75 bg-blue-500 rounded-full"
                        style={{ height: `${h*100}%` }}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-[9px] text-slate-500 font-mono pl-1">Speak clearly • Tap mic again to mute</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input panel bar */}
        <div className="p-4 border-t dark:border-white/5 border-slate-200 dark:bg-slate-950/40 bg-slate-50 flex flex-col gap-3 flex-shrink-0">
          
          {/* Quick Prompts list */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none select-none">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                disabled={isListening || isTyping}
                onClick={() => handleSuggestClick(q.prompt)}
                className="flex-shrink-0 px-3 py-1.5 text-[10px] md:text-xs rounded-xl bg-white dark:bg-slate-900 border dark:border-white/5 border-slate-200 dark:text-slate-300 text-slate-600 hover:border-blue-500/40 dark:hover:border-blue-500/30 dark:hover:bg-slate-900/80 hover:text-blue-500 dark:hover:text-blue-400 transition-all font-medium flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <HelpCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>{q.text}</span>
              </button>
            ))}
          </div>

          {/* Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) {
                handleSendMessage(query);
              }
            }}
            className="flex items-center gap-2.5"
          >
            <div className="flex-1 relative rounded-xl border dark:border-white/10 border-slate-200 dark:bg-slate-900/60 bg-white shadow-sm flex items-center px-3.5 py-1.5 focus-within:border-blue-500/80 focus-within:shadow-md transition-all">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isListening || isTyping}
                placeholder={isListening ? "Listening..." : "Ask Booking Agent... (e.g. show gym slots, haircuts price, discounts, map)"}
                className="w-full text-xs sm:text-sm bg-transparent border-0 outline-none text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-0"
              />
              <button
                type="submit"
                disabled={!query.trim() || isListening || isTyping}
                className="p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors disabled:bg-slate-700/30 disabled:text-slate-400 cursor-pointer shrink-0"
                aria-label="Send query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={isListening ? stopVoiceInput : startVoiceInput}
              className={`p-3 rounded-xl border transition-all flex items-center justify-center cursor-pointer shrink-0 ${
                isListening 
                  ? 'bg-red-500/10 border-red-500/50 text-red-500 animate-pulse' 
                  : 'dark:border-white/10 border-slate-200 dark:text-slate-400 text-slate-500 hover:text-blue-500 dark:hover:text-white dark:hover:bg-white/5 hover:bg-slate-100'
              }`}
              aria-label="Mic toggle"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
