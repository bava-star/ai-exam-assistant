import React, { useState, useEffect, useRef } from 'react';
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
  Minimize2,
  BookOpen,
  Calendar,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Gift,
  User,
  LogOut,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  Menu
} from 'lucide-react';

// ==========================================
// DATA: Subjects, Flowcharts, Notes & MCQs
// ==========================================
const SUBJECTS_DATA = [
  {
    id: 'english',
    name: 'English',
    icon: '📚',
    color: 'from-indigo-500 to-blue-600',
    accent: 'border-indigo-500',
    badge: 'bg-indigo-100 text-indigo-700',
    lessons: [
      {
        title: 'Parts of Speech',
        flowchart: [
          'Words in a Sentence',
          'Noun / Pronoun (Names)',
          'Verb / Adverb (Actions)',
          'Adjective / Conjunction (Describers & Linkers)'
        ],
        notes:
          'Parts of speech explain how a word functions in a sentence. There are 8 main parts of speech: Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection.',
        examples: [
          'Noun: Chennai is a vibrant coastal city.',
          'Verb: She practices maths every morning.',
          'Adjective: The clear blue sky looks calm.'
        ],
        mcqs: [
          {
            question: "Which word is a Verb in: 'The dog barked loudly'?",
            options: ['dog', 'barked', 'loudly', 'The'],
            answer: 'barked'
          },
          {
            question: "Identify the Adjective: 'She wore a bright yellow dress.'",
            options: ['wore', 'bright', 'she', 'dress'],
            answer: 'bright'
          }
        ]
      }
    ]
  },
  {
    id: 'tamil',
    name: 'Tamil (தமிழ்)',
    icon: '📖',
    color: 'from-amber-500 to-orange-600',
    accent: 'border-amber-500',
    badge: 'bg-amber-100 text-amber-800',
    lessons: [
      {
        title: 'திருக்குறள் (Thirukkural)',
        flowchart: [
          'திருக்குறள் (1330 குறள்கள்)',
          'அறத்துப்பால் (38 அதிகாரங்கள்)',
          'பொருட்பால் (70 அதிகாரங்கள்)',
          'காமத்துப்பால் (25 அதிகாரங்கள்)'
        ],
        notes:
          'திருவள்ளுவரால் இயற்றப்பட்ட திருக்குறள் 133 அதிகாரங்களும் 1330 குறள்களும் கொண்ட உலகப் பொதுமறையாகும். இது வாழ்வியல் நெறிகளை எளிமையாக விளக்குகிறது.',
        examples: [
          'அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு.',
          'கற்க கசடறக் கற்பவை கற்றபின் நிற்க அதற்குத் தக.'
        ],
        mcqs: [
          {
            question: 'திருக்குறளில் உள்ள மொத்த அதிகாரங்கள் எத்தனை?',
            options: ['120', '133', '130', '100'],
            answer: '133'
          },
          {
            question: 'திருக்குறள் எத்தனை முப்பால்களைக் கொண்டது?',
            options: ['2', '3', '4', '5'],
            answer: '3'
          }
        ]
      }
    ]
  },
  {
    id: 'maths',
    name: 'Maths',
    icon: '➗',
    color: 'from-emerald-500 to-teal-600',
    accent: 'border-emerald-500',
    badge: 'bg-emerald-100 text-emerald-700',
    lessons: [
      {
        title: 'Linear Equations',
        flowchart: [
          'Identify Variable (x)',
          'Move Constants to One Side',
          'Divide or Multiply to Isolate x',
          'Substitute Back to Verify'
        ],
        notes:
          'A linear equation is an algebraic equation where the highest power of the variable is 1. Standard form: ax + b = c. Whatever operation you do on the left side, do the exact same on the right side.',
        examples: [
          'Solve: 2x + 4 = 10 → Subtract 4: 2x = 6 → Divide by 2: x = 3',
          'Check: 2(3) + 4 = 6 + 4 = 10 ✓'
        ],
        mcqs: [
          {
            question: 'If x + 5 = 12, what is the value of x?',
            options: ['5', '6', '7', '8'],
            answer: '7'
          },
          {
            question: 'Solve for x: 3x = 21',
            options: ['6', '7', '8', '9'],
            answer: '7'
          }
        ]
      }
    ]
  },
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    color: 'from-sky-500 to-blue-600',
    accent: 'border-sky-500',
    badge: 'bg-sky-100 text-sky-700',
    lessons: [
      {
        title: 'Photosynthesis',
        flowchart: [
          'Sunlight + CO₂ + Water',
          'Absorbed by Chlorophyll in Leaves',
          'Converted into Glucose (Food)',
          'Oxygen (O₂) Released to Air'
        ],
        notes:
          'Photosynthesis is the biological process by which green plants synthesize their own food using sunlight, carbon dioxide from the air, and water from the soil.',
        examples: [
          '6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ (Glucose) + 6O₂',
          'Chlorophyll is the green pigment that traps solar energy.'
        ],
        mcqs: [
          {
            question: 'Which gas do plants release during photosynthesis?',
            options: ['Carbon Dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'],
            answer: 'Oxygen'
          },
          {
            question: 'Which pigment gives leaves their green color?',
            options: ['Melanin', 'Hemoglobin', 'Chlorophyll', 'Keratin'],
            answer: 'Chlorophyll'
          }
        ]
      }
    ]
  },
  {
    id: 'social',
    name: 'Social Science',
    icon: '🌍',
    color: 'from-rose-500 to-red-600',
    accent: 'border-rose-500',
    badge: 'bg-rose-100 text-rose-700',
    lessons: [
      {
        title: 'Indian Freedom Movement',
        flowchart: [
          '1857 First War of Independence',
          '1885 Formation of INC',
          '1920 Non-Cooperation Movement',
          '1947 Independence (Aug 15)'
        ],
        notes:
          'India achieved independence on August 15, 1947, through decades of united struggle combining non-violent civil disobedience (Satyagraha) and mass movements.',
        examples: [
          'Dandi Salt March (1930) led by Mahatma Gandhi.',
          'Quit India Movement (1942) sparked the final push for freedom.'
        ],
        mcqs: [
          {
            question: 'In which year did India get Independence?',
            options: ['1945', '1946', '1947', '1950'],
            answer: '1947'
          },
          {
            question: 'Who led the Quit India Movement of 1942?',
            options: ['Mahatma Gandhi', 'Subhas Chandra Bose', 'Bhagat Singh', 'Sardar Patel'],
            answer: 'Mahatma Gandhi'
          }
        ]
      }
    ]
  }
];

const HERO_SLIDES = [
  {
    title: 'AI-Powered Exam Preparation',
    desc: 'Clear every doubt instantly with your patient, 24/7 AI Doubt-Solver Tutor supporting voice input and Tamil.',
    tag: 'Smart AI Tutor',
    bg: 'from-indigo-600 via-indigo-700 to-slate-900',
    icon: <Sparkles className="w-12 h-12 text-indigo-200" />
  },
  {
    title: 'Visual Flowcharts & Easy Notes',
    desc: 'Master English, Tamil, Maths, Science & Social Science with step-by-step flowcharts and instant practice MCQs.',
    tag: 'Faster Revision',
    bg: 'from-slate-800 via-indigo-800 to-blue-900',
    icon: <BookOpen className="w-12 h-12 text-sky-200" />
  },
  {
    title: 'Daily Study Schedule & Funny Gifts',
    desc: 'Check off your daily revision goals and unlock hilarious emoji rewards like the Dancing Banana & Unicorn of Genius!',
    tag: 'Fun Motivation',
    bg: 'from-indigo-700 via-purple-700 to-slate-900',
    icon: <Gift className="w-12 h-12 text-amber-300" />
  }
];

const FUNNY_GIFTS = [
  { emoji: '🍌💃', name: 'Dancing Banana!', msg: 'Your brain just leveled up!' },
  { emoji: '🦄✨', name: 'Unicorn of Genius!', msg: 'Pure exam magic unlocked!' },
  { emoji: '🚀🏆', name: 'Rocket to 100/100!', msg: 'Full marks incoming!' },
  { emoji: '😎🍕', name: 'Cool Pizza Slice!', msg: 'You earned a study snack break!' },
  { emoji: '🐱🥳', name: 'Party Cat!', msg: 'Meow! Awesome consistency!' }
];

const QUICK_PROMPTS = [
  { label: 'Explain Simply', text: 'Explain this topic like I am 10 years old: ' },
  { label: 'Give Example', text: 'Give me 2 easy real-life examples of ' },
  { label: '3 Practice MCQs', text: 'Create 3 practice MCQs with answers on ' },
  { label: '1-Day Study Plan', text: 'Give me a simple 1-day exam revision plan for ' }
];

const INITIAL_TASKS = [
  {
    id: 1,
    day: 'Day 1',
    subject: 'Maths',
    topic: 'Solve 5 Linear Equations',
    note: 'Remember: whatever you do to the left side of =, do to the right side!',
    done: false
  },
  {
    id: 2,
    day: 'Day 2',
    subject: 'Science',
    topic: 'Draw the Photosynthesis Flowchart',
    note: 'Sunlight + CO₂ + Water → Glucose + Oxygen.',
    done: false
  },
  {
    id: 3,
    day: 'Day 3',
    subject: 'Tamil',
    topic: 'Memorize 2 Thirukkural Couplets',
    note: 'Read the meaning aloud first—it makes memorizing 2x faster.',
    done: false
  },
  {
    id: 4,
    day: 'Day 4',
    subject: 'English',
    topic: 'Practice 8 Parts of Speech',
    note: 'Write 1 example sentence for Noun, Verb, and Adjective.',
    done: false
  }
];

const STORAGE_KEY = 'eduai_prep_chat_history_v1';
const INITIAL_CHAT = [
  {
    id: 1,
    role: 'model',
    text: "Hi! I'm your EduAI Doubt-Solver 🤖\nPick a subject above, tap a quick prompt, type, or use the mic to ask any doubt in English or Tamil!"
  }
];

// Local offline fallback so the chatbot works seamlessly without an API key
function getLocalFallback(question, selectedSubjectId) {
  const q = question.toLowerCase();
  const pool =
    selectedSubjectId === 'all'
      ? SUBJECTS_DATA
      : SUBJECTS_DATA.filter((s) => s.id === selectedSubjectId);

  for (const sub of pool) {
    for (const lesson of sub.lessons || []) {
      const hay = `${sub.name} ${lesson.title} ${lesson.notes} ${lesson.examples.join(' ')}`.toLowerCase();
      const words = q.split(/\W+/).filter((w) => w.length > 3);
      if (words.some((w) => hay.includes(w))) {
        const mcq = lesson.mcqs?.[0];
        return (
          `[Offline Notes • ${sub.name}: ${lesson.title}]\n\n` +
          `1. Simple Meaning:\n${lesson.notes}\n\n` +
          `2. Easy Example:\n${lesson.examples[0]}\n\n` +
          `3. Quick Exam Tip:\nRevise the flowchart steps in order before answering MCQs.` +
          (mcq ? `\n\nTry this MCQ: ${mcq.question}\nAnswer: ${mcq.answer}` : '')
        );
      }
    }
  }

  return (
    `[Study Tip]\n\n` +
    `1. Simple Meaning: Break "${question.slice(0, 40)}" into 1 core definition.\n` +
    `2. Easy Example: Connect it to something from daily life.\n` +
    `3. Quick Exam Tip: Open a subject card above to review its visual flowchart, notes, and practice MCQs!`
  );
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSubject, setActiveSubject] = useState(null);
  const [mcqSelections, setMcqSelections] = useState({});
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [latestGift, setLatestGift] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth Modal State
  const [authModal, setAuthModal] = useState(null); // 'login' | 'register' | null
  const [user, setUser] = useState(() => {
    try {
      return localStorage.getItem('eduai_user') || null;
    } catch {
      return null;
    }
  });
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [toast, setToast] = useState('');

  // AI Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatExpanded, setChatExpanded] = useState(false);
  const [chatSubjectId, setChatSubjectId] = useState('all');
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [chatMode, setChatMode] = useState('live');
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_CHAT;
    } catch {
      return INITIAL_CHAT;
    }
  });

  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  // Auto-advance Hero Carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Persist chat history & auto-scroll
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage quota errors
    }
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatLoading, chatOpen]);

  // Sync chatbot subject switcher when opening a lesson
  useEffect(() => {
    if (activeSubject?.id) {
      setChatSubjectId(activeSubject.id);
    }
  }, [activeSubject]);

  // Handle Study Task Completion + Funny Emoji Gift
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextDone = !t.done;
        if (nextDone) {
          const gift = FUNNY_GIFTS[Math.floor(Math.random() * FUNNY_GIFTS.length)];
          setLatestGift(gift);
        }
        return { ...t, done: nextDone };
      })
    );
  };

  // Handle Auth Submit
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const displayName = authModal === 'register' && authName.trim() ? authName.trim() : authEmail.split('@')[0] || 'Student';
    setUser(displayName);
    try {
      localStorage.setItem('eduai_user', displayName);
    } catch {
      // Ignore
    }
    setAuthModal(null);
    setAuthEmail('');
    setAuthName('');
    showToast(`Welcome, ${displayName}! Ready to ace your exams? 🎓`);
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('eduai_user');
    } catch {
      // Ignore
    }
    showToast('Logged out successfully.');
  };

  // Trigger AI Chatbot from inside a lesson
  const askAIFromLesson = (subjectId, promptText) => {
    setChatSubjectId(subjectId);
    setChatOpen(true);
    setChatInput(promptText);
  };

  // Gemini API Call with Exponential Backoff & Offline Fallback
  const sendMessage = async (overrideText) => {
    const trimmed = (overrideText ?? chatInput).trim();
    if (!trimmed || chatLoading) return;

    const userMsg = { id: Date.now(), role: 'user', text: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setChatInput('');
    setChatLoading(true);

    const selectedSubObj = SUBJECTS_DATA.find((s) => s.id === chatSubjectId);
    const subjectLabel = selectedSubObj
      ? selectedSubObj.name
      : 'English, Tamil, Maths, Science, and Social Science';

    const systemPrompt =
      `You are EduAI, a patient and encouraging exam preparation tutor for students. ` +
      `Current subject focus: ${subjectLabel}. ` +
      `Always respond in clear, simple language using this exact structure when explaining doubts:\n` +
      `1. Simple Meaning:\n` +
      `2. Easy Example:\n` +
      `3. Quick Exam Tip:\n` +
      `If the subject is Tamil, write in simple Tamil with helpful English terms in brackets if needed.`;

    const apiKey = ''; // Runtime environment provides key for gemini-3-flash-preview
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const recentContents = nextMessages.slice(-6).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const payload = {
      contents: recentContents,
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      }
    };

    let reply = null;
    const delays = [1000, 2000];

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          reply = text;
          setChatMode('live');
          break;
        }
      } catch {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
        }
      }
    }

    if (!reply) {
      setChatMode('offline');
      reply = getLocalFallback(trimmed, chatSubjectId);
    }

    setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'model', text: reply }]);
    setChatLoading(false);
  };

  // Voice Input (Web Speech API)
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice input is not supported in this browser. Try Chrome or Edge.');
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = chatSubjectId === 'tamil' ? 'ta-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setChatInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  // Read Aloud (Speech Synthesis)
  const speakText = (text) => {
    if (!('speechSynthesis' in window)) {
      showToast('Read aloud is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = chatSubjectId === 'tamil' ? 'ta-IN' : 'en-IN';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  // Copy Reply
  const copyText = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const clearChat = () => {
    window.speechSynthesis?.cancel();
    setMessages(INITIAL_CHAT);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('Chat history cleared.');
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[120] bg-slate-900 text-white px-5 py-2.5 rounded-full shadow-xl text-sm font-medium flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {toast}
        </div>
      )}

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setActiveSubject(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight hover:opacity-90 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shadow-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span>
              EduAI <span className="text-indigo-400">Prep</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a
              href="#top"
              onClick={() => setActiveSubject(null)}
              className="hover:text-white transition"
            >
              Home
            </a>
            <a href="#subjects" className="hover:text-white transition">
              Subjects
            </a>
            <a href="#planner" className="hover:text-white transition">
              Study Planner
            </a>
            <a href="#about" className="hover:text-white transition">
              About Us
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-2 text-sm bg-slate-800 px-3 py-1.5 rounded-full text-indigo-300">
                  <User className="w-4 h-4" />
                  {user}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setAuthModal('login')}
                  className="px-4 py-1.5 rounded-lg text-sm font-medium border border-slate-700 hover:border-slate-500 text-slate-200 transition"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setAuthModal('register')}
                  className="px-4 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
                >
                  Register
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3">
            <a
              href="#top"
              onClick={() => {
                setActiveSubject(null);
                setMobileMenuOpen(false);
              }}
              className="block text-slate-200 hover:text-white"
            >
              Home
            </a>
            <a
              href="#subjects"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-200 hover:text-white"
            >
              Subjects
            </a>
            <a
              href="#planner"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-200 hover:text-white"
            >
              Study Planner
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-200 hover:text-white"
            >
              About Us
            </a>
            <div className="pt-2 border-t border-slate-800 flex gap-2">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2 rounded-lg bg-slate-800 text-sm text-white"
                >
                  Logout ({user})
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthModal('login');
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 rounded-lg border border-slate-700 text-sm text-white"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthModal('register');
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 rounded-lg bg-indigo-600 text-sm text-white"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* HERO CAROUSEL */}
      <section id="top" className="relative overflow-hidden">
        <div
          className={`bg-gradient-to-r ${HERO_SLIDES[activeSlide].bg} text-white transition-all duration-700`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {HERO_SLIDES[activeSlide].tag}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-4">
                {HERO_SLIDES[activeSlide].title}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 mb-8 leading-relaxed">
                {HERO_SLIDES[activeSlide].desc}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="px-6 py-3 rounded-xl bg-white text-indigo-900 font-bold text-sm hover:bg-indigo-50 shadow-lg flex items-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ask AI Doubt Solver
                </button>
                <a
                  href="#subjects"
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition"
                >
                  Explore Subjects
                </a>
              </div>
            </div>
            <div className="hidden md:flex w-44 h-44 rounded-3xl bg-white/10 backdrop-blur border border-white/20 items-center justify-center shadow-2xl">
              {HERO_SLIDES[activeSlide].icon}
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <button
          type="button"
          onClick={() =>
            setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === activeSlide ? 'w-7 bg-white' : 'w-2 bg-white/40'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
        {/* SUBJECTS SECTION / LESSON VIEW */}
        <section id="subjects">
          {activeSubject ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveSubject(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-100 shadow-sm transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Subjects
                </button>
                <button
                  type="button"
                  onClick={() =>
                    askAIFromLesson(
                      activeSubject.id,
                      `Explain "${activeSubject.lessons[0].title}" in simple steps with an example.`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-sm transition"
                >
                  <Sparkles className="w-4 h-4" />
                  Ask AI About This Lesson
                </button>
              </div>

              <div
                className={`p-6 rounded-2xl bg-gradient-to-r ${activeSubject.color} text-white shadow-lg flex items-center gap-4`}
              >
                <span className="text-5xl">{activeSubject.icon}</span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold">{activeSubject.name}</h2>
                  <p className="text-white/90 text-sm">
                    Visual Flowchart • Easy Notes • Examples • Practice MCQs
                  </p>
                </div>
              </div>

              {activeSubject.lessons.map((lesson, lIdx) => (
                <div
                  key={lIdx}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8"
                >
                  <div className="border-b border-slate-100 pb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${activeSubject.badge}`}>
                      Lesson {lIdx + 1}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900">{lesson.title}</h3>
                  </div>

                  {/* Flowchart */}
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      Step-by-Step Visual Flowchart
                    </h4>
                    <div className="flex flex-wrap items-center gap-3">
                      {lesson.flowchart.map((step, sIdx) => (
                        <React.Fragment key={sIdx}>
                          <div className="px-4 py-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-semibold text-sm shadow-sm">
                            {sIdx + 1}. {step}
                          </div>
                          {sIdx < lesson.flowchart.length - 1 && (
                            <ArrowRight className="w-5 h-5 text-indigo-400 shrink-0 hidden sm:block" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Notes & Examples */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                      <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        Easy Notes
                      </h4>
                      <p className="text-slate-700 leading-relaxed text-sm">{lesson.notes}</p>
                    </div>
                    <div className="bg-amber-50/60 rounded-xl p-5 border border-amber-200">
                      <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        Key Examples
                      </h4>
                      <ul className="space-y-2 text-sm text-amber-950 list-disc list-inside">
                        {lesson.examples.map((ex, eIdx) => (
                          <li key={eIdx}>{ex}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Practice MCQs */}
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-indigo-500" />
                      Interactive Practice MCQs
                    </h4>
                    <div className="space-y-4">
                      {lesson.mcqs.map((mcq, qIdx) => {
                        const key = `${activeSubject.id}-${lIdx}-${qIdx}`;
                        const chosen = mcqSelections[key];
                        const isCorrect = chosen === mcq.answer;
                        return (
                          <div
                            key={qIdx}
                            className="p-5 rounded-xl border border-slate-200 bg-slate-50/70"
                          >
                            <p className="font-semibold text-slate-900 mb-3">
                              Q{qIdx + 1}. {mcq.question}
                            </p>
                            <div className="grid sm:grid-cols-2 gap-2.5">
                              {mcq.options.map((opt) => {
                                let btnStyle =
                                  'bg-white border-slate-200 text-slate-700 hover:border-indigo-400';
                                if (chosen === opt) {
                                  btnStyle = isCorrect
                                    ? 'bg-emerald-600 border-emerald-600 text-white'
                                    : 'bg-rose-600 border-rose-600 text-white';
                                }
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() =>
                                      setMcqSelections((prev) => ({ ...prev, [key]: opt }))
                                    }
                                    className={`px-4 py-2.5 rounded-lg border text-sm font-medium text-left transition ${btnStyle}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {chosen && (
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                <span
                                  className={`text-sm font-semibold ${
                                    isCorrect ? 'text-emerald-700' : 'text-rose-700'
                                  }`}
                                >
                                  {isCorrect
                                    ? '✅ Correct! Awesome job!'
                                    : `❌ Not quite. Correct answer: ${mcq.answer}`}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    askAIFromLesson(
                                      activeSubject.id,
                                      `Why is "${mcq.answer}" the correct answer to: "${mcq.question}"? Explain simply.`
                                    )
                                  }
                                  className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-1"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  Ask AI to explain
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Select Your Subject</h2>
                <p className="text-slate-600">
                  Click any subject card to open visual flowcharts, crisp notes, examples, and
                  interactive practice MCQs.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {SUBJECTS_DATA.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setActiveSubject(sub);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className={`group bg-white rounded-2xl p-6 border border-slate-200 border-t-4 ${sub.accent} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-center flex flex-col items-center`}
                  >
                    <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                      {sub.icon}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{sub.name}</h3>
                    <p className="text-xs text-slate-500">Flowchart • Notes • MCQs</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* DAILY STUDY PLANNER & FUNNY EMOJI GIFTS */}
        <section id="planner" className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
                <Calendar className="w-7 h-7 text-indigo-600" />
                Daily Study Planner & Rewards
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Complete your daily exam targets and unlock funny emoji gifts!
              </p>
            </div>
            <div className="px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-sm font-bold">
              Progress: {completedCount} / {tasks.length} Done
            </div>
          </div>

          {latestGift && (
            <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-dashed border-amber-400 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{latestGift.emoji}</span>
                <div>
                  <p className="font-extrabold text-amber-900 text-base">
                    Gift Unlocked: {latestGift.name}
                  </p>
                  <p className="text-sm text-amber-800">{latestGift.msg}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLatestGift(null)}
                className="text-xs font-semibold text-amber-900 underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="grid gap-4">
            {tasks.map((t) => (
              <div
                key={t.id}
                onClick={() => toggleTask(t.id)}
                className={`p-4 sm:p-5 rounded-2xl border cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
                  t.done
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {t.done ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                        {t.day} • {t.subject}
                      </span>
                      <h3
                        className={`font-bold ${
                          t.done ? 'line-through text-slate-500' : 'text-slate-900'
                        }`}
                      >
                        {t.topic}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">📌 Daily Note: {t.note}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 px-4 py-1.5 rounded-xl text-xs font-bold text-center ${
                    t.done
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
                >
                  {t.done ? 'Completed! 🎉' : 'Mark Done & Get Gift'}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT US */}
        <section id="about">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">About EduAI Prep</h2>
            <p className="text-slate-600">
              Built to make exam preparation stress-free, visual, and enjoyable for every student.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl mb-4">
                🎯
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To help every student understand tough lessons in the simplest way possible with
                instant, patient AI explanations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center text-2xl mb-4">
                🧠
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Visual Smart Notes</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured step-by-step flowcharts, concise notes, and instant MCQs designed for
                faster revision right before exams.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-2xl mb-4">
                🏆
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Fun Emoji Rewards</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Studying shouldn't feel boring! Celebrate every completed daily goal with funny
                emoji gifts and steady streaks.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="about" className="mt-16 bg-gradient-to-b from-slate-900 to-indigo-950 text-slate-200 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span>
                EduAI <span className="text-indigo-400">Prep</span>
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Exam preparation assistant with flowcharts, notes, MCQs, daily
              emoji-reward planner, and a notes-first AI doubt solver.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200">
                <Sparkles className="w-3 h-3" /> Live AI + Offline Notes
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href="#top"
                  onClick={() => setActiveSubject(null)}
                  className="hover:text-white transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a href="#subjects" className="hover:text-white transition">
                  Subjects &amp; MCQs
                </a>
              </li>
              <li>
                <a href="#planner" className="hover:text-white transition">
                  Study Planner
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="hover:text-white transition"
                >
                  AI Doubt Solver
                </button>
              </li>
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Subjects
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {SUBJECTS_DATA.map((sub) => (
                <li key={sub.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubject(sub);
                      setChatSubjectId(sub.id);
                      document
                        .getElementById('subjects')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 hover:text-white transition"
                  >
                    <span>{sub.icon}</span>
                    <span>{sub.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Exam Workflow & Back to Top */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Exam Workflow
            </h4>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
              <BookOpen className="w-4 h-4 text-indigo-300 shrink-0 mt-0.5" />
              <span>
                Flowchart → Notes → MCQs → Ask related doubts in EduAI Tutor.
              </span>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
            >
              Back to Top
            </button>
          </div>
        </div>

        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} EduAI Prep • Built with Vite + React</span>
            <span>English • தமிழ் • Maths • Science • Social Science</span>
          </div>
        </div>
      </footer>

      {/* LOGIN / REGISTER MODAL */}
      {authModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setAuthModal(null)}
              className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                {authModal === 'login' ? 'Welcome Back!' : 'Create Student Account'}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {authModal === 'login'
                  ? 'Login to continue your exam prep streak.'
                  : 'Join EduAI Prep for smart notes & AI tutoring.'}
              </p>
            </div>
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authModal === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g., Aadhi"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Student Email
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="student@school.edu"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md transition"
              >
                {authModal === 'login' ? 'Login' : 'Register'}
              </button>
            </form>
            <p className="text-center text-sm text-slate-500 mt-5">
              {authModal === 'login' ? (
                <>
                  New student?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModal('register')}
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    Register here
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModal('login')}
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    Login
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* FLOATING ADVANCED AI DOUBT-SOLVER CHATBOT */}
      <div className="fixed bottom-5 right-5 z-[90]">
        {chatOpen ? (
          <div
            className={`bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden transition-all duration-200 ${
              chatExpanded
                ? 'w-[92vw] sm:w-[460px] h-[78vh] sm:h-[600px]'
                : 'w-[92vw] sm:w-[360px] h-[500px]'
            }`}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-slate-900 text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🤖</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm leading-none">EduAI Tutor</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        chatMode === 'live'
                          ? 'bg-emerald-500 text-white'
                          : 'bg-amber-400 text-slate-900'
                      }`}
                    >
                      {chatMode === 'live' ? 'Live AI' : 'Offline Notes'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear chat"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setChatExpanded((v) => !v)}
                  title={chatExpanded ? 'Minimize' : 'Expand'}
                  className="p-1.5 rounded-lg hover:bg-white/15 transition hidden sm:flex"
                >
                  {chatExpanded ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  title="Close chat"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Subject Switcher */}
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-200">
              <select
                value={chatSubjectId}
                onChange={(e) => setChatSubjectId(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Subjects</option>
                {SUBJECTS_DATA.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.icon} {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/40">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line leading-relaxed shadow-sm ${
                      m.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                    {m.role === 'model' && (
                      <div className="flex items-center justify-end gap-2 mt-2 pt-1.5 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => speakText(m.text)}
                          title="Read aloud"
                          className="text-slate-400 hover:text-indigo-600 transition"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => copyText(m.id, m.text)}
                          title="Copy reply"
                          className="text-slate-400 hover:text-indigo-600 transition"
                        >
                          {copiedId === m.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex items-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm text-slate-500 shadow-sm flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick-Prompt Chips */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => setChatInput(q.text)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-[11px] font-semibold transition"
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* Input Footer */}
            <div className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={listening ? 'Stop listening' : 'Speak your doubt'}
                className={`p-2.5 rounded-xl transition ${
                  listening
                    ? 'bg-rose-600 text-white animate-pulse'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <input
                value={chatInput}
                disabled={chatLoading}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={
                  chatSubjectId === 'tamil' ? 'உங்கள் சந்தேகத்தை கேளுங்கள்...' : 'Ask any doubt...'
                }
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                disabled={chatLoading || !chatInput.trim()}
                onClick={() => sendMessage()}
                className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition"
                title="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-slate-900 hover:from-indigo-500 hover:to-slate-800 text-white font-bold text-sm shadow-2xl hover:scale-105 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Ask AI Tutor
          </button>
        )}
      </div>
    </div>
  );
}