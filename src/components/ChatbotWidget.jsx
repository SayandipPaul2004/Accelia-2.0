// components/ChatbotWidget.jsx
"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const AVATAR_SRC = "/assets/chat.png";

// `featured` questions appear as cards on the welcome screen
const FAQS = [
  {
    id: "what-is-accelia",
    featured: true,
    keywords: [
      "what is accelia",
      "about accelia",
      "who are you",
      "company",
      "what do you do",
    ],
    question: "What is Accelia Clinical Solutions?",
    answer:
      "Accelia is a Site Management Organization (SMO) connecting Sponsors and CROs with high-performing, GCP-trained research sites across India, helping trials start faster and run more smoothly.",
  },
  {
    id: "services",
    featured: true,
    keywords: [
      "services",
      "what do you offer",
      "help with",
      "solutions",
      "what can you help",
    ],
    question: "What services does Accelia offer?",
    answer:
      "We support feasibility, site activation, recruitment, retention, regulatory coordination, clinical operations, and study close-out, with responsive, compliance-focused support at every stage.",
  },
  {
    id: "join-network",
    featured: true,
    keywords: [
      "join",
      "partner",
      "become a site",
      "onboard",
      "network",
      "how do i join",
    ],
    question: "How can my site join Accelia's network?",
    answer:
      "We'll typically ask about your GCP training status, current patient volume, and prior trial experience. Head to our Contact page and mention you'd like to join as a site partner, and our team will follow up with next steps.",
  },
  {
    id: "sponsor-request",
    featured: true,
    keywords: [
      "sponsor",
      "submit a request",
      "request",
      "find sites",
      "need sites",
    ],
    question: "I'm a sponsor or CRO. How do I work with you?",
    answer:
      "You can submit a request through our Sponsors section or the Contact page with your study details. We'll review it and connect you with suitable, qualified sites.",
  },
  {
    id: "smo-vs-cro",
    keywords: [
      "smo",
      "cro",
      "difference",
      "what does smo mean",
      "what's an smo",
    ],
    question: "What's the difference between an SMO and a CRO?",
    answer:
      "A CRO manages a trial's overall operations for a sponsor. An SMO like Accelia manages and supports the research sites, helping them run trials efficiently and connect with sponsors and CROs looking for qualified sites.",
  },
  {
    id: "startup-speed",
    keywords: [
      "start-up",
      "startup",
      "how fast",
      "timeline",
      "speed",
      "faster",
    ],
    question: "How do you speed up study start-up?",
    answer:
      "We connect capable, pre-qualified sites with experienced clinical teams and handle feasibility, regulatory coordination, and site activation support, which reduces delays and operational burden.",
  },
  {
    id: "recruitment",
    keywords: ["recruit", "patients", "enrollment", "enrolment", "retention"],
    question: "Do you help with patient recruitment?",
    answer:
      "Yes. We use targeted patient-access strategies to support recruitment and retention, so sites can reduce enrollment delays and stay on track with study timelines.",
  },
  {
    id: "compliance",
    keywords: [
      "gcp",
      "compliance",
      "quality",
      "regulatory",
      "ethics",
      "data quality",
    ],
    question: "How do you ensure compliance and quality?",
    answer:
      "We work with GCP-trained sites and provide compliance-focused support, including regulatory coordination, to protect timelines and strengthen data quality.",
  },
  {
    id: "regions",
    keywords: [
      "region",
      "location",
      "where",
      "india",
      "cities",
      "which cities",
    ],
    question: "Which regions does Accelia operate in?",
    answer:
      "We currently focus on research sites across India, with plans to expand our network. Reach out via Contact for details specific to your region.",
  },
  {
    id: "careers",
    keywords: [
      "career",
      "job",
      "hiring",
      "vacancy",
      "work with you",
      "openings",
    ],
    question: "Are you hiring? Where can I see open roles?",
    answer:
      "You can see current openings on our Careers page. If nothing matches, feel free to reach out through Contact and share your profile.",
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "reach",
      "talk to someone",
      "email",
      "phone",
      "speak to a human",
      "get in touch",
      "in touch",
    ],
    question: "How do I get in touch with your team?",
    answer:
      "You can reach us through our Contact page, or email acceliaclinicalsolution@gmail.com. Someone from our team will follow up.",
    showContactCta: true,
  },
];

const GREETING_WORDS = [
  "hi",
  "hello",
  "hey",
  "yo",
  "hola",
  "good morning",
  "good afternoon",
  "good evening",
];
const THANKS_WORDS = ["thanks", "thank you", "thx", "ty", "appreciate"];

const GREETING_REPLY =
  "Hello! 👋 I can help with questions about Accelia: what we do, how to join our network, or how to reach our team.";
const THANKS_REPLY =
  "You're welcome! Let me know if there's anything else I can help with.";
const FALLBACK_ANSWER =
  "I don't have an exact answer for that yet, but our team can help you directly and will get back to you quickly.";

const normalize = (t) => t.toLowerCase().trim();

// Local fallback used when /api/chat fails or returns nothing
function findLocalAnswer(input) {
  const text = normalize(input);
  if (
    GREETING_WORDS.some(
      (w) => text === w || text.startsWith(w + " ") || text.startsWith(w + "!"),
    )
  )
    return { text: GREETING_REPLY };
  if (THANKS_WORDS.some((w) => text.includes(w))) return { text: THANKS_REPLY };

  const match = FAQS.find(
    (f) =>
      f.keywords.some((k) => text.includes(k)) ||
      text.includes(normalize(f.question)),
  );
  return match
    ? { text: match.answer, showContactCta: !!match.showContactCta }
    : null;
}

/* ------------------------------------------------------------------ */
/* Small parts                                                         */
/* ------------------------------------------------------------------ */

function BotAvatar({ size = 32, online = false }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <img
        src={AVATAR_SRC}
        alt="Accelia"
        className="h-full w-full rounded-full object-cover ring-1 ring-slate-200"
      />
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
      )}
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-slate-400"
          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            delay: i * 0.14,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

const ArrowIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    aria-hidden="true"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Widget                                                              */
/* ------------------------------------------------------------------ */

export default function ChatbotWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [askedIds, setAskedIds] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [nudge, setNudge] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const hasChat = messages.length > 0;
  const featured = FAQS.filter((f) => f.featured);
  const remaining = FAQS.filter((f) => !askedIds.includes(f.id));

  /* auto-scroll */
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [messages, isTyping, open, reduce]);

  /* friendly nudge bubble after a few seconds (only until first open) */
  useEffect(() => {
    if (open) return setNudge(false);
    const t = setTimeout(() => setNudge(true), 4000);
    return () => clearTimeout(t);
  }, [open]);

  /* Esc to close + lock body scroll on mobile while open */
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    const prev = document.body.style.overflow;
    if (isMobile) document.body.style.overflow = "hidden";
    const t = setTimeout(() => !isMobile && inputRef.current?.focus(), 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open]);

  const pushMessage = (msg) =>
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, ...msg },
    ]);

  function respondTo(userText, faqId) {
    const userMsg = {
      id: `${Date.now()}-${Math.random()}`,
      from: "user",
      text: userText,
    };
    if (faqId) setAskedIds((prev) => [...prev, faqId]);
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const history = [...messages, userMsg].slice(-12);

    const replyLocalOrFallback = () => {
      const local = findLocalAnswer(userText);
      pushMessage(
        local
          ? { from: "bot", ...local }
          : { from: "bot", text: FALLBACK_ANSWER, showContactCta: true },
      );
    };

    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: history.map(({ from, text }) => ({ from, text })),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setIsTyping(false);
        if (data.reply) pushMessage({ from: "bot", text: data.reply });
        else replyLocalOrFallback();
      })
      .catch(() => {
        setIsTyping(false);
        replyLocalOrFallback();
      });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    respondTo(trimmed);
    setInput("");
  }

  function resetChat() {
    if (isTyping) return;
    setMessages([]);
    setAskedIds([]);
  }

  const ease = [0.16, 1, 0.3, 1];

  return (
    <>
      {/* ---------------- Chat panel ---------------- */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Accelia assistant"
            initial={
              reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.28, ease }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-0 z-[160] flex h-[100dvh] flex-col overflow-hidden bg-white sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(640px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-[28px] sm:border sm:border-slate-200/80 sm:shadow-[0_30px_80px_-20px_rgba(11,46,92,0.35)]"
          >
            {/* Header */}
            <header className="flex items-center gap-3 border-b border-slate-100 bg-white/90 px-5 py-4 backdrop-blur pt-[max(1rem,env(safe-area-inset-top))]">
              <BotAvatar size={42} online />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold text-slate-900">
                  Accelia Assistant
                </p>
                <p className="text-xs text-slate-500">
                  Usually replies instantly
                </p>
              </div>

              {hasChat && (
                <button
                  onClick={resetChat}
                  aria-label="Start new chat"
                  title="New chat"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 3v5h5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            {/* Body */}
            <div
              ref={scrollRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-gradient-to-b from-white to-slate-50/80 px-5 py-5 [scrollbar-width:thin]"
            >
              {!hasChat ? (
                /* Welcome screen */
                <div className="flex min-h-full flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease }}
                  >
                    <h2 className="text-[22px] font-semibold leading-tight tracking-tight text-slate-900">
                      Hi there 👋
                      <br />
                      <span className="text-[#1E5A96]">How can we help?</span>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      Pick a question below or type your own. Answers are
                      instant.
                    </p>
                  </motion.div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {featured.map((faq, i) => (
                      <motion.button
                        key={faq.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.12 + i * 0.07,
                          ease,
                        }}
                        whileHover={reduce ? undefined : { x: 3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => respondTo(faq.question, faq.id)}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-medium text-slate-700 transition-colors hover:border-[#1E5A96]/40 hover:text-[#0B2E5C]"
                      >
                        <span>{faq.question}</span>
                        <span className="text-slate-300 transition-colors group-hover:text-[#1E5A96]">
                          <ArrowIcon />
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Conversation */
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3, ease }}
                        className={`flex items-end gap-2 ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                      >
                        {msg.from === "bot" && <BotAvatar size={26} />}
                        <div
                          className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                            msg.from === "user"
                              ? "rounded-br-md bg-[#0B2E5C] text-white"
                              : "rounded-bl-md bg-slate-100 text-slate-700"
                          }`}
                        >
                          {msg.text}
                          {msg.showContactCta && (
                            <Link
                              href="/contact"
                              className="mt-3 flex w-fit items-center gap-1.5 rounded-full bg-[#0B2E5C] px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
                            >
                              Contact our team
                              <ArrowIcon size={12} />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    ))}

                    {isTyping && (
                      <motion.div
                        key="typing"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-end gap-2"
                      >
                        <BotAvatar size={26} />
                        <TypingDots />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Suggestions (only after chat starts, unasked questions only) */}
            {hasChat && remaining.length > 0 && (
              <div className="border-t border-slate-100 bg-white pt-3">
                <div className="flex gap-2 overflow-x-auto px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {remaining.map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() =>
                        !isTyping && respondTo(faq.question, faq.id)
                      }
                      disabled={isTyping}
                      className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#1E5A96]/40 hover:bg-[#1E5A96]/5 hover:text-[#0B2E5C] disabled:opacity-40"
                    >
                      {faq.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-100 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                aria-label="Type your question"
                className="h-11 min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 text-base text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-[#1E5A96] focus:bg-white sm:text-sm"
              />
              <motion.button
                type="submit"
                disabled={isTyping || !input.trim()}
                aria-label="Send"
                whileTap={{ scale: 0.92 }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B2E5C] text-white transition-opacity disabled:opacity-30"
              >
                <ArrowIcon size={16} />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ---------------- Launcher ---------------- */}
      <div
        className={`fixed bottom-4 right-4 z-[150] flex items-center gap-3 sm:bottom-6 sm:right-6 ${
          open ? "max-sm:hidden" : ""
        }`}
      >
        <AnimatePresence>
          {nudge && !open && (
            <motion.button
              initial={{ opacity: 0, x: 12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.95 }}
              transition={{ duration: 0.3, ease }}
              onClick={() => setOpen(true)}
              className="hidden whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-[0_8px_30px_-8px_rgba(11,46,92,0.3)] sm:block"
            >
              Questions? Ask us 👋
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen((v) => !v)}
          whileHover={reduce ? undefined : { scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={open ? "Close chat" : "Open chat"}
          aria-expanded={open}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0B2E5C] text-white shadow-[0_10px_30px_-6px_rgba(11,46,92,0.55)]"
        >
          {/* soft pulse ring while closed */}
          {!open && !reduce && (
            <motion.span
              className="absolute inset-0 rounded-full bg-[#1E5A96]"
              animate={{ scale: [1, 1.5], opacity: [0.35, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              aria-hidden="true"
            />
          )}

          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.svg
                key="close"
                initial={{ rotate: -60, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 60, opacity: 0 }}
                transition={{ duration: 0.18 }}
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="relative"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </motion.svg>
            ) : (
              <motion.svg
                key="chat"
                initial={{ rotate: 60, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -60, opacity: 0 }}
                transition={{ duration: 0.18 }}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="relative"
              >
                <path
                  d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
