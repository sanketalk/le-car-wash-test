"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, X, Sparkles, Bot, MessageSquare, 
  MapPin, Calendar, Clock, Phone, ShieldCheck, 
  RefreshCw, DollarSign, Minimize2
} from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

interface AIChatAssistantProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function AIChatAssistant({ isOpen, setIsOpen }: AIChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi there! Welcome to **Le Car Wash** Salt Lake. 🚙✨\n\nI'm your virtual detailing assistant. How can I help you restore or protect your vehicle today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Alert bubble badge if assistant is closed with new unread bot messages
  useEffect(() => {
    if (!isOpen && messages.length > 1) {
      setHasNewMessage(true);
    } else if (isOpen) {
      setHasNewMessage(false);
    }
  }, [isOpen, messages]);

  const getAIResponse = (input: string): string => {
    const cleanInput = input.toLowerCase().trim();

    // 1. GREETINGS
    if (
      cleanInput.includes("hi") ||
      cleanInput.includes("hello") ||
      cleanInput.includes("hey") ||
      cleanInput.includes("greetings") ||
      cleanInput.includes("start")
    ) {
      return "Hello! I'm here to help you get the best detailing services in Salt Lake, Kolkata. You can ask me about our **wash packages**, **detailing prices**, **location**, **timings**, or how to **book**.";
    }

    // 2. WASH PACKAGES / WASH PRICES
    if (
      cleanInput.includes("wash") ||
      cleanInput.includes("package") ||
      cleanInput.includes("washing") ||
      cleanInput.includes("cleaning")
    ) {
      return "We offer two primary wash options:\n\n1. **Interior + Exterior Wash**:\n   - **Hatchback**: ₹400\n   - **Sedan**: ₹500\n   - **Compact SUV**: ₹450\n   - **Full SUV**: ₹500\n\n2. **Exterior Only Wash**:\n   - **Hatchback**: ₹200\n   - **Sedan**: ₹250\n   - **Compact SUV**: ₹225\n   - **Full SUV**: ₹300\n\nAll washes use top-tier pH-balanced foam and fresh water. Would you like me to guide you to the Booking Form?";
    }

    // 3. SPECIAL DETAILING / POLISHING / COATING
    if (
      cleanInput.includes("detail") ||
      cleanInput.includes("polish") ||
      cleanInput.includes("wax") ||
      cleanInput.includes("ceramic") ||
      cleanInput.includes("coating") ||
      cleanInput.includes("scratch") ||
      cleanInput.includes("paint") ||
      cleanInput.includes("spot") ||
      cleanInput.includes("rust") ||
      cleanInput.includes("interior deep")
    ) {
      return "We offer advanced detailing services to restore your vehicle to showroom standards:\n\n✨ **Car Polishing & Gloss Restoration**\n🛡️ **Premium Carnauba Waxing**\n🧼 **Deep Interior Sterilization & Steam Wash**\n💎 **Dashboard & Trim Polish**\n🛞 **Tire Shine & Polish**\n🔧 **Professional Rust / Underbody Treatment**\n🐦 **Safe Bird Dropping & Water Spot Removal**\n\n⚠️ **Pricing Notice**: Detailing price **Depends on vehicle condition**. We do not charge arbitrary rates—we inspect the paint/surface first. Feel free to book a custom physical quote estimation!";
    }

    // 4. BOOKINGS / APPOINTMENTS
    if (
      cleanInput.includes("book") ||
      cleanInput.includes("reserve") ||
      cleanInput.includes("appointment") ||
      cleanInput.includes("slot") ||
      cleanInput.includes("schedule")
    ) {
      return "Booking is simple! You can:\n\n1. Scroll down to our interactive **Booking Form** on the website and submit your request directly. You'll receive a confirmation reference ID!\n2. Chat with our booking desk on **WhatsApp**: [+91 93309 03246](https://wa.me/919330903246)\n3. Call us directly at **+91 93309 03246** to book your detailing slot today.";
    }

    // 5. LOCATION / MAP / ADDRESS
    if (
      cleanInput.includes("location") ||
      cleanInput.includes("where") ||
      cleanInput.includes("address") ||
      cleanInput.includes("map") ||
      cleanInput.includes("salt lake") ||
      cleanInput.includes("direction") ||
      cleanInput.includes("kolkata")
    ) {
      return "We are located at:\n\n📍 **Le Car Wash**\nDD 32, Sector 1, Bidhannagar (Salt Lake City), Kolkata, West Bengal 700064\n*(Right next to UFC Gym)*\n\n[Open in Google Maps](https://maps.google.com/?q=Le+Car+Wash+Salt+Lake+Kolkata)";
    }

    // 6. TIMINGS / HOURS / SUNDAYS
    if (
      cleanInput.includes("hours") ||
      cleanInput.includes("time") ||
      cleanInput.includes("timing") ||
      cleanInput.includes("open") ||
      cleanInput.includes("close") ||
      cleanInput.includes("sunday")
    ) {
      return "We are open every day of the week to serve you better:\n\n⏰ **Operating Hours**:\n- **Monday to Sunday**: 9:00 AM – 8:00 PM\n*(Including public holidays)*";
    }

    // 7. CONTACT / PHONE
    if (
      cleanInput.includes("phone") ||
      cleanInput.includes("contact") ||
      cleanInput.includes("whatsapp") ||
      cleanInput.includes("number") ||
      cleanInput.includes("call")
    ) {
      return "You can reach us at:\n\n📞 **Phone & WhatsApp**: [+91 93309 03246](tel:+919330903246)\n\nWe generally respond on WhatsApp within 10-15 minutes during business hours.";
    }

    // 8. GRATITUDE
    if (
      cleanInput.includes("thank") ||
      cleanInput.includes("thanks") ||
      cleanInput.includes("great") ||
      cleanInput.includes("awesome") ||
      cleanInput.includes("good bot")
    ) {
      return "You are very welcome! It is my pleasure. Let me know if you need help with anything else, or if you'd like to book an appointment now.";
    }

    // 9. DEFAULT / FALLBACK
    return "That's a great question! For customized paint correction, ceramic coatings, or specific surface diagnostics, it is best to consult our experts.\n\nWould you like me to guide you to our **Booking Form** or open a direct link to **WhatsApp Support**?";
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessageText = inputValue;
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: userMessageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const responseText = getAIResponse(userMessageText);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 900);
  };

  const handleSuggestionClick = (suggestionText: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: suggestionText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const responseText = getAIResponse(suggestionText);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 850);
  };

  const resetChat = () => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: "Chat history cleared. 🛡️ How can I assist you with your vehicle services now?",
        timestamp: new Date(),
      },
    ]);
  };

  const triggerScrollToBooking = () => {
    setIsOpen(false);
    const bookingForm = document.getElementById("booking");
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div

            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-6 w-[92vw] sm:w-[380px] h-[500px] rounded-3xl glass-panel-dark border border-white/10 shadow-2xl z-40 flex flex-col overflow-hidden text-white"
          >
            {/* Header */}
            <div className="p-4 bg-slate-900/80 border-b border-white/10 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-slate-950 to-slate-800 border border-gold-500/30 flex items-center justify-center relative">
                  <Bot className="w-5 h-5 text-gold-400" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-slate-900 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs flex items-center space-x-1.5">
                    <span>AI Assistant</span>
                    <Sparkles className="w-3 h-3 text-gold-500" />
                  </h4>
                  <p className="text-[10px] text-slate-400 font-sans">Le Car Wash Concierge</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={resetChat}
                  title="Reset Conversation"
                  className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Chat History Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed whitespace-pre-line shadow-md ${
                      msg.sender === "user"
                        ? "bg-gold-500 text-slate-950 font-medium rounded-tr-none"
                        : "bg-slate-900/80 border border-white/5 text-slate-100 rounded-tl-none font-sans"
                    }`}
                  >
                    {/* Render basic markdown links for location/whatsapp */}
                    {msg.text.split(/(\[.*?\]\(.*?\))/g).map((part, index) => {
                      const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
                      if (linkMatch) {
                        return (
                          <a
                            key={index}
                            href={linkMatch[2]}
                            target={linkMatch[2].startsWith("http") ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            className="underline hover:text-gold-400 font-bold"
                          >
                            {linkMatch[1]}
                          </a>
                        );
                      }
                      return part;
                    })}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900/80 border border-white/5 rounded-2xl rounded-tl-none p-3.5 flex items-center space-x-1.5 shadow-md">
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce" />
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Quick Action Suggestion Chips */}
            <div className="p-3 bg-slate-950/40 border-t border-white/5 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none shrink-0">
              <button
                onClick={() => handleSuggestionClick("View detailing packages")}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-white/10 text-slate-300 hover:text-white text-3xs font-semibold tracking-wider uppercase transition-all flex items-center space-x-1 shrink-0"
              >
                <DollarSign className="w-3 h-3 text-gold-500" />
                <span>Wash Packages</span>
              </button>
              <button
                onClick={triggerScrollToBooking}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-white/10 text-slate-300 hover:text-white text-3xs font-semibold tracking-wider uppercase transition-all flex items-center space-x-1 shrink-0"
              >
                <Calendar className="w-3 h-3 text-gold-500" />
                <span>Book Appointment</span>
              </button>
              <button
                onClick={() => handleSuggestionClick("Where is your location?")}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-white/10 text-slate-300 hover:text-white text-3xs font-semibold tracking-wider uppercase transition-all flex items-center space-x-1 shrink-0"
              >
                <MapPin className="w-3 h-3 text-gold-500" />
                <span>Our Address</span>
              </button>
              <button
                onClick={() => handleSuggestionClick("What are your business hours?")}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-white/10 text-slate-300 hover:text-white text-3xs font-semibold tracking-wider uppercase transition-all flex items-center space-x-1 shrink-0"
              >
                <Clock className="w-3 h-3 text-gold-500" />
                <span>Timings</span>
              </button>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSend}
              className="p-3 bg-slate-900/60 border-t border-white/10 flex items-center space-x-2 shrink-0"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me about prices, bookings..."
                className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60 focus:ring-1 focus:ring-gold-500/20"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="p-2.5 rounded-xl bg-gold-500 text-slate-950 hover:bg-gold-600 disabled:opacity-50 disabled:hover:bg-gold-500 transition-colors flex items-center justify-center shrink-0"
              >
                <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

