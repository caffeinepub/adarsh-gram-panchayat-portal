import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  from: "user" | "bot";
  text: string;
}

const greetings: Message[] = [
  {
    id: 1,
    from: "bot",
    text: "नमस्कार! 🙏 Welcome to Gram Sahayak AI. I'm here to help you with Gram Panchayat services.",
  },
  {
    id: 2,
    from: "bot",
    text: "You can ask me about services, schemes, complaints, or upcoming events. How can I assist you today?",
  },
];

function getBotResponse(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("birth"))
    return "You can apply for a Birth Certificate in the Citizen Services section. Click 'Apply Now' on the Birth Certificate card. 📄";
  if (q.includes("death"))
    return "Death Certificate can be applied in the Citizen Services section. Please carry the required documents to the GP office.";
  if (q.includes("gram sabha") || q.includes("meeting"))
    return "Please check the News & Announcements section for the latest Gram Sabha meeting schedule. 📅";
  if (q.includes("complaint"))
    return "You can register a complaint in the 'Register Your Complaint' section on this page. Fill the form and submit — you'll get a unique complaint ID! ✅";
  if (q.includes("scheme") || q.includes("yojana"))
    return "Government schemes like PM Awas Yojana, PM Kisan Yojana are listed in the Government Schemes section. 🏛️";
  if (q.includes("income"))
    return "Income Certificate applications are available in the Citizen Services section. Processing takes 3-5 working days.";
  if (
    q.includes("emergency") ||
    q.includes("police") ||
    q.includes("ambulance")
  )
    return "Emergency contacts are at the bottom of this page: Police: 100, Ambulance: 108, Fire: 101. 🆘";
  return "Please visit our Citizen Services section or contact the Gram Panchayat office at 07122-234567 or email info@adarshgram.in for more help. 🙏";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(greetings);
  const [input, setInput] = useState("");
  const msgEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) msgEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [open]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: Date.now(), from: "user", text };
    const botMsg: Message = {
      id: Date.now() + 1,
      from: "bot",
      text: getBotResponse(text),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    setTimeout(
      () => msgEndRef.current?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        data-ocid="chatbot.toggle_button"
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-saffron text-white rounded-full shadow-xl flex items-center justify-center chatbot-pulse hover:bg-orange-500 transition-colors"
        aria-label="Open Gram Sahayak AI"
      >
        <i className={`fas ${open ? "fa-times" : "fa-comments"} text-2xl`} />
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-[450px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-saffron p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0">
              <i className="fas fa-robot text-saffron text-lg" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-white text-sm">Gram Sahayak AI</h4>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                <span className="text-white/80 text-xs">Online</span>
              </div>
            </div>
            <button
              type="button"
              data-ocid="chatbot.close_button"
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Close chatbot"
            >
              <i className="fas fa-times" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                    msg.from === "user"
                      ? "bg-saffron text-white rounded-tr-none"
                      : "bg-white text-gray-700 shadow-xs rounded-tl-none border border-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={msgEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              data-ocid="chatbot.input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me anything..."
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
            />
            <button
              type="button"
              data-ocid="chatbot.submit_button"
              onClick={sendMessage}
              className="bg-saffron hover:bg-orange-500 text-white rounded-lg px-3 py-2 transition-colors"
              aria-label="Send message"
            >
              <i className="fas fa-paper-plane text-sm" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
