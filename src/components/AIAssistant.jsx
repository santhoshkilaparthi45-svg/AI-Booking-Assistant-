import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Mic, MicOff, Sparkles, User, Bot, HelpCircle, 
  Clock, BedDouble, Utensils, Navigation, CloudSun, CalendarCheck, Check
} from 'lucide-react';
import { resolveAIChatResponse } from '../data/travelData';

export default function AIAssistant({ setActiveTab, setBookingPrefill, addToast }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Welcome to Royal Haven Resort! I am your AI Travel & Stay Assistant. I can check room availability, recommend nearby attractions, detail our restaurant menu, explain policies, or book a reservation. What can I assist you with today?",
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
    { text: "What rooms are available?", prompt: "What rooms are available?" },
    { text: "Show price for deluxe room", prompt: "Show price for deluxe room" },
    { text: "Nearby tourist places?", prompt: "What are some nearby tourist places?" },
    { text: "What food is available?", prompt: "What food is available?" },
    { text: "Early check-in allowed?", prompt: "Is early check-in allowed?" }
  ];

  // Scroll to bottom whenever messages list changes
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

    // Simulate AI thinking and replying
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
      title: 'Voice Assistant Active',
      message: 'Listening for guest concierge request...',
      type: 'info'
    });

    const voiceQuestions = [
      "Show price for deluxe room",
      "Are there early check-in options?",
      "Recommend some food and vegetarian dishes",
      "Nearby tourist places and distance",
      "Is wifi high speed?"
    ];

    // Simulate speech-to-text transcription after 3 seconds
    recognitionTimeoutRef.current = setTimeout(() => {
      setIsListening(false);
      const randomPrompt = voiceQuestions[Math.floor(Math.random() * voiceQuestions.length)];
      setQuery(randomPrompt);
      
      addToast({
        title: 'Voice Recognized',
        message: `Transcribed: "${randomPrompt}"`,
        type: 'success'
      });

      // Send the query automatically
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
      title: 'Voice Muted',
      message: 'Concierge speech input cancelled.',
      type: 'info'
    });
  };

  const handleBookNowShortcut = (room) => {
    setBookingPrefill(room.id);
    setActiveTab('booking');
    addToast({
      title: 'Room Selected',
      message: `${room.title} loaded into booking portal.`,
      type: 'success'
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 h-[calc(100vh-6rem)] flex flex-col">
      {/* Top Banner */}
      <div className="mb-4 flex items-center justify-between border-b dark:border-white/5 border-slate-200 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
          </div>
          <div className="text-left">
            <h1 className="font-extrabold text-sm md:text-base text-slate-800 dark:text-white flex items-center gap-1">
              AI Concierge Assistant
            </h1>
            <span className="text-[10px] text-slate-400 font-mono block">Powered by Gemini AI Concierge Engine</span>
          </div>
        </div>

        <button 
          onClick={() => {
            setMessages([
              {
                id: Date.now(),
                sender: 'bot',
                text: "Chat history cleared. I'm ready for new requests. How can I help you, guest?",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type: 'text',
                data: null
              }
            ]);
            addToast({
              title: 'History Cleared',
              message: 'AI Concierge session reset.',
              type: 'info'
            });
          }}
          className="text-xs text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 transition-all"
        >
          Reset Session
        </button>
      </div>

      {/* Main Chat Panel */}
      <div className="flex-1 rounded-2xl border dark:border-white/5 border-slate-200 bg-white/30 dark:bg-slate-900/20 backdrop-blur-sm shadow-inner flex flex-col overflow-hidden relative min-h-0">
        
        {/* Messages Log Container */}
        <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex gap-3.5 max-w-full ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {/* Profile Avatar */}
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <Bot className="w-4 h-4 text-cyan-400" />
                </div>
              )}

              <div className="flex flex-col gap-1 max-w-[85%] md:max-w-[70%]">
                {/* Bubble Frame */}
                <div 
                  className={`p-4 rounded-2xl leading-relaxed text-left text-xs sm:text-sm font-normal shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'dark:bg-slate-950/80 bg-white border dark:border-white/5 border-slate-200/80 dark:text-slate-200 text-slate-800 rounded-tl-none'
                  }`}
                >
                  {/* Text content with markdown bold formatting rendering */}
                  <div className="whitespace-pre-line">
                    {msg.text}
                  </div>

                  {/* Inline Rich Cards rendering based on response type */}
                  {msg.sender === 'bot' && msg.type === 'rooms' && msg.data && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.data.map((room) => (
                        <div 
                          key={room.id}
                          className="rounded-xl overflow-hidden border border-white/5 bg-slate-900/60 flex flex-col group hover:border-blue-500/30 transition-all duration-300"
                        >
                          <div className="h-28 overflow-hidden relative">
                            <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-blue-600 text-white font-mono text-[10px] font-bold">
                              ${room.price}/nt
                            </div>
                          </div>
                          <div className="p-3 text-left flex-grow flex flex-col">
                            <span className="font-bold text-xs text-white block truncate">{room.title}</span>
                            <span className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-normal">{room.description}</span>
                            <button
                              onClick={() => handleBookNowShortcut(room)}
                              className="w-full mt-3 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] transition-all cursor-pointer"
                            >
                              <CalendarCheck className="w-3.5 h-3.5" />
                              <span>Select & Book</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.sender === 'bot' && msg.type === 'dining' && msg.data && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.data.map((food) => (
                        <div 
                          key={food.id}
                          className="rounded-xl overflow-hidden border border-white/5 bg-slate-900/60 flex items-center p-2 gap-3 group hover:border-emerald-500/30 transition-all"
                        >
                          <img src={food.image} alt={food.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                          <div className="text-left min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-xs text-white truncate block">{food.name}</span>
                              <span className={`text-[8px] font-bold px-1.5 py-0.25 rounded shrink-0 ${
                                food.isVeg ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/20 text-rose-400 border border-rose-500/20'
                              }`}>
                                {food.isVeg ? 'Veg' : 'Non-Veg'}
                              </span>
                            </div>
                            <span className="text-[10px] text-emerald-400 font-mono font-bold mt-1 block">${food.price}</span>
                            <button
                              onClick={() => {
                                addToast({
                                  title: 'Order Sent to Kitchen',
                                  message: `${food.name} has been added to Room Service bill.`,
                                  type: 'success'
                                });
                              }}
                              className="mt-1 text-[9px] text-blue-400 hover:text-blue-300 font-bold hover:underline text-left cursor-pointer"
                            >
                              Order to Room Service →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.sender === 'bot' && msg.type === 'attractions' && msg.data && (
                    <div className="mt-4 flex flex-col gap-2">
                      {msg.data.map((att) => (
                        <div 
                          key={att.id}
                          className="p-3 rounded-xl border border-white/5 bg-slate-900/50 flex items-center justify-between gap-4 text-left"
                        >
                          <div>
                            <span className="font-bold text-xs text-white block">{att.name}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">{att.category} • {att.distance}</span>
                            <span className="text-[9px] text-slate-500 font-mono block mt-1">{att.travelTime}</span>
                          </div>
                          <button
                            onClick={() => {
                              setActiveTab('nearby');
                              addToast({
                                  title: 'Map Located',
                                  message: `Centering navigation map on ${att.name}`,
                                  type: 'info'
                              });
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] text-white font-bold transition-all shrink-0 cursor-pointer"
                          >
                            <Navigation className="w-3 h-3 text-cyan-400" />
                            <span>Map UI</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.sender === 'bot' && msg.type === 'guide' && msg.data && (
                    <div className="mt-4 p-3 rounded-xl border border-white/5 bg-slate-900/50 text-left text-[11px] space-y-3">
                      {/* Weather Row */}
                      <div className="flex items-center justify-between pb-2 border-b border-white/5">
                        <span className="font-bold text-white flex items-center gap-1.5">
                          <CloudSun className="w-4 h-4 text-cyan-400" />
                          <span>Local Weather:</span>
                        </span>
                        <span className="text-white font-mono">{msg.data.weather.temp} ({msg.data.weather.condition})</span>
                      </div>
                      
                      {/* Shuttle Schedule */}
                      <div>
                        <span className="font-bold text-white block">Concierge Beach Shuttle:</span>
                        <p className="text-slate-400 text-[10px] mt-0.5">{msg.data.transportTips[0].schedule}</p>
                      </div>

                      {/* Travel Budget Quick Tip */}
                      <div>
                        <span className="font-bold text-amber-400 block">Valuable Guest Tip:</span>
                        <p className="text-slate-400 text-[10px] mt-0.5">"{msg.data.budgetTips[2]}"</p>
                      </div>
                    </div>
                  )}

                  {msg.sender === 'bot' && msg.type === 'booking-shortcut' && msg.data && (
                    <div className="mt-4 p-4 rounded-xl border border-blue-500/20 bg-slate-950 text-left">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-blue-400 block font-bold mb-1">Recommended Option</span>
                      <h4 className="font-bold text-xs text-white">{msg.data.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-1">{msg.data.description}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                        <span className="text-xs font-bold text-white font-mono">${msg.data.price}/night</span>
                        <button
                          onClick={() => handleBookNowShortcut(msg.data)}
                          className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] transition-all cursor-pointer"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sender Title and Timestamp */}
                <div className={`flex items-center gap-1 text-[10px] text-slate-500 font-mono mt-1 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}>
                  <Clock className="w-3 h-3" />
                  <span>{msg.timestamp}</span>
                </div>
              </div>

              {/* User profile avatar */}
              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-blue-600 border border-blue-500 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3.5 justify-start">
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 text-white flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-cyan-400 animate-bounce" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <div className="p-4 rounded-2xl dark:bg-slate-950/80 bg-white border dark:border-white/5 border-slate-200/80 rounded-tl-none flex items-center gap-1.5 py-3">
                  <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                </div>
                <span className="text-[9px] text-slate-500 font-mono pl-1">Concierge is writing...</span>
              </div>
            </div>
          )}

          {/* Voice Input Wave Panel Overlay */}
          {isListening && (
            <div className="flex gap-3.5 justify-start">
              <div className="w-8 h-8 rounded-lg bg-blue-600 border border-blue-500 text-white flex items-center justify-center flex-shrink-0">
                <Mic className="w-4 h-4 animate-pulse" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <div className="p-4 rounded-2xl bg-blue-900/10 border border-blue-500/30 rounded-tl-none flex items-center gap-4 py-3">
                  <span className="text-xs text-blue-400 font-bold font-mono animate-pulse">Assistant is listening...</span>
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
                <span className="text-[9px] text-slate-500 font-mono pl-1">Speak now • Tap mic again to cancel</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input panel bar */}
        <div className="p-4 border-t dark:border-white/5 border-slate-200 dark:bg-slate-950/40 bg-slate-50 flex flex-col gap-3 flex-shrink-0">
          
          {/* Quick Prompts */}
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

          {/* Form and Voice Toggle */}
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
                placeholder={isListening ? "Listening for query..." : "Ask AI Assistant... (e.g. deluxe room price, nearby places, wifi code)"}
                className="w-full text-xs sm:text-sm bg-transparent border-0 outline-none text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-0"
              />
              
              {/* Send Submit Button */}
              <button
                type="submit"
                disabled={!query.trim() || isListening || isTyping}
                className="p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors disabled:bg-slate-700/30 disabled:text-slate-400 cursor-pointer shrink-0"
                aria-label="Send Message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mic Toggle Button */}
            <button
              type="button"
              onClick={isListening ? stopVoiceInput : startVoiceInput}
              className={`p-3 rounded-xl border transition-all flex items-center justify-center cursor-pointer shrink-0 ${
                isListening 
                  ? 'bg-red-500/10 border-red-500/50 text-red-500 animate-pulse' 
                  : 'dark:border-white/10 border-slate-200 dark:text-slate-400 text-slate-500 hover:text-blue-500 dark:hover:text-white dark:hover:bg-white/5 hover:bg-slate-100'
              }`}
              aria-label="Toggle Voice Control"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
