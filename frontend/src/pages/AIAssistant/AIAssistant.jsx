
import { useEffect, useRef, useState } from "react";
import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";
import "./AIAssistant.css";

function AIAssistant() {
  const { settings, t } = useAppSettings();

  const language = settings.language;

  const suggestions = [
    "Which products are low in stock?",
    "Show me all my products.",
    "What were my recent sales?",
    "Which product sold the most?",
    "How much did I sell today?",
    "How many stock units are available?",
  ];

  const welcomeMessage =
    language === "Marathi"
      ? "नमस्कार! मी तुमचा SmartBiz AI सहाय्यक आहे. तुमची उत्पादने, साठा, खरेदी किंवा विक्री याबद्दल मला प्रश्न विचारा."
      : "Hello! I am your SmartBiz AI Assistant. Ask me about your products, inventory, purchases or sales.";

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: welcomeMessage,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const previousLanguage = useRef(language);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Update welcome message when website language changes.
  useEffect(() => {
    if (previousLanguage.current !== language) {
      setMessages([
        {
          role: "assistant",
          content:
            language === "Marathi"
              ? "नमस्कार! मी तुमचा SmartBiz AI सहाय्यक आहे. तुमची उत्पादने, साठा, खरेदी किंवा विक्री याबद्दल मला प्रश्न विचारा."
              : "Hello! I am your SmartBiz AI Assistant. Ask me about your products, inventory, purchases or sales.",
        },
      ]);

      previousLanguage.current = language;
    }
  }, [language]);

  const sendMessage = async (text = input) => {
    const question = text.trim();

    if (!question || loading) return;

    const history = messages
      .slice(-12)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: question,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const token =
        localStorage.getItem("access") ||
        localStorage.getItem("access_token");

      const response = await api.post(
        "/ai-assistant/chat/",
        {
          message: question,
          history,
          language: language,
        },
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        }
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            response.data.answer ||
            t("I couldn't find an answer. Please try again."),
        },
      ]);
    } catch (error) {
      console.error("AI Assistant error:", error);

      let errorMessage = t(
        "Unable to connect to SmartBiz AI Assistant. Please try again."
      );

      if (error.response?.status === 401) {
        errorMessage = t(
          "Please log in to use the SmartBiz AI Assistant."
        );
      } else if (error.response?.status === 503) {
        errorMessage = t(
          "AI service is not configured. Please check the backend API settings."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: errorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div className="ai-page">
      <div className="ai-header">
        <div>
          <h1>{t("SmartBiz AI Assistant")}</h1>
          <p>{t("Your intelligent business assistant.")}</p>
        </div>

        <span className="ai-status">
          <span className="ai-status-dot"></span>
          {t("AI Assistant")}
        </span>
      </div>

      <div className="ai-chat-container">
        <div className="ai-chat-messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`ai-message-row ${
                message.role === "user"
                  ? "user-row"
                  : "assistant-row"
              }`}
            >
              {message.role === "assistant" && (
                <div className="ai-avatar">AI</div>
              )}

              <div
                className={`ai-message ${
                  message.role === "user"
                    ? "user-message"
                    : "assistant-message"
                }`}
                style={{ whiteSpace: "pre-wrap" }}
              >
                {message.content}
              </div>

              {message.role === "user" && (
                <div className="user-avatar">
                  {t("You")}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="ai-message-row assistant-row">
              <div className="ai-avatar">AI</div>

              <div className="ai-message assistant-message typing">
                {t("Thinking...")}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="ai-suggestions">
            <h3>{t("Suggested Questions")}</h3>

            <div className="suggestion-list">
              {suggestions.map((question, index) => (
                <button
                  key={index}
                  type="button"
                  className="suggestion-button"
                  onClick={() => sendMessage(question)}
                  disabled={loading}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          className="ai-input-area"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t("Ask anything about your business...")}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            {loading ? "..." : t("Send")}
          </button>
        </form>

        <p className="ai-footer-note">
          {t("SmartBiz AI uses your business records to answer questions.")}
        </p>
      </div>
    </div>
  );
}

export default AIAssistant;
