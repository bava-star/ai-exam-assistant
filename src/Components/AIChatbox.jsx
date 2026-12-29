import React, { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  Copy,
  Check,
  Trash2,
  Maximize2,
  Minimize2
} from "lucide-react";
import { subjectsData } from "../data/subjectsData";
import { findSubjectMatch, formatSubjectAnswer } from "../utils/subjectAnswerLookup";

const STORAGE_KEY = "eduai_chat_history_v2";
const CACHE_PREFIX = "eduai_cache_v2_";
const GEMINI_MODEL = "gemini-3.5-flash-lite";

const QUICK_PROMPTS = [
  { label: "Explain Simply", text: "Explain this topic like I am 10 years old: " },
  { label: "Give Example", text: "Give me 2 easy real-life examples of " },
  { label: "3 Practice MCQs", text: "Create 3 practice MCQs with answers on " },
  { label: "1-Day Study Plan", text: "Give me a simple 1-day exam revision plan for " }
];

const INITIAL_MESSAGE = {
  id: 1,
  role: "model",
  text: "Hi! I am your EduAI Tutor. Ask any doubt or related question from English, Tamil, Maths, Science, or Social—I'll check your lesson notes and MCQs first."
};

function getLocalFallback(question, subjectId, subjectMatch, reason = "") {
  const header = reason ? `[Offline Notes • ${reason}]\n\n` : "[Offline Notes]\n\n";

  if (subjectMatch) {
    return header + formatSubjectAnswer(subjectMatch);
  }

  const q = question.toLowerCase();
  const pool =
    subjectId === "all"
      ? subjectsData
      : subjectsData.filter((s) => s.id === subjectId);

  for (const sub of pool) {
    for (const lesson of sub.lessons || []) {
      const hay = `${lesson.title} ${lesson.notes} ${(lesson.examples || []).join(" ")}`.toLowerCase();
      const words = q.split(/\W+/).filter((w) => w.length > 3);
      if (words.some((w) => hay.includes(w))) {
        const firstMcq = lesson.mcqs?.[0];
        return (
          `${header}${sub.name}: ${lesson.title}\n` +
          `Notes: ${lesson.notes}\n` +
          `Example: ${lesson.examples?.[0] || "Check the lesson card for examples."}` +
          (firstMcq
            ? `\n\nPractice MCQ: ${firstMcq.question}\nAnswer: ${firstMcq.answer}` +
              (firstMcq.explanation ? `\nReason: ${firstMcq.explanation}` : "")
            : "")
        );
      }
    }
  }

  return (
    `${header}` +
    `1) Break the topic into Meaning, Key Rule/Formula, and 1 Example.\n` +
    `2) Open a subject card to view its Flowchart, Notes, and MCQs.\n` +
    `3) Add VITE_GEMINI_API_KEY in .env to unlock Live AI answers.`
  );
}

export default function AIChatbox({ activeSubject = null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [subjectId, setSubjectId] = useState(activeSubject?.id || "all");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(import.meta.env.VITE_GEMINI_API_KEY ? "live" : "offline");
  const [listening, setListening] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [INITIAL_MESSAGE];
    } catch {
      return [INITIAL_MESSAGE];
    }
  });

  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (activeSubject?.id) setSubjectId(activeSubject.id);
  }, [activeSubject]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage quota errors
    }
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (overrideText) => {
    const trimmed = (overrideText ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg = { id: Date.now(), role: "user", text: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    const subjectMatch = findSubjectMatch(trimmed, subjectId);
    const localSubjectReply = subjectMatch ? formatSubjectAnswer(subjectMatch) : null;

    // Direct bank only when explicitly asking for MCQ list / options / answers
    const wantsDirectBank =
      Boolean(localSubjectReply) &&
      /\b(mcq|mcqs|option|options|related questions|list questions)\b/i.test(trimmed);

    if (wantsDirectBank) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, role: "model", text: localSubjectReply }
        ]);
        setLoading(false);
      }, 150);
      return;
    }

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const selectedSubjectObj = subjectsData.find((s) => s.id === subjectId);
    const subjectLabel = selectedSubjectObj
      ? selectedSubjectObj.name
      : "General (English, Tamil, Maths, Science, Social)";

    if (!apiKey) {
      setMode("offline");
      setTimeout(() => {
        const reply = getLocalFallback(trimmed, subjectId, subjectMatch, "Missing VITE_GEMINI_API_KEY");
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "model", text: reply }]);
        setLoading(false);
      }, 200);
      return;
    }

    const cacheKey = `${CACHE_PREFIX}${subjectId}_${trimmed.toLowerCase()}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      setMode("live");
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "model", text: cached }]);
      setLoading(false);
      return;
    }

    try {
      const systemPrompt =
        `You are EduAI, a friendly exam preparation tutor for students. Current subject: ${subjectLabel}. ` +
        `Respond in clear, simple language. When explaining a concept, structure your answer as: ` +
        `1) Simple Meaning, 2) Easy Example, 3) Exam Memory Tip. ` +
        `If matching study notes or MCQs are provided, keep those exact answers accurate and also briefly mention any related MCQ answers. ` +
        `If the subject is Tamil, you may reply in simple Tamil with English terms where helpful.`;

      const recentContents = nextMessages.slice(-6).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      const contextPrefix = localSubjectReply
        ? `Reference material from the student's subjectsData (keep answers consistent):\n${localSubjectReply}\n\nStudent question: `
        : "";

      const contentsWithContext = contextPrefix
        ? [
            ...recentContents.slice(0, -1),
            { role: "user", parts: [{ text: contextPrefix + trimmed }] }
          ]
        : recentContents;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: contentsWithContext
          })
        }
      );

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(`HTTP ${res.status}: ${errBody?.error?.message || "API error"}`);
      }

      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!reply) throw new Error("Empty response from Gemini");

      const finalReply = localSubjectReply
        ? `${reply}\n\n---\n${localSubjectReply}`
        : reply;

      setMode("live");
      try {
        localStorage.setItem(cacheKey, finalReply);
      } catch {
        // Ignore storage quota errors
      }
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "model", text: finalReply }]);
    } catch (err) {
      setMode("offline");
      const reason = err?.message || "Network/API error";
      const fallback = getLocalFallback(trimmed, subjectId, subjectMatch, reason);
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "model", text: fallback }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser. Try Chrome or Edge.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = subjectId === "tamil" ? "ta-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = subjectId === "tamil" ? "ta-IN" : "en-IN";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const copyText = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const clearChat = () => {
    window.speechSynthesis?.cancel();
    setMessages([INITIAL_MESSAGE]);
    localStorage.removeItem(STORAGE_KEY);
    Object.keys(localStorage)
      .filter((k) => k.startsWith("eduai_cache_"))
      .forEach((k) => localStorage.removeItem(k));
  };

  return (
    <div className="chat-widget">
      {isOpen ? (
        <div className={`chat-window ${isExpanded ? "expanded" : ""}`}>
          <div className="chat-header">
            <div className="chat-title">
              <span>EduAI Tutor</span>
              <span className={`mode-badge ${mode}`}>
                {mode === "live" ? "Live AI" : "Offline Notes"}
              </span>
            </div>
            <div className="chat-actions">
              <button type="button" title="Clear chat & cache" onClick={clearChat}>
                <Trash2 size={15} />
              </button>
              <button
                type="button"
                title={isExpanded ? "Minimize" : "Expand"}
                onClick={() => setIsExpanded((v) => !v)}
              >
                {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
              <button type="button" title="Close" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="chat-toolbar">
            <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
              <option value="all">All Subjects</option>
              {subjectsData.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="chat-body">
            {messages.map((m) => (
              <div key={m.id} className={`msg ${m.role === "user" ? "user" : "ai"}`}>
                <div className="msg-text">{m.text}</div>
                {m.role === "model" && (
                  <div className="msg-tools">
                    <button type="button" title="Read aloud" onClick={() => speakText(m.text)}>
                      <Volume2 size={13} />
                    </button>
                    <button type="button" title="Copy" onClick={() => copyText(m.id, m.text)}>
                      {copiedId === m.id ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="msg ai typing">Thinking...</div>}
            <div ref={endRef} />
          </div>

          <div className="quick-chips">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => setInput(q.text)}
              >
                {q.label}
              </button>
            ))}
          </div>

          <div className="chat-footer">
            <button
              type="button"
              className={`icon-btn ${listening ? "listening" : ""}`}
              title="Voice input"
              onClick={toggleVoiceInput}
            >
              {listening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <input
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask a doubt or related MCQ..."
            />
            <button type="button" className="send-btn" disabled={loading} onClick={() => sendMessage()}>
              <Send size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="chat-toggle" onClick={() => setIsOpen(true)}>
          <MessageCircle size={22} /> Ask AI
        </button>
      )}
    </div>
  );
}