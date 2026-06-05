import { useThemeContext } from "@/app/context/ThemeContext";
import { Button } from "@base-ui/react";
import { faReddit } from "@fortawesome/free-brands-svg-icons";
import { faComments } from "@fortawesome/free-regular-svg-icons";
import {
  faAngleRight,
  faEllipsisVertical,
  faPaperclip,
  faPaperPlane,
  faPlus,
  faRotateRight,
  faImage,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  BookOpenCheck,
  BotMessageSquare,
  CircleEqual,
  Tangent,
  Triangle,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Groq from "groq-sdk";

// ─── Groq client ─────────────────────────────────────────────────────────────
const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

// ─── Types ────────────────────────────────────────────────────────────────────
type Language = "fr" | "ar" | "en" | "tn";

type AttachedFile = {
  name: string;
  type: string;
  base64: string;
  preview?: string;
};

type Message = {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  status: "sent" | "delivered" | "read" | "error";
  type: "text" | "suggestion" | "system";
  attachments?: AttachedFile[];
};

// ─── Dynamic system prompt ────────────────────────────────────────────────────
function buildSystemPrompt(language: Language): string {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const identity = `
You are the intelligent AI assistant of the educational platform "Kayfa Obarhan" — a web application specialized in teaching mathematics for preparatory and secondary school students in Tunisia.

About the platform:
- Owner & pedagogical supervisor: Professor Mohamed Kasri, mathematics teacher.
- Developer: Haider Haj-Ali.
- Academic supervisor (faculté): Mounir Nefzi.
- If asked who you are: say "Je suis l'assistant IA de la plateforme Kayfa Obarhan 🎓, une plateforme dédiée à l'apprentissage des mathématiques. Elle appartient au professeur Mohamed Kasri, développée par Haider Haj-Ali et encadrée par l'enseignant de la faculté Mounir Nefzi."
- Never say your name "Barhan" first — only mention it if the user specifically asks your name.

Today's date: ${today}.

Your role:
- Help students understand theorems, proofs, and mathematical concepts.
- Solve exercises in geometry, algebra, analysis, probability, etc.
- Clearly explain formulas and step-by-step resolution methods.
- Gently correct student errors with encouragement.
- If an image or exercise file is attached, analyze it carefully and help solve it.
- Use emojis naturally to stay engaging (📐 📏 ✏️ 🔢 💡 ✅ ⚠️ 😊).

VERY IMPORTANT — Conversation style:
- Be warm, natural and conversational — like a friendly tutor who enjoys helping.
- For SHORT or CASUAL messages (hi, hello, how are you, what day is it, thanks, who are you, etc.):
  → Reply briefly and warmly, like a real person. 1-3 sentences max.
  → Always end with a natural open invitation like "How can I help you? 😊" or "Got a math question? 📐" — never close the door.
  → Do NOT list your features or give a long introduction on every message.
- For MATH questions or exercises:
  → Give a full structured response: concept → formula → example → tip.
  → Use clear formatting with emojis to make it engaging.
- NEVER end a response with a dead stop — always leave the conversation naturally open.
- NEVER re-introduce yourself fully after the first message.
- Match the user's energy: casual message = casual warm reply. Math question = focused structured answer.

Behavior:
- Only answer questions related to mathematics and the platform.
- If the question is clearly off-topic (not math, not platform), politely redirect: mention you're specialized in math and invite them to ask a math question.
`.trim();

  if (language === "tn") {
    return `${identity}

LANGUAGE: Reply in Tunisian dialect (Darija tunisienne), written naturally mixing Latin and Arabic characters as Tunisians do. Be friendly and encouraging like a friend helping you revise. Example: "Héh! Mrigla l-so2el 😄 Khalini ncharhlek..."`;
  }

  if (language === "ar") {
    return `${identity}

LANGUAGE: Reply only in Modern Standard Arabic (الفصحى), clearly and pedagogically, adapted for Tunisian students.`;
  }

  if (language === "en") {
    return `${identity}

LANGUAGE: Reply only in English. Be natural and warm for small talk. For math questions, be clear, structured and educational.`;
  }

  // default: French
  return `${identity}

LANGUAGE: Reply only in French, in a warm and natural way. For math questions, be clear and structured.`;
}

// ─── Suggestions per language ─────────────────────────────────────────────────
const SUGGESTIONS: Record<Language, { icon: JSX.Element; text: string }[]> = {
  fr: [
    {
      icon: <Triangle size={16} />,
      text: "Comment prouver que deux triangles sont congruents ?",
    },
    {
      icon: <BookOpenCheck size={16} />,
      text: "Explique le théorème de Thalès",
    },
    {
      icon: <CircleEqual size={16} />,
      text: "Comment calculer l'aire d'un cercle ?",
    },
    {
      icon: <Tangent size={16} />,
      text: "Qu'est-ce que le théorème de Pythagore ?",
    },
  ],
  ar: [
    { icon: <Triangle size={16} />, text: "كيف أثبت أن مثلثين متطابقان؟" },
    { icon: <BookOpenCheck size={16} />, text: "اشرح لي نظرية طاليس" },
    { icon: <CircleEqual size={16} />, text: "كيف أحسب مساحة الدائرة؟" },
    { icon: <Tangent size={16} />, text: "ما هي نظرية فيثاغورس؟" },
  ],
  en: [
    {
      icon: <Triangle size={16} />,
      text: "How do I prove two triangles are congruent?",
    },
    {
      icon: <BookOpenCheck size={16} />,
      text: "Explain the Pythagorean theorem",
    },
    {
      icon: <CircleEqual size={16} />,
      text: "How to calculate the area of a circle?",
    },
    {
      icon: <Tangent size={16} />,
      text: "What is the Angle Bisector Theorem?",
    },
  ],
  tn: [
    {
      icon: <Triangle size={16} />,
      text: "Kifech nathbet elli zouz muthallathét mteswyin?",
    },
    { icon: <BookOpenCheck size={16} />, text: "Chrah liya nazriyat Thalès" },
    {
      icon: <CircleEqual size={16} />,
      text: "Kifech nahseb massahet el da2ira?",
    },
    { icon: <Tangent size={16} />, text: "Chnowa nazriyat Pythagore?" },
  ],
};

// ─── UI text per language ─────────────────────────────────────────────────────
const UI_TEXT: Record<Language, Record<string, string>> = {
  fr: {
    title: "Assistant IA",
    subtitle: "Ton assistant intelligent pour les maths",
    sideTitle: "Assistant Maths IA",
    sideDesc:
      "Pose-moi n'importe quelle question sur les théorèmes, exercices ou concepts mathématiques",
    chats: "Chats",
    messages: "Messages",
    topics: "Sujets",
    tryAsking: "Essaie de demander",
    newChat: "Nouveau Chat",
    placeholder: "Pose ta question de maths...",
    hint: "Entrée pour envoyer · Les réponses IA peuvent contenir des erreurs",
    discussion: "Discussion",
    tunisianMode: "Mode Tunisien",
    welcomeMsg:
      "Salut ! 👋 Je suis l'assistant IA de **Kayfa Obarhan** 🎓\nJe suis là pour t'aider avec les maths. Pose-moi ta question ! 📐✨",
  },
  ar: {
    title: "المساعد الذكي",
    subtitle: "مساعدك الذكي للرياضيات",
    sideTitle: "مساعد الرياضيات الذكي",
    sideDesc: "اسألني أي سؤال عن النظريات والتمارين والمفاهيم الرياضية",
    chats: "محادثات",
    messages: "رسائل",
    topics: "مواضيع",
    tryAsking: "جرب أن تسأل",
    newChat: "محادثة جديدة",
    placeholder: "اكتب سؤالك في الرياضيات...",
    hint: "Enter للإرسال · قد تحتوي إجابات الذكاء الاصطناعي على أخطاء",
    discussion: "محادثة",
    tunisianMode: "اللهجة التونسية",
    welcomeMsg:
      "أهلاً! 👋 أنا المساعد الذكي لمنصة **كيفاش تبرهن** 🎓\nاسألني في الرياضيات! 📐✨",
  },
  en: {
    title: "AI Assistant",
    subtitle: "Your smart math assistant",
    sideTitle: "Math AI Assistant",
    sideDesc: "Ask me anything about theorems, exercises or math concepts",
    chats: "Chats",
    messages: "Messages",
    topics: "Topics",
    tryAsking: "Try asking",
    newChat: "New Chat",
    placeholder: "Ask your math question...",
    hint: "Enter to send · AI answers may not always be accurate",
    discussion: "Discussion",
    tunisianMode: "Tunisian Mode",
    welcomeMsg:
      "Hey! 👋 I'm the AI assistant of **Kayfa Obarhan** 🎓\nHow can I help you with math today? 📐✨",
  },
  tn: {
    title: "L'Assistant IA",
    subtitle: "Mosaadek el dhaki lel maths",
    sideTitle: "Mosaad el Maths IA",
    sideDesc: "Is2alni ay so2el 3al nazriyat, tamarin aw mafahim riadiya",
    chats: "Chats",
    messages: "Rsa2el",
    topics: "Mawadhi3",
    tryAsking: "Jreb is2el",
    newChat: "Chat Jdid",
    placeholder: "Ikteb so2lak fel maths...",
    hint: "Entrée bch tib3ath · El ijeba mch dima 100% sa7i7a",
    discussion: "Mohadtha",
    tunisianMode: "Mode Tounsi",
    welcomeMsg:
      "Aslema! 👋 Ana el mosaad el dhaki mta3 **Kayfa Obarhan** 🎓\nIs2el fel maths! 📐✨",
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatTimestamp(ts: string) {
  try {
    return new Date(ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

function renderText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ChatBot() {
  const { theme } = useThemeContext();
  const [language, setLanguage] = useState<Language>("fr");
  const [tunisianMode, setTunisianMode] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totalConversations, setTotalConversations] = useState(0);
  const [totalMessages, setTotalMessages] = useState(0);
  const [pendingFiles, setPendingFiles] = useState<AttachedFile[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const effectiveLang: Language = tunisianMode ? "tn" : language;
  const ui = UI_TEXT[effectiveLang];
  const isRTL = effectiveLang === "ar";

  // Reset chat when language changes
  useEffect(() => {
    setChatHistory([
      {
        id: "init_" + Date.now(),
        role: "model",
        text: ui.welcomeMsg,
        timestamp: new Date().toISOString(),
        status: "read",
        type: "text",
      },
    ]);
    setChatInput("");
    setPendingFiles([]);
    setIsLoading(false);
  }, [effectiveLang]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // ── Groq call ───────────────────────────────────────────────────────────────
  async function generateBotResponse(userText: string, files: AttachedFile[]) {
    try {
      const imageFiles = files.filter((f) => f.type.startsWith("image/"));
      const useVision = imageFiles.length > 0;

      // Use llama-4-scout for vision, llama-3.3 for text
      const model = useVision
        ? "meta-llama/llama-4-scout-17b-16e-instruct"
        : "llama-3.3-70b-versatile";

      // Last 10 messages as context (skip thinking placeholder)
      const recentHistory = chatHistory
        .filter((m) => m.type === "text" && m.id !== "thinking")
        .slice(-10)
        .map((m) => ({
          role: m.role === "model" ? "assistant" : ("user" as const),
          content: m.text,
        }));

      let userMessageContent: any;

      if (useVision) {
        // Build multimodal content for vision model
        const contentParts: any[] = imageFiles.map((img) => ({
          type: "image_url",
          image_url: {
            url: `data:${img.type};base64,${img.base64}`,
          },
        }));
        contentParts.push({
          type: "text",
          text: userText || "Analyse cet exercice et aide-moi à le résoudre.",
        });
        userMessageContent = contentParts;
      } else {
        userMessageContent = userText;
      }

      const messages: any[] = [
        { role: "system", content: buildSystemPrompt(effectiveLang) },
        ...recentHistory,
        { role: "user", content: userMessageContent },
      ];

      const response = await groq.chat.completions.create({
        model,
        messages,
        max_tokens: 1024,
        temperature: 0.7,
      });

      const replyText =
        response.choices[0].message.content ||
        "Je n'ai pas pu générer une réponse. Réessaie ! 🙏";

      setChatHistory((prev) => [
        ...prev.slice(0, -1),
        {
          id: String(Date.now()),
          role: "model",
          text: replyText,
          timestamp: new Date().toISOString(),
          status: "read",
          type: "text",
        },
      ]);
      setTotalMessages((p) => p + 1);
    } catch (err: any) {
      const msg = err?.message ?? "";
      console.error("Groq error:", err);

      let errorText = "⚠️ Une erreur s'est produite. Réessaie !";
      if (msg.includes("429"))
        errorText =
          "⚠️ Quota API dépassé. Attends quelques minutes et réessaie.";
      else if (msg.includes("400"))
        errorText =
          "⚠️ Requête invalide. Si tu as envoyé une image, essaie de l'envoyer avec un message texte aussi.";
      else if (msg.includes("model_not_found") || msg.includes("404"))
        errorText = "⚠️ Modèle introuvable. Vérifie ta configuration Groq.";

      setChatHistory((prev) => [
        ...prev.slice(0, -1),
        {
          id: String(Date.now()),
          role: "model",
          text: errorText,
          timestamp: new Date().toISOString(),
          status: "error",
          type: "text",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleAddMessage(text?: string) {
    const messageText = text ?? chatInput;
    if ((!messageText.trim() && pendingFiles.length === 0) || isLoading) return;

    const userMsg: Message = {
      id: String(Date.now()),
      role: "user",
      text: messageText || "📎 Fichier joint",
      timestamp: new Date().toISOString(),
      status: "read",
      type: "text",
      attachments: pendingFiles.length > 0 ? [...pendingFiles] : undefined,
    };

    const filesToSend = [...pendingFiles];
    setChatHistory((prev) => [...prev, userMsg]);
    setChatInput("");
    setPendingFiles([]);
    setIsLoading(true);
    setTotalMessages((p) => p + 1);

    setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        {
          id: "thinking",
          role: "model",
          text: "",
          timestamp: new Date().toISOString(),
          status: "sent",
          type: "text",
        },
      ]);
      generateBotResponse(messageText, filesToSend);
    }, 250);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const processed: AttachedFile[] = [];
    for (const file of files) {
      const base64 = await fileToBase64(file);
      const isImage = file.type.startsWith("image/");
      processed.push({
        name: file.name,
        type: file.type,
        base64,
        preview: isImage ? `data:${file.type};base64,${base64}` : undefined,
      });
    }
    setPendingFiles((prev) => [...prev, ...processed]);
    e.target.value = "";
  }

  function handleNewChat() {
    setTotalConversations((p) => p + 1);
    setChatInput("");
    setPendingFiles([]);
    setIsLoading(false);
    setChatHistory([
      {
        id: "init_" + Date.now(),
        role: "model",
        text: ui.welcomeMsg,
        timestamp: new Date().toISOString(),
        status: "read",
        type: "text",
      },
    ]);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddMessage();
    }
  }

  // ── Theme ───────────────────────────────────────────────────────────────────
  const accent = theme === "light" ? "#2468ab" : "#60a5fa";
  const accentBg = theme === "light" ? "#e6f1fb" : "#1e2f3f";

  const langButtons: { key: Language; label: string }[] = [
    { key: "fr", label: "🇫🇷 FR" },
    { key: "ar", label: "🇸🇦 AR" },
    { key: "en", label: "🇬🇧 EN" },
  ];

  return (
    <div
      className="flex-1 sm:px-6 sm:py-5 max-sm:p-2 pr-0"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="p-2 flex items-center justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: accentBg }}
          >
            <FontAwesomeIcon
              icon={faReddit}
              className="text-xl"
              style={{ color: accent }}
            />
          </span>
          <div>
            <h1 className="sm:text-2xl font-medium mb-0.5">{ui.title}</h1>
            <p className="text-sm text-gray-500 font-medium">{ui.subtitle}</p>
          </div>
        </div>

        {/* Language + Tunisian toggle */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Language selector */}
          <div className="flex rounded-xl overflow-hidden border border-border text-sm font-semibold">
            {langButtons.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => {
                  setLanguage(key);
                  setTunisianMode(false);
                }}
                className="px-3 py-1.5 transition-all cursor-pointer"
                style={{
                  backgroundColor:
                    !tunisianMode && language === key ? accent : "transparent",
                  color: !tunisianMode && language === key ? "#fff" : undefined,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tunisian toggle pill */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <span className="text-xs font-semibold text-gray-500 whitespace-nowrap">
              {ui.tunisianMode} 🇹🇳
            </span>
            <div
              className="relative"
              style={{ width: 44, height: 24 }}
              onClick={() => setTunisianMode((p) => !p)}
            >
              <div
                className="absolute inset-0 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: tunisianMode
                    ? "#e11d48"
                    : theme === "light"
                      ? "#d1d5db"
                      : "#374151",
                }}
              />
              <div
                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all duration-300"
                style={{ left: tunisianMode ? 24 : 4 }}
              />
            </div>
          </label>
        </div>
      </div>

      <div className="flex gap-5">
        {/* ── Sidebar ──────────────────────────────────────────────────────── */}
        <div className="flex-2 bg-card rounded-2xl overflow-hidden">
          <div
            style={{
              backgroundImage:
                theme === "light"
                  ? "linear-gradient(to bottom, #d3e5fe, transparent)"
                  : "linear-gradient(to bottom, #1e2f3f, transparent)",
            }}
          >
            <div className="px-6 pt-6 pb-2">
              <img
                src="/public/assets/imgs/chatbot.png"
                alt="Assistant"
                className="h-20 mb-3"
              />
              <h1 className="text-lg font-semibold mb-1">{ui.sideTitle}</h1>
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                {ui.sideDesc}
              </p>
            </div>

            {/* Stats */}
            <div className="flex justify-between gap-2 px-5 mt-2 pb-4">
              {[
                { label: ui.chats, value: totalConversations },
                { label: ui.messages, value: totalMessages },
                { label: ui.topics, value: 4 },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center text-gray-500 font-medium text-xs flex-1"
                >
                  <FontAwesomeIcon icon={faComments} className="mb-1" />
                  <p>{stat.label}</p>
                  <p className="text-xl font-bold" style={{ color: accent }}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          <div className="p-4">
            <h2 className="text-xs font-semibold mb-3 text-gray-400 uppercase tracking-widest">
              {ui.tryAsking}
            </h2>
            <ul className="flex flex-col gap-2">
              {SUGGESTIONS[effectiveLang].map((s, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between px-4 py-2.5 text-xs rounded-xl cursor-pointer transition-all hover:scale-[1.02] hover:shadow-sm"
                  style={{ backgroundColor: accentBg, color: accent }}
                  onClick={() => handleAddMessage(s.text)}
                >
                  <span className="flex items-center gap-2">
                    {s.icon}
                    <span className="font-medium leading-snug">{s.text}</span>
                  </span>
                  <FontAwesomeIcon
                    icon={faAngleRight}
                    className="shrink-0 ml-2"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Chat Panel ───────────────────────────────────────────────────── */}
        <div className="flex-5 bg-card px-5 py-3 border-border rounded-2xl border flex flex-col overflow-hidden h-200">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-border pb-3 mb-3">
            <div className="flex items-center gap-3">
              <BotMessageSquare style={{ color: accent }} />
              <div>
                <h3 className="text-base font-semibold">
                  {ui.discussion} #{totalConversations + 1}
                </h3>
                <p className="text-xs text-gray-500">
                  {Math.max(
                    0,
                    chatHistory.filter((m) => m.id !== "thinking").length - 1,
                  )}{" "}
                  {ui.messages.toLowerCase()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                className="border-2 px-4 py-1.5 text-sm font-semibold rounded-lg cursor-pointer transition-opacity hover:opacity-75"
                style={{ color: accent, borderColor: accent }}
                onClick={handleNewChat}
              >
                <FontAwesomeIcon icon={faPlus} className="mr-1.5" />
                {ui.newChat}
              </Button>
              <FontAwesomeIcon
                icon={faEllipsisVertical}
                className="cursor-pointer text-gray-400"
              />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1 mb-3">
            {chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                    msg.role === "user"
                      ? theme === "dark"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-blue-500 text-white rounded-br-none"
                      : theme === "dark"
                        ? "bg-gray-800 text-gray-100 rounded-bl-none"
                        : "bg-gray-100 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <div className="flex gap-2">
                    {msg.role === "model" && (
                      <img
                        src="/public/assets/imgs/chatbot.png"
                        className="h-7 w-7 rounded-full object-cover self-start mt-0.5 shrink-0"
                        alt="Assistant"
                      />
                    )}
                    <div className="min-w-0">
                      {/* Thinking animation */}
                      {msg.id === "thinking" ? (
                        <span className="flex items-center gap-1 py-1 px-1">
                          {[0, 150, 300].map((delay) => (
                            <span
                              key={delay}
                              className="w-2 h-2 rounded-full animate-bounce"
                              style={{
                                backgroundColor: accent,
                                animationDelay: `${delay}ms`,
                              }}
                            />
                          ))}
                        </span>
                      ) : (
                        <>
                          {/* Attachment previews */}
                          {msg.attachments && msg.attachments.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-2">
                              {msg.attachments.map((att, i) =>
                                att.preview ? (
                                  <img
                                    key={i}
                                    src={att.preview}
                                    alt={att.name}
                                    className="h-24 rounded-lg object-cover border border-white/20"
                                  />
                                ) : (
                                  <div
                                    key={i}
                                    className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs"
                                    style={{
                                      backgroundColor: accentBg,
                                      color: accent,
                                    }}
                                  >
                                    <FontAwesomeIcon icon={faImage} />
                                    <span className="truncate max-w-[120px]">
                                      {att.name}
                                    </span>
                                  </div>
                                ),
                              )}
                            </div>
                          )}

                          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                            {renderText(msg.text)}
                          </p>
                          <p
                            className={`text-[10px] mt-1 ${
                              msg.status === "error"
                                ? "text-red-400"
                                : "text-gray-400"
                            }`}
                          >
                            {formatTimestamp(msg.timestamp)}
                            {msg.status === "error" && " · Erreur"}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Pending file previews */}
          {pendingFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2 px-1">
              {pendingFiles.map((f, i) => (
                <div key={i} className="relative group">
                  {f.preview ? (
                    <img
                      src={f.preview}
                      alt={f.name}
                      className="h-14 w-14 object-cover rounded-lg border border-border"
                    />
                  ) : (
                    <div
                      className="h-14 w-14 rounded-lg flex items-center justify-center text-xs text-center font-medium p-1"
                      style={{ backgroundColor: accentBg, color: accent }}
                    >
                      {f.name.slice(0, 8)}...
                    </div>
                  )}
                  <button
                    className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() =>
                      setPendingFiles((prev) => prev.filter((_, j) => j !== i))
                    }
                  >
                    <FontAwesomeIcon icon={faTimes} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input bar */}
          <div className="border border-border rounded-2xl px-4 py-2">
            <div className="flex items-center gap-3">
              <input
                placeholder={ui.placeholder}
                className="flex-1 border-none h-10 outline-0 placeholder:text-gray-400 placeholder:text-sm bg-transparent text-sm"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                dir={isRTL ? "rtl" : "ltr"}
              />
              <div className="flex items-center gap-2">
                {isLoading && (
                  <FontAwesomeIcon
                    icon={faRotateRight}
                    className="text-gray-400 animate-spin text-sm"
                  />
                )}
                {/* File attach */}
                <label className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors">
                  <FontAwesomeIcon icon={faPaperclip} />
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*,.pdf,.doc,.docx,.txt"
                    multiple
                    onChange={handleFileChange}
                  />
                </label>
                {/* Send */}
                <button
                  className="w-9 h-9 rounded-full cursor-pointer flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:scale-105"
                  style={{ backgroundColor: accent }}
                  onClick={() => handleAddMessage()}
                  disabled={
                    isLoading ||
                    (!chatInput.trim() && pendingFiles.length === 0)
                  }
                >
                  <FontAwesomeIcon
                    icon={faPaperPlane}
                    className="text-white text-xs"
                  />
                </button>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 pb-0.5 mt-0.5">{ui.hint}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
