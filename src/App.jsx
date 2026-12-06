import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ArrowUp, 
  Sparkles, 
  ShieldCheck, 
  Bot, 
  User, 
  Paperclip, 
  Activity, 
  Plus, 
  MessageSquare, 
  Trash2, 
  PanelLeftClose, 
  PanelLeftOpen,
  ChevronRight,
  Leaf,
  ArrowRight
} from "lucide-react";

import ayurBg from "./assets/ayurchat-bg.jpg";
import { sendMessage } from "./services/api";

// Animated Green & White Hero Showcase Component (Skiper84)
function Skiper84({
  title = "ORION AYURVEDIC MATRIX",
  subtitle = "Precision holistic diagnosis backed by classical monographs & verified herbology.",
  badge = "AyurEngine Online",
  onAction,
}) {
  return (
    <div className="relative w-full max-w-2xl mx-auto mb-6 overflow-hidden rounded-3xl border border-emerald-300/80 bg-white/85 p-6 sm:p-8 shadow-xl backdrop-blur-2xl transition-all duration-300 hover:border-emerald-500 hover:shadow-emerald-600/15 font-robout">
      {/* Animated Green Ambient Aura */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-emerald-300 via-teal-200 to-green-100 blur-3xl"
      />
      
      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-gradient-to-tr from-green-300 via-emerald-100 to-white blur-3xl"
      />

      {/* Grid Pattern Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0596690a_1px,transparent_1px),linear-gradient(to_bottom,#0596690a_1px,transparent_1px)] bg-[size:20px_20px]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Animated Green Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50/95 px-3.5 py-1.5 text-xs font-mono font-bold text-emerald-900 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
          </span>
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
          <span>{badge}</span>
        </motion.div>

        {/* Title in Robout Typography */}
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-robout text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 uppercase"
        >
          {title}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-2 max-w-md text-xs sm:text-sm font-medium leading-relaxed text-slate-700"
        >
          {subtitle}
        </motion.p>

        {/* Action Button */}
        {onAction && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onAction}
            className="group mt-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-700/25 transition-all duration-200 hover:shadow-emerald-700/40 cursor-pointer"
          >
            <Leaf className="h-3.5 w-3.5 text-emerald-200" />
            <span>Start Ayurvedic Consultation</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        )}
      </div>
    </div>
  );
}

// Typewriter Message Stream with Robout Typography
function TypewriterMessage({ text }) {
  const [displayedText, setDisplayedText] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    setDisplayedText("");
    indexRef.current = 0;

    const timer = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayedText((prev) => prev + text.charAt(indexRef.current));
        indexRef.current += 1;
      } else {
        clearInterval(timer);
      }
    }, 8);

    return () => clearInterval(timer);
  }, [text]);

  return <div className="font-robout text-[14px] sm:text-[15px] leading-relaxed tracking-normal whitespace-pre-wrap">{displayedText}</div>;
}

export default function App() {
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem("orion_chat_sessions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentSessionId, setCurrentSessionId] = useState(() => "session_" + Date.now());
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const messagesEndRef = useRef(null);
  const isStarted = messages.length > 0;

  useEffect(() => {
    try {
      localStorage.setItem("orion_chat_sessions", JSON.stringify(sessions));
    } catch (e) {
      console.error("Failed to save sessions", e);
    }
  }, [sessions]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const updateSessionHistory = (newMessages, sid) => {
    if (!newMessages || newMessages.length === 0) return;

    setSessions((prevSessions) => {
      const activeId = sid || currentSessionId;
      const firstUserMsg = newMessages.find(m => m.sender === "user")?.text || "Consultation";
      const title = firstUserMsg.slice(0, 26) + (firstUserMsg.length > 26 ? "..." : "");
      
      const updatedItem = {
        id: activeId,
        title: title,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        messages: newMessages
      };

      const existingIndex = prevSessions.findIndex(s => s.id === activeId);
      if (existingIndex >= 0) {
        const copy = [...prevSessions];
        copy[existingIndex] = updatedItem;
        return copy;
      } else {
        return [updatedItem, ...prevSessions];
      }
    });
  };

  const formatPayloadToText = (data) => {
    if (data.type === "question" || data.type === "conflict") {
      return data.message;
    }

    if (data.type === "recommendation" && data.recommendations) {
      let response = `Based on your presentation, here is the clinical evaluation:\n\n`;

      data.recommendations.forEach((rec) => {
        response += `• #${rec.rank} ${rec.herb} (${rec.scientific_name || "Formulation"})\n`;
        response += `  ${rec.reason}\n\n`;
        if (rec.evidence_trail) {
          response += `  • Evidence Trail: ${rec.evidence_trail.join(" | ")}\n`;
        }
        if (rec.source) {
          response += `  • Monograph Source: ${rec.source.text} — ${rec.source.chapter} (${rec.source.reference})\n\n`;
        }
      });

      if (data.lifestyle && data.lifestyle.length > 0) {
        response += `Recommended Regimen:\n`;
        data.lifestyle.forEach((item) => {
          response += `• ${item.text} (${item.source})\n`;
        });
      }

      return response;
    }

    return data.message || "Consultation completed.";
  };

  const handleSend = async (userText) => {
    const query = (userText || input).trim();
    if (!query || loading) return;

    setInput("");
    setError(null);
    setLoading(true);

    const userMessage = { id: Date.now(), sender: "user", text: query, options: null, isNew: false };
    const updatedWithUser = [...messages, userMessage];
    setMessages(updatedWithUser);
    updateSessionHistory(updatedWithUser, currentSessionId);

    try {
      const data = await sendMessage(currentSessionId, query);

      if (data.type === "error") {
        setError(data.message || "Diagnostic pipeline error.");
        setLoading(false);
        return;
      }

      const formattedText = formatPayloadToText(data);
      const options = data.options || (data.tiebreaker ? data.tiebreaker.options : null);

      const assistantMessage = {
        id: Date.now() + 1,
        sender: "assistant",
        text: formattedText,
        options: options,
        isNew: true
      };

      const finalMessages = [...updatedWithUser, assistantMessage];
      setMessages(finalMessages);
      updateSessionHistory(finalMessages, currentSessionId);
    } catch (err) {
      setError("Unable to connect to Orion reasoning cluster.");
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    const newId = "session_" + Date.now();
    setCurrentSessionId(newId);
    setMessages([]);
    setInput("");
    setError(null);
    setLoading(false);
  };

  const handleSelectSession = (session) => {
    setCurrentSessionId(session.id);
    setMessages(session.messages.map(m => ({ ...m, isNew: false })) || []);
    setError(null);
  };

  const handleDeleteSession = (e, id) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      handleNewChat();
    }
  };

  return (
    <div className="fixed inset-0 flex h-screen w-screen text-slate-900 overflow-hidden font-robout selection:bg-emerald-500/30 selection:text-emerald-950">
      
      {/* High-Visibility Centered Wallpaper */}
      <div 
        className="absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none transition-all duration-700"
        style={{ backgroundImage: `url(${ayurBg})` }}
      />
      <div className="absolute inset-0 bg-white/20 pointer-events-none" />

      {/* ================= SIDEBAR ================= */}
      <aside className={`relative z-40 flex flex-col h-full border-r border-white/40 bg-white/60 backdrop-blur-xl transition-all duration-300 shadow-xl shrink-0 ${
        isSidebarOpen ? "w-64 sm:w-72" : "w-0 -translate-x-full opacity-0 pointer-events-none"
      }`}>
        <div className="h-16 p-3 border-b border-white/40 flex items-center justify-between gap-2 shrink-0 bg-white/40">
          <button
            type="button"
            onClick={handleNewChat}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:opacity-95 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-700/20 transition duration-200 cursor-pointer group"
          >
            <Plus className="w-4 h-4 stroke-[3] group-hover:rotate-90 transition-transform duration-300" />
            <span>New Chat</span>
          </button>
          
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-white/60 active:scale-90 transition duration-150 cursor-pointer"
            title="Close sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 min-h-0">
          <div className="px-2 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700">
            Recent Consultations
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-600 italic">
              No previous chats saved
            </div>
          ) : (
            sessions.map((s) => (
              <div
                key={s.id}
                onClick={() => handleSelectSession(s)}
                className={`group flex items-center justify-between p-2.5 rounded-xl text-xs cursor-pointer transition-all duration-200 border ${
                  s.id === currentSessionId
                    ? "bg-white/90 border-emerald-400 text-emerald-950 font-bold shadow-md translate-x-1"
                    : "border-transparent hover:bg-white/70 hover:translate-x-1 text-slate-800 font-medium"
                }`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <MessageSquare className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                    s.id === currentSessionId ? "text-emerald-600" : "text-slate-500 group-hover:text-emerald-600"
                  }`} />
                  <div className="truncate">
                    <p className="truncate text-[13px] font-medium">{s.title}</p>
                    <span className="text-[10px] text-slate-600 font-mono font-normal">{s.timestamp}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleDeleteSession(e, s.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-rose-600 hover:scale-110 active:scale-95 rounded transition cursor-pointer"
                  title="Delete chat"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="h-12 px-4 border-t border-white/40 text-[11px] font-mono text-slate-700 flex items-center justify-between shrink-0 bg-white/40">
          <span>AyurMemory Core</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping"></span>
        </div>
      </aside>

      {/* ================= MAIN INTERFACE ================= */}
      <div className="relative z-10 flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-white/40 bg-white/45 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shrink-0 shadow-sm z-30 transition-all">
          <div className="flex items-center gap-3">
            {!isSidebarOpen && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 rounded-xl bg-white/70 border border-white/60 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 active:scale-90 transition duration-150 cursor-pointer shadow-sm"
                title="Open sidebar"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            )}

            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-amber-500 p-[1.5px] shadow-sm animate-glow-active">
              <div className="w-full h-full bg-slate-900 rounded-[9px] flex items-center justify-center text-emerald-300">
                <Activity className="w-4 h-4 text-emerald-300 animate-pulse" />
              </div>
            </div>
            
            <h1 className="text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 via-teal-800 to-amber-800 font-extrabold">
              ORION
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-emerald-300/80 text-emerald-900 text-xs font-mono font-bold shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 animate-pulse" />
              <span>Safety Core Active</span>
            </div>
            <button
              type="button"
              onClick={handleNewChat}
              className="flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:opacity-95 active:scale-95 text-white font-bold shadow-md shadow-emerald-700/20 hover:shadow-lg transition duration-150 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>New Chat</span>
            </button>
          </div>
        </header>

        {/* Dynamic Chat Flow Area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth min-h-0">
          {!isStarted ? (
            /* HERO LANDING VIEW */
            <div className="flex flex-col items-center justify-center min-h-[80%] max-w-2xl mx-auto w-full animate-message-enter">
              
              {/* Skiper84 Animated Component */}
              <Skiper84 
                title="ORION AYURVEDIC MATRIX"
                subtitle="Classical indication mapping & active prakriti diagnosis"
                badge="AyurEngine Online"
                onAction={() => handleSend("Initiate Ayurvedic health consultation")}
              />

              {/* Frosted Input Capsule */}
              <div className="w-full bg-white/75 backdrop-blur-2xl border border-white/80 hover:border-emerald-500 rounded-3xl p-3.5 shadow-2xl hover:shadow-emerald-500/20 focus-within:shadow-2xl focus-within:shadow-emerald-500/25 focus-within:border-emerald-600 transition-all duration-300">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  rows={2}
                  placeholder="Describe symptoms, prakriti imbalance, or health concerns..."
                  className="w-full bg-transparent px-3 py-1.5 text-[15px] text-slate-900 placeholder-slate-600 focus:outline-none resize-none font-medium"
                />

                <div className="flex items-center justify-end pt-3 border-t border-slate-300/60 mt-1 gap-2">
                  <button
                    type="button"
                    className="p-2 text-slate-600 hover:text-emerald-700 hover:bg-white/60 rounded-xl transition duration-150 cursor-pointer"
                    title="Attach health records"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!input.trim() || loading}
                    className="w-9 h-9 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-30 active:scale-90 text-white flex items-center justify-center transition-all duration-200 shadow-lg shadow-emerald-700/30 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              </div>

              {/* Demo Scenario Buttons */}
              <div className="w-full mt-6">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-800 mb-3 px-1 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700 animate-spin" />
                  <span>Quick Scenario Test Triggers</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSend("I have insomnia and extreme nervous stress")}
                    className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/80 to-white/40 hover:from-emerald-500 hover:to-emerald-600 hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-md cursor-pointer text-left"
                  >
                    <div className="p-3.5 rounded-[15px] bg-white/75 backdrop-blur-xl h-full">
                      <span className="text-sm font-semibold text-emerald-950 block group-hover:text-emerald-700 transition-colors">Clean Flow</span>
                      <span className="text-xs text-slate-700 mt-1 block">Insomnia & Stress</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSend("I have a persistent cough")}
                    className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/80 to-white/40 hover:from-teal-500 hover:to-cyan-500 hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-md cursor-pointer text-left"
                  >
                    <div className="p-3.5 rounded-[15px] bg-white/75 backdrop-blur-xl h-full">
                      <span className="text-sm font-semibold text-teal-950 block group-hover:text-teal-700 transition-colors">Branching Flow</span>
                      <span className="text-xs text-slate-700 mt-1 block">Clarify Cough Type</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSend("I have severe burning acidity along with cold watery diarrhea clash")}
                    className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/80 to-white/40 hover:from-amber-500 hover:to-rose-500 hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-md cursor-pointer text-left"
                  >
                    <div className="p-3.5 rounded-[15px] bg-white/75 backdrop-blur-xl h-full">
                      <span className="text-sm font-semibold text-amber-950 block group-hover:text-amber-700 transition-colors">Conflict Flow</span>
                      <span className="text-xs text-slate-700 mt-1 block">Physiological Clash</span>
                    </div>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            /* CONVERSATION MESSAGE STREAM IN ROBOUT TYPOGRAPHY */
            <div className="max-w-3xl mx-auto w-full space-y-6 pb-6">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-3 sm:gap-4 animate-message-enter ${
                    m.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {m.sender === "assistant" && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-amber-500 text-white flex items-center justify-center shrink-0 mt-1 shadow-md shadow-emerald-500/20 animate-glow-active">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className="max-w-[85%] sm:max-w-[80%] space-y-3">
                    <div
                      className={`rounded-3xl px-5 py-4 transition-all duration-200 backdrop-blur-2xl ${
                        m.sender === "user"
                          ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white font-medium text-[14px] sm:text-[15px] leading-relaxed rounded-tr-none shadow-lg shadow-emerald-700/20"
                          : "bg-white/85 border border-white/80 text-slate-900 text-[14px] sm:text-[15px] leading-relaxed rounded-tl-none shadow-md hover:shadow-lg font-normal"
                      }`}
                    >
                      {m.sender === "assistant" && m.isNew ? (
                        <TypewriterMessage text={m.text} />
                      ) : (
                        <div className="whitespace-pre-wrap">{m.text}</div>
                      )}
                    </div>

                    {/* Interactive Option Chips */}
                    {m.options && m.options.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1 animate-message-enter">
                        {m.options.map((opt, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSend(opt)}
                            className="group flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/90 hover:border-emerald-500 text-xs font-semibold text-slate-800 hover:text-emerald-950 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
                          >
                            <span>{opt}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {m.sender === "user" && (
                    <div className="w-8 h-8 rounded-xl bg-white/90 border border-white text-slate-800 font-bold flex items-center justify-center shrink-0 mt-1 shadow-sm">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Orion Reasoning Indicator */}
              {loading && (
                <div className="flex gap-3 items-center animate-message-enter">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/20 animate-glow-active">
                    <Bot className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-white/85 backdrop-blur-2xl border border-emerald-300 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-3 shadow-md">
                    <div className="flex gap-1.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce-1"></span>
                      <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce-2"></span>
                      <span className="w-2 h-2 rounded-full bg-amber-600 animate-bounce-3"></span>
                    </div>
                    <span className="text-xs font-medium tracking-tight text-emerald-950">
                      Orion is reasoning...
                    </span>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-4 bg-rose-50/90 backdrop-blur-md border border-rose-300 text-rose-800 text-xs rounded-2xl shadow-sm animate-message-enter font-medium">
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Bottom Input Area */}
        {isStarted && (
          <footer className="p-4 bg-white/45 backdrop-blur-xl border-t border-white/40 shrink-0 z-20 transition-all">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/80 backdrop-blur-2xl border border-white/80 hover:border-emerald-400 rounded-2xl p-3 shadow-lg hover:shadow-xl focus-within:shadow-2xl focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all duration-200">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  rows={1}
                  placeholder="Reply to Orion..."
                  disabled={loading}
                  className="w-full bg-transparent px-2.5 py-1 text-[15px] text-slate-900 placeholder-slate-600 focus:outline-none resize-none disabled:opacity-50 font-normal"
                />

                <div className="flex items-center justify-end pt-2 border-t border-slate-300/50 mt-1 gap-2">
                  <button
                    type="button"
                    className="p-1.5 text-slate-600 hover:text-emerald-700 hover:scale-110 active:scale-95 transition-all duration-150 cursor-pointer"
                    title="Attach file"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!input.trim() || loading}
                    className="w-8 h-8 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:opacity-95 active:scale-90 disabled:opacity-30 text-white flex items-center justify-center transition-all duration-200 shadow-md shadow-emerald-700/20 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              </div>
            </div>
          </footer>
        )}

      </div>
    </div>
  );
}