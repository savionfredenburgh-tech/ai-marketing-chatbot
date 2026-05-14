import { useState, useRef, useEffect } from "react";
import "./App.css";

const SUGGESTIONS = [
  "Write a punchy tagline for a SaaS product",
  "Give me 5 hooks for a cold email campaign",
  "How do I make my landing page convert better?",
  "Trending frontend UI patterns for 2025",
  "Write a 3-tweet thread about brand storytelling",
];

const SparkIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <polygon points="11,1 13.5,8.5 21,11 13.5,13.5 11,21 8.5,13.5 1,11 8.5,8.5" fill="var(--accent)" />
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M2 9L16 2L9 16L8 10L2 9Z" fill="currentColor" />
  </svg>
);

function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`bubble-wrap ${isUser ? "user" : "ai"}`}>
      {!isUser && (
        <div className="avatar ai-avatar">
          <SparkIcon />
        </div>
      )}
      <div className={`bubble ${isUser ? "user-bubble" : "ai-bubble"}`}>
        {msg.content.split("\n").map((line, i) => (
          <span key={i}>
            {line}
            {i < msg.content.split("\n").length - 1 && <br />}
          </span>
        ))}
        {msg.streaming && <span className="cursor" />}
      </div>
      {isUser && <div className="avatar user-avatar">YOU</div>}
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text) => {
    const content = text || input.trim();
    if (!content || loading) return;

    const userMsg = { role: "user", content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const aiMsgIndex = newMessages.length;
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "", streaming: true },
    ]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(({ role, content }) => ({ role, content })),
        }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const lines = decoder.decode(value).split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const { text } = JSON.parse(data);
              fullText += text;
              setMessages((prev) => {
                const updated = [...prev];
                updated[aiMsgIndex] = {
                  role: "assistant",
                  content: fullText,
                  streaming: true,
                };
                return updated;
              });
            } catch {}
          }
        }
      }

      setMessages((prev) => {
        const updated = [...prev];
        updated[aiMsgIndex] = { role: "assistant", content: fullText };
        return updated;
      });
    } catch (err) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[aiMsgIndex] = {
          role: "assistant",
          content: "⚡ Something went wrong. Check your API key and server.",
        };
        return updated;
      });
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <SparkIcon />
          <span>Spark</span>
        </div>
        <div className="sidebar-label">AI Marketing Assistant</div>
        <div className="divider" />
        <button className="new-chat-btn" onClick={() => setMessages([])}>
          + New Chat
        </button>
        <div className="sidebar-footer">
          <div className="badge">Powered by Claude</div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <div className="chat-area">
          {isEmpty ? (
            <div className="empty-state">
              <div className="hero-icon">
                <SparkIcon />
              </div>
              <h1 className="hero-title">
                Let's build something<br />
                <em>unforgettable.</em>
              </h1>
              <p className="hero-sub">
                Your AI partner for marketing copy, campaigns, and frontend innovation.
              </p>
              <div className="suggestions">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    className="suggestion-chip"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} />
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="input-area">
          <div className="input-box">
            <textarea
              ref={textareaRef}
              className="input-field"
              placeholder="Ask Spark anything about marketing or frontend..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button
              className={`send-btn ${loading ? "loading" : ""}`}
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
            >
              {loading ? <div className="spinner" /> : <SendIcon />}
            </button>
          </div>
          <p className="input-hint">Shift+Enter for new line · Enter to send</p>
        </div>
      </main>
    </div>
  );
}
