import { useState, useEffect, useRef } from "react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hi! How can I help you? Please choose from the options below or type your question.",
      sender: "bot"
    }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const options = [
    "Order Status",
    "Product Information",
    "Payment Help",
    "Returns & Refunds",
    "Contact Support",
    "Other"
  ];

  // 🔽 Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleOptionClick = (option) => {
    sendUserMessage(option);
  };

  const sendUserMessage = (text) => {
    const userMessage = { text, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);

    handleBotReply(text);
  };

  const handleBotReply = (text) => {
    setTyping(true);

    setTimeout(() => {
      const reply = generateReply(text);
      setMessages((prev) => [...prev, reply]);
      setTyping(false);
    }, 800); // typing delay
  };

  const generateReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("order")) {
      return {
        text: "You can track your order from your dashboard under 'Orders'.",
        sender: "bot"
      };
    }

    if (msg.includes("product")) {
      return {
        text: "All product details are available on the Products page.",
        sender: "bot"
      };
    }

    if (msg.includes("payment")) {
      return {
        text: "We support secure payments at checkout including cards.",
        sender: "bot"
      };
    }

    if (msg.includes("return") || msg.includes("refund")) {
      return {
        text: "You can request a refund within 7 days of purchase.",
        sender: "bot"
      };
    }

    if (msg.includes("contact") || msg.includes("support")) {
      return {
        text: "You can contact support through the Contact page.",
        sender: "bot"
      };
    }

    return {
      text: "Thanks for your question. Please wait while we redirect you to customer service...",
      sender: "bot"
    };
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    sendUserMessage(input);
    setInput("");
  };

  return (
    <>
      {/* 🤖 Floating Button */}
      <div onClick={() => setOpen(!open)} style={floatingBtn}>
        🤖
      </div>

      {/* 💬 Chat Box */}
      {open && (
        <div style={chatBox}>
          
          {/* Messages */}
          <div style={messagesBox}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.sender === "user" ? "flex-end" : "flex-start"
                }}
              >
                <p style={msg.sender === "user" ? userMsg : botMsg}>
                  {msg.text}
                </p>
              </div>
            ))}

            {typing && <p style={botMsg}>Typing...</p>}

            <div ref={messagesEndRef} />
          </div>

          {/* Options */}
          <div style={{ marginTop: "10px" }}>
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOptionClick(opt)}
                style={optionBtn}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={inputContainer}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              style={inputStyle}
            />
            <button onClick={sendMessage} style={sendBtn}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* 🎨 STYLES */

const floatingBtn = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  background: "linear-gradient(90deg, #ff6a00, #ff007a)",
  color: "white",
  borderRadius: "50%",
  width: "60px",
  height: "60px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontSize: "24px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
};

const chatBox = {
  position: "fixed",
  bottom: "90px",
  right: "20px",
  width: "330px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  padding: "15px"
};

const messagesBox = {
  maxHeight: "220px",
  overflowY: "auto"
};

const userMsg = {
  background: "#dcf8c6",
  padding: "8px",
  borderRadius: "8px",
  margin: "5px"
};

const botMsg = {
  background: "#f1f1f1",
  padding: "8px",
  borderRadius: "8px",
  margin: "5px"
};

const optionBtn = {
  width: "100%",
  margin: "5px 0",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(90deg, #ff6a00, #ff007a)",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer"
};

const inputContainer = {
  display: "flex",
  marginTop: "10px"
};

const inputStyle = {
  flex: 1,
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const sendBtn = {
  marginLeft: "5px",
  padding: "8px 12px",
  borderRadius: "6px",
  border: "none",
  background: "#ff6a00",
  color: "white",
  cursor: "pointer"
};

export default Chatbot;