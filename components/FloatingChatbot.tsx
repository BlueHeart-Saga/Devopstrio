"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, MessageSquare, Mic, Send, Search, Home, ArrowUpRight, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface EchoLink {
  title: string;
  href: string;
  desc?: string;
  kind: "page" | "article";
}

interface Message {
  role: "user" | "bot";
  text: string;
  links?: EchoLink[];
}

const HELP_LINKS: EchoLink[] = [
  { title: "Contact our team", href: "/contact", kind: "page" },
  { title: "Browse all services", href: "/services", kind: "page" },
];

const VOICE_ERRORS: Record<string, string> = {
  "not-allowed": "Microphone access is blocked. Allow it in your browser's site settings, then try again.",
  "service-not-allowed": "Microphone access is blocked. Allow it in your browser's site settings, then try again.",
  "audio-capture": "No microphone was found. Please check it's connected.",
  "no-speech": "I didn't hear anything. Tap the microphone and try again.",
  network: "Voice search needs an internet connection. Please try again.",
};

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<"home" | "chat" | "voice">("home");

  // Chat state
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Voice state
  const recognitionRef = useRef<any>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const chatScrollRef = useRef<HTMLDivElement>(null);
  
  // Recent Searches State
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Tooltip/Intro State
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipStep, setTooltipStep] = useState(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("echo_tooltip_dismissed") === "true") {
        return;
      }
    } catch (e) {}

    // 15 seconds delay before showing the first bubble
    const timer = setTimeout(() => {
      setShowTooltip(true);
      setTooltipStep(1);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showTooltip) {
      if (tooltipStep === 1) {
        const t2 = setTimeout(() => setTooltipStep(2), 1000);
        return () => clearTimeout(t2);
      } else if (tooltipStep === 2) {
        const t3 = setTimeout(() => setTooltipStep(3), 1500);
        return () => clearTimeout(t3);
      } else if (tooltipStep === 3) {
        // Automatically hide the entire tooltip stack 8 seconds after the last bubble appears
        const t4 = setTimeout(() => {
          setShowTooltip(false);
        }, 8000);
        return () => clearTimeout(t4);
      }
    }
  }, [showTooltip, tooltipStep]);

  // Hide tooltip when chatbot is opened
  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
      try {
        sessionStorage.setItem("echo_tooltip_dismissed", "true");
      } catch (err) {}
    }
  }, [isOpen]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("echoRecentSearches");
      if (saved) {
        setRecentSearches(JSON.parse(saved));
      } else {
        setRecentSearches(["Cloud migration services", "DevOps and platform engineering"]);
      }
    } catch(e) {}
  }, []);

  const saveSearch = (query: string) => {
    try {
      setRecentSearches(prev => {
        const next = [query, ...prev.filter(q => q !== query)].slice(0, 4);
        localStorage.setItem("echoRecentSearches", JSON.stringify(next));
        return next;
      });
    } catch(e) {}
  };

  const clearSearches = () => {
    setRecentSearches([]);
    try {
      // Store an empty list so the starter suggestions don't come back on reload.
      localStorage.setItem("echoRecentSearches", JSON.stringify([]));
    } catch (e) {}
  };

  // Bring the latest question to the top, so the best results are read first.
  useEffect(() => {
    const list = chatScrollRef.current;
    const questions = list?.querySelectorAll<HTMLElement>("[data-question]");
    const latest = questions?.[questions.length - 1];
    if (list && latest) {
      const offset = latest.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
      list.scrollTo({ top: offset - 16, behavior: "smooth" });
    }
  }, [messages, isSearching, view]);

  // Ask the site search and show the matching pages and articles.
  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || isSearching) return;
    setView("chat");
    setInput("");
    saveSearch(text);
    setMessages((prev) => [...prev, { role: "user", text }]);
    setIsSearching(true);
    let reply: Message;
    try {
      const res = await fetch("/api/echo-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      if (!res.ok) throw new Error(`Search returned ${res.status}`);
      const { pages, articles } = (await res.json()) as { pages: EchoLink[]; articles: EchoLink[] };
      const links = [...pages, ...articles];
      reply = links.length
        ? { role: "bot", text: "Here's what I found on our site:", links }
        : { role: "bot", text: "I couldn't find a page about that. Try different words, or ask our team directly:", links: HELP_LINKS };
    } catch {
      reply = { role: "bot", text: "Sorry, search isn't working right now. These may help:", links: HELP_LINKS };
    }
    setMessages((prev) => [...prev, reply]);
    setIsSearching(false);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    ask(input);
  };

  const stopListening = () => {
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    recognition?.abort();
    setIsListening(false);
  };

  // The browser turns speech into text; Echo then searches for it.
  const startListening = () => {
    stopListening();
    setView("voice");
    setVoiceText("");
    setVoiceError("");
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError("This browser doesn't support voice search. Please type your question, or use Chrome or Edge.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-GB";
    recognition.interimResults = true;
    let heard = "";
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      heard = Array.from(event.results as ArrayLike<any>).map((result) => result[0].transcript).join(" ").trim();
      setVoiceText(heard);
    };
    recognition.onerror = (event: any) => {
      if (recognitionRef.current === recognition) {
        setVoiceError(VOICE_ERRORS[event.error] ?? "Voice search didn't work. Please try again or type your question.");
      }
    };
    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return; // stopped by the visitor
      recognitionRef.current = null;
      setIsListening(false);
      if (heard) ask(heard);
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setVoiceError("Voice search didn't start. Please try again.");
    }
  };

  const goHome = () => {
    stopListening();
    setView("home");
  };

  const closeEcho = () => {
    stopListening();
    setIsOpen(false);
  };

  // Never leave the microphone on after Echo is gone.
  useEffect(() => () => recognitionRef.current?.abort(), []);

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 left-3 md:bottom-24 md:left-4 z-[100] hover:scale-110 transition-transform hover:-translate-y-1 group"
          >
            <div className="absolute left-[70%] top-1/2 -translate-y-1/2 px-4 py-2.5 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-2xl rounded-bl-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-zinc-100/50 -translate-x-2 group-hover:translate-x-0 z-0">
              How can we assist you?
            </div>
            <img src="/webp/assets/bot/icon.webp" 
              alt="Chat Bot" 
              className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)] relative z-10" 
            loading="lazy" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Speech Bubble Tooltips */}
      <AnimatePresence>
        {!isOpen && showTooltip && (
          <div className="fixed bottom-[185px] left-6 md:bottom-[210px] md:left-8 z-[101] flex flex-col gap-2 max-w-[280px] items-start select-none">
            {/* Dismiss Button - High Contrast Full White */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
                try {
                  sessionStorage.setItem("echo_tooltip_dismissed", "true");
                } catch (err) {}
              }}
              title="Close suggestions"
              aria-label="Close suggestions"
              className="self-end w-8 h-8 rounded-full bg-white hover:bg-rose-600 text-zinc-950 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shadow-[0_4px_25px_rgba(0,0,0,0.6)] border-2 border-white hover:border-rose-600 cursor-pointer mb-1.5"
            >
              <X size={16} strokeWidth={2.5} />
            </button>
            
            {/* Clickable Speech Bubble Stack */}
            <div 
              onClick={() => setIsOpen(true)}
              className="flex flex-col gap-2 items-start cursor-pointer hover:opacity-95 transition-opacity"
            >
              {tooltipStep >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white text-zinc-950 px-4 py-2.5 rounded-2xl rounded-bl-sm text-xs sm:text-sm font-semibold shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-zinc-100/50"
                >
                  Hi! Welcome to Devopstrio.
                </motion.div>
              )}
              
              {tooltipStep >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white text-zinc-950 px-4 py-2.5 rounded-2xl rounded-bl-sm text-xs sm:text-sm font-semibold shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-zinc-100/50"
                >
                  I'm Echo, your cloud & DevOps guide.
                </motion.div>
              )}
              
              {tooltipStep >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white text-zinc-950 px-4 py-2.5 rounded-2xl rounded-bl-sm text-xs sm:text-sm font-semibold shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-zinc-100/50"
                >
                  How can we help accelerate your team today?
                </motion.div>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 left-3 z-[100] h-[600px] max-h-[calc(100dvh-8rem)] w-[calc(100vw-1.5rem)] max-w-[400px] sm:left-6 bg-[#1a1b1e] rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden border border-zinc-800"
          >
            {/* Header / Top Nav */}
            <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
              {view !== "home" && (
                <button
                  onClick={goHome}
                  aria-label="Echo home"
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <Home size={14} />
                </button>
              )}
              <button
                onClick={closeEcho}
                aria-label="Close Echo"
                className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Dynamic Views */}
            <div className="flex-1 relative overflow-y-auto overflow-x-hidden">
              
              <AnimatePresence mode="wait">
                {/* Home Dashboard View */}
                {view === "home" && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute inset-0 flex flex-col bg-[#1a1b1e] p-6 pt-16"
                  >
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <button 
                        onClick={startListening}
                        className="col-span-1 aspect-square rounded-[2rem] bg-emerald-400 p-5 flex flex-col justify-between items-start text-black transition-transform hover:scale-[1.02] shadow-[0_10px_20px_rgba(52,211,153,0.2)] relative overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-transparent opacity-0 group-hover:opacity-50 transition-opacity" />
                        <div className="w-10 h-10 shrink-0 rounded-full bg-black/10 flex items-center justify-center relative z-10 group-hover:bg-black/20 transition-colors">
                          <Mic size={21} />
                        </div>
                        <span className="text-[22px] font-black leading-[1.1] text-left relative z-10">Talk<br/>with<br/>Echo</span>
                      </button>

                      <div className="col-span-1 flex flex-col gap-4">
                        <button 
                          onClick={() => setView("chat")}
                          className="flex-1 rounded-[1.5rem] bg-[#dcfce7] p-5 flex flex-col justify-between items-start text-black transition-transform hover:scale-[1.02]"
                        >
                          <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center mb-3">
                            <Send size={16} className="-ml-0.5" />
                          </div>
                          <span className="text-[15px] font-bold">Chat With Echo</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-end mb-4">
                        <h4 className="text-sm font-bold text-white">Top Search</h4>
                        <button
                          type="button"
                          onClick={clearSearches}
                          disabled={recentSearches.length === 0}
                          className="text-[10px] text-emerald-400 border-b border-emerald-400/30 pb-0.5 font-medium hover:text-emerald-300 transition-colors disabled:opacity-40 disabled:cursor-default"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="flex flex-col gap-3">
                        {recentSearches.length > 0 ? (
                          recentSearches.map((search, idx) => (
                            <div 
                              key={idx} 
                              onClick={() => ask(search)}
                              className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-800/40 border border-zinc-700/50 hover:bg-zinc-800 transition-colors cursor-pointer group"
                            >
                              <div className="w-9 h-9 rounded-full bg-emerald-400/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400/20 transition-colors shrink-0">
                                <MessageSquare size={14} />
                              </div>
                              <p className="text-xs text-zinc-300 font-medium truncate flex-1">{search}</p>
                              <ArrowUpRight size={14} className="text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6 text-sm text-zinc-500 font-medium bg-zinc-800/20 rounded-2xl border border-zinc-800/50">No recent searches</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Voice Assistant View */}
                {view === "voice" && (
                  <motion.div
                    key="voice"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1b1e] z-30"
                  >
                    <div className="flex-1 flex flex-col items-center justify-center w-full relative px-8">
                      {/* Pulse only while the microphone is really on */}
                      {isListening && (
                        <>
                          <div className="absolute w-40 h-40 bg-emerald-500/20 rounded-full animate-ping" style={{ animationDuration: '2.5s' }} />
                          <div className="absolute w-56 h-56 bg-emerald-500/10 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
                        </>
                      )}

                      <button
                        type="button"
                        onClick={isListening ? () => recognitionRef.current?.stop() : startListening}
                        aria-label={isListening ? "Stop listening and search" : "Start listening"}
                        className="relative w-28 h-28 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(52,211,153,0.4)] hover:scale-105 transition-transform z-10"
                      >
                        <Mic size={48} className="text-[#0a0a0a]" />
                      </button>

                      <div aria-live="polite" className="relative z-10 mt-10 text-center">
                        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                          {isListening ? "Listening..." : voiceError ? "Voice search" : "Starting..."}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-zinc-300 font-medium">
                          {voiceError || voiceText || "Ask about our services, industries or careers"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => { stopListening(); setView("chat"); }}
                      className="mb-8 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-emerald-500"
                    >
                      Type instead
                    </button>
                  </motion.div>
                )}

                {/* Actual Chat View */}
                {view === "chat" && (
                  <motion.div
                    key="chat"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="absolute inset-0 flex flex-col bg-[#1a1b1e]"
                  >
                    {/* Header */}
                    <div className="p-4 pt-6 border-b border-zinc-800/60 bg-[#1a1b1e]/90 backdrop-blur-md flex items-center gap-3 sticky top-0 z-10">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-400 to-emerald-200 p-0.5 flex-shrink-0 shadow-[0_0_10px_rgba(52,211,153,0.2)]">
                        <div className="w-full h-full rounded-full bg-[#1a1b1e] flex items-center justify-center overflow-hidden">
                          <img src="/webp/assets/bot/icon.webp" alt="Echo" className="w-6 h-6 object-contain" loading="lazy" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Echo Assistant</h4>
                        <p className="text-[10px] text-emerald-400 flex items-center gap-1.5 font-medium mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_#34d399]" /> Online
                        </p>
                      </div>
                    </div>

                    {/* Chat History */}
                    <div ref={chatScrollRef} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-5">
                      {/* Intro Message */}
                      <div className="flex gap-3 max-w-[85%]">
                         <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0 flex items-center justify-center border border-zinc-700 mt-1">
                            <img src="/webp/assets/bot/icon.webp" alt="Echo" className="w-5 h-5 object-contain" loading="lazy" />
                         </div>
                         <div className="bg-zinc-800 border border-zinc-700/50 rounded-2xl rounded-tl-sm p-4 text-sm text-zinc-300 leading-relaxed shadow-sm">
                           Hi! I'm Echo. Ask about our services, industries, careers or articles, and I'll find the right page for you.
                         </div>
                      </div>

                      {messages.map((msg, idx) => (
                        <div key={idx} data-question={msg.role === "user" ? "" : undefined} className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}>
                          {msg.role === "bot" && (
                            <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0 flex items-center justify-center border border-zinc-700 mt-1">
                              <img src="/webp/assets/bot/icon.webp" alt="Echo" className="w-5 h-5 object-contain" loading="lazy" />
                            </div>
                          )}
                          <div className={`p-4 text-sm rounded-2xl leading-relaxed shadow-sm ${
                            msg.role === "user" 
                              ? "bg-gradient-to-tr from-emerald-500 to-emerald-400 text-black font-medium rounded-tr-sm" 
                              : "bg-zinc-800 border border-zinc-700/50 text-zinc-300 rounded-tl-sm"
                          }`}>
                            {msg.text}
                            {msg.links && (
                              <ul className="mt-3 space-y-2">
                                {msg.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      onClick={closeEcho}
                                      className="flex items-start gap-2.5 rounded-xl border border-zinc-700 bg-zinc-900 p-3 transition-colors hover:border-emerald-500"
                                    >
                                      {link.kind === "article"
                                        ? <FileText size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-400" />
                                        : <ArrowUpRight size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-400" />}
                                      <span className="min-w-0">
                                        <span className="block font-semibold leading-snug text-white">{link.title}</span>
                                        {link.desc && <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">{link.desc}</span>}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}
                      {isSearching && <p role="status" className="pl-11 text-sm text-zinc-400">Searching our site...</p>}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 bg-[#1a1b1e] border-t border-zinc-800/60 relative z-10">
                      <form onSubmit={handleSend} className="relative flex items-center">
                        <input
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          placeholder="What are you looking for?"
                          aria-label="Ask Echo"
                          className="w-full bg-zinc-900 border border-zinc-700 rounded-full pl-5 pr-14 py-3.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-500 shadow-inner"
                        />
                        <button
                          type="submit"
                          aria-label="Search"
                          disabled={!input.trim() || isSearching}
                          className="absolute right-2 w-10 h-10 rounded-full bg-emerald-400 text-black flex items-center justify-center disabled:opacity-50 disabled:bg-zinc-700 disabled:text-zinc-500 transition-colors shadow-md hover:scale-105 active:scale-95"
                        >
                          <Send size={16} className="-ml-0.5" />
                        </button>
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Nav Bar (Only in Home View) */}
            <AnimatePresence>
              {view === "home" && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  className="bg-[#121315] border-t border-zinc-800/60 p-4 flex justify-center gap-12 items-center px-8 relative z-20"
                >
                  <button className="text-emerald-400 flex flex-col items-center gap-1 group">
                    <Home size={22} className="group-hover:-translate-y-0.5 transition-transform" />
                    <span className="text-[10px] font-bold">Home</span>
                  </button>
                  <button 
                    onClick={() => setView("chat")}
                    className="text-zinc-500 hover:text-white transition-colors flex flex-col items-center gap-1 group"
                  >
                    <Search size={22} className="group-hover:-translate-y-0.5 transition-transform" />
                    <span className="text-[10px] font-bold">Search</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
