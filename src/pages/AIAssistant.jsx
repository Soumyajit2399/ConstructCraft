import { useState } from "react";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Ask me about construction cost, cement, steel, bricks, foundation, roofing, waterproofing, material planning, or builder selection.",
    },
  ]);

  const fallbackAnswer = (q) => {
    if (q.includes("cement")) return "For residential construction, OPC 53 Grade Cement is commonly used for strength. PPC cement is also good for plastering and long-term durability.";
    if (q.includes("steel")) return "Use TMT Fe500D steel for structural work because it offers strength and ductility.";
    if (q.includes("brick")) return "Fly ash bricks are strong, lightweight, and eco-friendly. Red clay bricks are commonly used but need proper quality checking.";
    if (q.includes("foundation")) return "Foundation depends on soil type and building load. Soil testing is recommended before construction.";
    if (q.includes("cost")) return "In Kolkata, construction cost can roughly range from ₹1600 to ₹3200 per sq ft depending on quality and design.";
    return "I can help with cement, steel, bricks, foundation, cost estimation, roofing, waterproofing, and construction planning.";
  };

  const askAI = async () => {
    if (!question.trim()) return;

    const userText = question;
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: userText }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: data.answer || fallbackAnswer(userText.toLowerCase()),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: fallbackAnswer(userText.toLowerCase()),
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-28 px-6 pb-16 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-extrabold text-white text-center mb-4">
          AI Construction Assistant
        </h1>

        <p className="text-gray-300 text-center mb-10">
          Smart construction guidance for materials, costs, planning and safety.
        </p>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-orange-500 text-white p-5">
            <h2 className="text-2xl font-bold">ConstructCraft AI</h2>
          </div>

          <div className="h-[430px] overflow-y-auto p-6 space-y-4 bg-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] p-4 rounded-2xl shadow ${
                    msg.sender === "user"
                      ? "bg-orange-500 text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="bg-white p-4 rounded-2xl shadow w-fit">
                Thinking...
              </div>
            )}
          </div>

          <div className="p-5 flex gap-3 border-t">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askAI()}
              placeholder="Ask about foundation, cost, cement, steel..."
              className="flex-1 border p-4 rounded-xl"
            />

            <button
              onClick={askAI}
              className="bg-orange-500 text-white px-8 rounded-xl font-bold"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIAssistant;