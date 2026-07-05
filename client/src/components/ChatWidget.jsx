import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

const QUICK_REPLIES = [
  "I have a food allergy",
  "I'm vegan",
  "Suggest a dish for me",
  "What do you remember about me?",
];

export default function ChatWidget() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    setMessages([]);
  }, [user?.id]);

  const pushMessage = (role, text) => {
    setMessages((prev) => [...prev, { role, text, time: new Date() }]);
  };

  const sendMessage = async (overrideText) => {
    const userMsg = overrideText ?? input;
    if (!userMsg.trim()) return;

    if (!user) {
      pushMessage("user", userMsg);
      pushMessage("assistant", "Please log in first so I can remember your preferences!");
      setInput("");
      return;
    }

    pushMessage("user", userMsg);
    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("tastemind_token");
      const res = await axios.post(
        "http://localhost:5000/api/chat",
        { message: userMsg },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      pushMessage("assistant", res.data.reply);
    } catch (err) {
      pushMessage("assistant", "Sorry, something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {isOpen ? (
        <div className="w-80 sm:w-96 h-[520px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-zinc-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="bot"
                className="h-8 w-8 rounded-full bg-white object-cover"
                onError={(e) => (e.target.style.display = "none")}
              />
              <span className="font-semibold">TasteMind Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-full p-1">
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 bg-zinc-50">
            {messages.length === 0 ? (
              // Greeting screen (like the reference image)
              <div className="h-full flex flex-col items-center justify-center text-center px-4">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-4 shadow-lg">
                  <Sparkles className="text-white" size={32} />
                </div>
                <h3 className="font-bold text-lg text-zinc-800">Hi, I'm your TasteMind Assistant</h3>
                <p className="text-sm text-zinc-500 mt-1 mb-6">
                  Tell me your allergies or diet, and I'll help you pick the right dish.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {QUICK_REPLIES.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs bg-white border border-zinc-300 text-zinc-700 px-3 py-2 rounded-full hover:bg-amber-50 hover:border-amber-400 transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "assistant" && (
                      <img
                        src="/logo.png"
                        alt="bot"
                        className="h-7 w-7 rounded-full object-cover shrink-0"
                        onError={(e) => (e.target.style.display = "none")}
                      />
                    )}
                    <div
                      className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm shadow-sm ${
                        msg.role === "user"
                          ? "bg-amber-500 text-white rounded-br-sm"
                          : "bg-white border border-zinc-200 text-zinc-800 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-end gap-2 justify-start">
                    <img
                      src="/logo.png"
                      alt="bot"
                      className="h-7 w-7 rounded-full object-cover shrink-0"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                    <div className="bg-white border border-zinc-200 px-3 py-2 rounded-2xl rounded-bl-sm flex gap-1">
                      <span className="h-2 w-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 bg-zinc-400 rounded-full animate-bounce" />
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            )}
          </div>

          {/* Quick replies once chat has started (optional convenience row) */}
          {messages.length > 0 && (
            <div className="px-3 pt-2 flex gap-2 overflow-x-auto">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs whitespace-nowrap bg-zinc-100 text-zinc-600 px-3 py-1.5 rounded-full hover:bg-amber-50 hover:text-amber-700 transition shrink-0"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 flex gap-2 border-t border-zinc-100">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-2 rounded-full border border-zinc-300 text-sm focus:outline-none focus:border-amber-400"
            />
            <button
              onClick={() => sendMessage()}
              className="bg-amber-500 text-white h-10 w-10 rounded-full flex items-center justify-center hover:bg-amber-600 shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-br from-amber-500 to-orange-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition"
        >
          <MessageCircle size={28} />
        </button>
      )}
    </div>
  );
}