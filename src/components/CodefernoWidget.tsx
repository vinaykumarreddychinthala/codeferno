import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiLinkedin, FiSend, FiCalendar } from "react-icons/fi";
import { MessageSquare, X } from "lucide-react";

interface ChatMessage {
  sender: "bot" | "user";
  text: React.ReactNode;
}

export default function CodefernoWidget({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hi there — I'm the CodeFerno quick guide. Pick a question below to get started:",
    },
  ]);

  const suggestions = [
    "Where can I contact CodeFerno?",
    "How can I book a meeting?",
    "What services are mainly provided?",
  ];

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSuggestion = (question: string) => {
    setMessages((prev) => [...prev, { sender: "user", text: question }]);

    let botReply: ChatMessage | null = null;

    if (question === "Where can I contact CodeFerno?") {
      botReply = {
        sender: "bot",
        text: (
          <div className="space-y-2">
            <p>Reach our team directly on any of these channels:</p>
            <div className="flex flex-col gap-1.5">
              <a
                href="https://t.me/codeferno"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                <FiSend /> Telegram
              </a>
              <a
                href="https://www.linkedin.com/company/codeferno/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                <FiLinkedin /> LinkedIn
              </a>
              <a
                href="https://calendly.com/codeferno/15-minute-discussions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
              >
                <FiCalendar /> Calendly (15-Min Call)
              </a>
            </div>
          </div>
        ),
      };
    } else if (question === "How can I book a meeting?") {
      botReply = {
        sender: "bot",
        text: (
          <div>
            Schedule a 15-minute discovery call directly on Calendly:{" "}
            <a
              href="https://calendly.com/codeferno/15-minute-discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-semibold"
            >
              <FiCalendar /> Book a slot
            </a>
          </div>
        ),
      };
    } else if (question === "What services are mainly provided?") {
      botReply = {
        sender: "bot",
        text: "We primarily deliver B2B appointment setting as a service, alongside long-term in-house marketing partnerships for mid-to-large companies and sales team training. Note: we do not work on commission-only models.",
      };
    }

    if (botReply) {
      setMessages((prev) => [...prev, botReply as ChatMessage]);
    }
  };

  return (
    <div onClick={(e) => e.stopPropagation()}>
      {/* Floating Trigger */}
      <motion.button
        type="button"
        aria-label={isOpen ? "Close CodeFerno Assistant" : "Open CodeFerno Assistant"}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 h-13 w-13 p-3.5 rounded-2xl bg-[#111317] dark:bg-blue-600 text-white shadow-[0_12px_32px_rgba(17,19,23,0.3)] border border-white/15 flex items-center justify-center z-50"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </motion.button>

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            className="fixed bottom-20 right-4 sm:right-5 w-[calc(100vw-2rem)] sm:w-96 h-[26rem] sm:h-[27rem] rounded-2xl flex flex-col overflow-hidden z-50 bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/15 shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 py-3 flex items-center justify-between border-b border-[#E4E0D8] dark:border-white/10 bg-[#F6F4EF] dark:bg-[#0D1017]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-bold text-[#111317] dark:text-white">
                  CodeFerno Assistant
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#5A606D] hover:text-[#111317] dark:text-slate-400 dark:hover:text-white p-1 rounded-lg transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white ml-auto rounded-br-sm"
                      : "bg-[#F6F4EF] dark:bg-white/5 text-[#111317] dark:text-slate-200 mr-auto rounded-bl-sm border border-[#E4E0D8]/60 dark:border-white/10"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="p-3 flex flex-wrap gap-1.5 border-t border-[#E4E0D8] dark:border-white/10 bg-[#F6F4EF]/70 dark:bg-[#0D1017]">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSuggestion(s)}
                  className="text-xs px-3 py-1.5 rounded-full bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-[#111317] dark:text-slate-200 border border-[#E4E0D8] dark:border-white/10 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
