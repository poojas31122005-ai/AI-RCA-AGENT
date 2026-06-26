import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

function Copilot() {
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("🟢 Gemini Connected");
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [responseTime, setResponseTime] = useState("");
  const [chatTitle] = useState("Incident Investigation");

  const [suggestions] = useState([
    "Explain Root Cause",
    "How to prevent database timeout?",
    "Predict next failure",
    "Generate healing steps",
    "Summarize this incident",
    "Server CPU 95%, what should I do?",
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice Recognition Not Supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
    };
  };

  const askAI = async () => {
    if (!question.trim()) return;

    const start = Date.now();

    const userMessage = {
      type: "user",
      text: question,
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/copilot", {
        question,
      });

      const end = Date.now();
      setResponseTime(`${((end - start) / 1000).toFixed(2)} sec`);

      const aiMessage = {
        type: "ai",
        text: res.data.answer,
        time: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setTotalQuestions((prev) => prev + 1);
    } catch (err) {
      setStatus("🔴 Gemini Offline");

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "Unable to connect AI Server.",
          time: new Date().toLocaleTimeString(),
        },
      ]);
    }

    setQuestion("");
    setLoading(false);
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied Successfully");
  };

  const clearChat = () => {
    setMessages([]);
    setTotalQuestions(0);
  };

  const exportChat = () => {
    const content = messages
      .map((m) => `${m.type.toUpperCase()} (${m.time}) : ${m.text}`)
      .join("\n\n");

    const blob = new Blob([content], {
      type: "text/plain",
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AegisAI_Chat.txt";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "35px",
          color: "white",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "40px",
                marginBottom: "8px",
              }}
            >
              🤖 AegisAI Copilot
            </h1>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              AI Powered Incident Investigation Assistant
            </p>
          </div>

          <button
            onClick={() => navigate("/reports")}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "14px 24px",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Next ➜ Reports
          </button>
        </div>

        {/* Status Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div style={card}>
            <h3>AI Status</h3>
            <h2 style={{ color: "#22c55e", margin: "10px 0 0 0" }}>{status}</h2>
          </div>

          <div style={card}>
            <h3>Total Questions</h3>
            <h2 style={{ color: "#3b82f6", margin: "10px 0 0 0" }}>{totalQuestions}</h2>
          </div>

          <div style={card}>
            <h3>Response Time</h3>
            <h2 style={{ color: "#f59e0b", margin: "10px 0 0 0" }}>{responseTime || "--"}</h2>
          </div>

          <div style={card}>
            <h3>Current Chat</h3>
            <h2 style={{ color: "#a855f7", margin: "10px 0 0 0" }}>{chatTitle}</h2>
          </div>
        </div>

        {/* Suggested Questions */}
        <div
          style={{
            background: "rgba(30,41,59,.6)",
            padding: "25px",
            borderRadius: "20px",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <h2>💡 Suggested Questions</h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            {suggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => setQuestion(item)}
                style={{
                  background: "#1e40af",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "30px",
                  cursor: "pointer",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Input Section */}
        <div
          style={{
            marginTop: "30px",
            background: "rgba(30,41,59,.6)",
            padding: "25px",
            borderRadius: "20px",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <textarea
            rows={5}
            value={question}
            placeholder="Ask anything about incidents..."
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                askAI();
              }
            }}
            style={{
              width: "100%",
              padding: "18px",
              borderRadius: "15px",
              background: "#0f172a",
              color: "white",
              border: "1px solid #334155",
              resize: "none",
              fontSize: "16px",
            }}
          />

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            <button onClick={askAI} style={blueButton}>
              🚀 Ask AI
            </button>

            <button onClick={startVoiceInput} style={greenButton}>
              🎤 Voice
            </button>

            <button onClick={exportChat} style={orangeButton}>
              📄 Export Chat
            </button>

            <button onClick={clearChat} style={redButton}>
              🗑 Clear Chat
            </button>
          </div>

          {loading && (
            <h3
              style={{
                marginTop: "20px",
                color: "#60a5fa",
              }}
            >
              🤖 Gemini AI is Thinking...
            </h3>
          )}
        </div>

        {/* Chat Window */}
        <div
          style={{
            marginTop: "30px",
            background: "rgba(30,41,59,.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: "20px",
            padding: "25px",
            height: "500px",
            overflowY: "auto",
          }}
        >
          <h2
            style={{
              marginBottom: "25px",
            }}
          >
            💬 Conversation
          </h2>

          {messages.length === 0 && (
            <div
              style={{
                textAlign: "center",
                color: "#94a3b8",
                marginTop: "120px",
              }}
            >
              <h2>🤖 Gemini AI Ready</h2>
              <p>Ask your first question to start the conversation.</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: msg.type === "user" ? "flex-end" : "flex-start",
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  maxWidth: "75%",
                  background:
                    msg.type === "user"
                      ? "linear-gradient(90deg,#2563eb,#1d4ed8)"
                      : "#111827",
                  border: msg.type === "ai" ? "1px solid #334155" : "none",
                  borderRadius: "18px",
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                    gap: "20px",
                  }}
                >
                  <strong>
                    {msg.type === "user" ? "👤 You" : "🤖 Gemini AI"}
                  </strong>
                  <small style={{ color: "#94a3b8" }}>{msg.time}</small>
                </div>

                <p
                  style={{
                    whiteSpace: "pre-wrap",
                    lineHeight: "28px",
                    margin: 0,
                    color: "#e2e8f0",
                  }}
                >
                  {msg.text}
                </p>

                {msg.type === "ai" && (
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "18px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button onClick={() => copyText(msg.text)} style={greenButton}>
                      📋 Copy
                    </button>

                    <button onClick={() => speak(msg.text)} style={blueButton}>
                      🔊 Speak
                    </button>

                    <button onClick={() => setQuestion(msg.text)} style={orangeButton}>
                      🔁 Ask Again
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          <div ref={chatEndRef}></div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */
const card = {
  background: "rgba(30,41,59,0.6)",
  backdropFilter: "blur(20px)",
  borderRadius: "20px",
  padding: "20px",
  border: "1px solid rgba(255,255,255,.08)",
};

const blueButton = {
  padding: "12px 25px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const greenButton = {
  padding: "12px 25px",
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const orangeButton = {
  padding: "12px 25px",
  background: "#ea580c",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const redButton = {
  padding: "12px 25px",
  background: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Copilot;