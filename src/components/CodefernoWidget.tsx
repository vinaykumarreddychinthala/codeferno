"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiInstagram, FiLinkedin, FiSend, FiCalendar } from "react-icons/fi"
import { useTheme } from "@/context/ThemeContext"

export default function CodefernoWidget({ isOpen, setIsOpen }) {
    const { theme } = useTheme()

    const [messages, setMessages] = useState([
        { sender: "bot", text: "👋 Hi! I'm Codeferno Assistant. Choose a question below:" },
    ])
    const [suggestions, setSuggestions] = useState([
        "Where can I contact Codeferno?",
        "How can I book a meeting?",
        "What services are mainly provided?",
    ])

    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    // Handle click on suggestion
    const handleSuggestion = (question) => {
        const userMsg = { sender: "user", text: question }
        setMessages((prev) => [...prev, userMsg])

        let botReply = null

        if (question === "Where can I contact Codeferno?") {
            botReply = {
                sender: "bot",
                text: (
                    <div className="space-y-2">
                        <p>You can contact us via these platforms:</p>
                        <div className="flex flex-col gap-2">
                            <a href="https://t.me/codeferno" target="_blank" className="flex items-center gap-2 text-blue-400 hover:underline">
                                <FiSend /> Telegram
                            </a>
                            <a href="https://www.linkedin.com/company/codeferno/" target="_blank" className="flex items-center gap-2 text-blue-400 hover:underline">
                                <FiLinkedin /> LinkedIn
                            </a>
                            <a href="https://www.instagram.com/codeferno/" target="_blank" className="flex items-center gap-2 text-pink-400 hover:underline">
                                <FiInstagram /> Instagram
                            </a>
                            <a href="https://calendly.com/codeferno/15-minute-discussions" target="_blank" className="flex items-center gap-2 text-green-400 hover:underline">
                                <FiCalendar /> Calendly
                            </a>
                        </div>
                    </div>
                ),
            }
        } else if (question === "How can I book a meeting?") {
            botReply = {
                sender: "bot",
                text: (
                    <div>
                        You can book a meeting with us on Calendly 👉{" "}
                        <a
                            href="https://calendly.com/codeferno/15-minute-discussions"
                            target="_blank"
                            className="inline-flex items-center gap-1 text-blue-400 hover:underline"
                        >
                            <FiCalendar /> Book here
                        </a>
                    </div>
                ),
            }
        } else if (question === "What services are mainly provided?") {
            botReply = {
                sender: "bot",
                text: "We primarily offer appointment-setting as a service, but we’re also open to long-term, in-house marketing partnerships with medium to large companies, as well as sales team training engagements. We don't accept commission-based offers.",
            }
        }

        if (botReply) {
            setMessages((prev) => [...prev, botReply])
        }
    }

    return (
        <div onClick={(e) => e.stopPropagation()}>
            {/* Floating Button */}
            <motion.div
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-2 right-3 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg cursor-pointer z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                    rotate: isOpen ? 180 : 0,
                    backgroundColor: isOpen
                        ? (theme === "light" ? "#4f46e5" : "#1d4ed8")
                        : (theme === "light" ? "#2563eb" : "#1e3a8a"),
                }}
                transition={{ duration: 0.2 }}
            >
                {isOpen ? "✖" : "💬"}
            </motion.div>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className={`fixed bottom-20 right-5 w-80 h-[26rem] shadow-xl rounded-lg flex flex-col overflow-hidden z-50 transition-colors duration-300
                            ${theme === "dark"
                                ? "bg-[#0b0e18] border border-gray-700 text-gray-100"
                                : "bg-[#FAF6ED] border border-gray-200 text-gray-800"
                            }`}
                    >
                        {/* Header */}
                        <div className={`p-3 flex justify-between items-center border-b transition-colors duration-300
                            ${theme === "dark"
                                ? "bg-[#111421] border-gray-700 text-gray-100"
                                : "bg-[#FDFBF5] border-gray-200 text-gray-800"
                            }`}>
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                                <span className="font-semibold">Codeferno Assistant</span>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-gray-500 hover:text-gray-800 dark:hover:text-white p-1 rounded transition"
                            >
                                ✖
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-3 overflow-y-auto space-y-3 text-sm">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className={`p-3 rounded-lg max-w-[80%] ${msg.sender === "user"
                                            ? "bg-blue-500 text-white ml-auto rounded-br-none"
                                            : theme === "dark"
                                                ? "bg-[#1a1f2e] text-gray-100 mr-auto rounded-bl-none"
                                                : "bg-gray-100 text-gray-800 mr-auto rounded-bl-none"
                                        }`}
                                >
                                    {typeof msg.text === "string" ? msg.text : msg.text}
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggestions */}
                        {suggestions.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-2 flex flex-wrap gap-2 border-t transition-colors duration-300
                                    ${theme === "dark"
                                        ? "bg-[#111421] border-gray-700"
                                        : "bg-[#FDFBF5] border-gray-200"
                                    }`}
                            >
                                {suggestions.map((s, i) => (
                                    <motion.button
                                        key={i}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleSuggestion(s)}
                                        className="text-xs px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-full transition-all dark:bg-emerald-900/40 dark:text-emerald-300 dark:hover:bg-emerald-800/60"
                                    >
                                        {s}
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
