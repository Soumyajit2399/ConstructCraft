import { useState } from "react";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I am your ConstructCraft AI Assistant. Ask me about cement, steel, bricks, sand, paint, construction cost, builders, or project planning.",
    },
  ]);

  const getAIAnswer = (q) => {
    if (q.includes("cement")) {
      return "For residential construction, OPC 53 Grade Cement is commonly recommended because it provides high early strength and durability.";
    }

    if (q.includes("steel")) {
      return "For building structures, TMT Fe500D steel bars are widely used because they provide strength, ductility, and earthquake resistance.";
    }

    if (q.includes("brick")) {
      return "Fly ash bricks are a good option because they are lightweight, strong, eco-friendly, and provide better thermal insulation.";
    }

    if (q.includes("sand")) {
      return "River sand is commonly preferred for plastering, while M-sand is widely used for concrete and structural work.";
    }

    if (q.includes("paint")) {
      return "For exterior walls, weather-resistant acrylic paint is recommended. For interiors, washable emulsion paint is a good choice.";
    }

    if (q.includes("cost") || q.includes("estimate") || q.includes("budget")) {
      return "Construction cost usually ranges from ₹1500 to ₹2500 per sq ft depending on material quality, labour charges, location, and design complexity.";
    }

    if (q.includes("builder") || q.includes("contractor")) {
      return "Before choosing a builder, compare experience, ratings, completed projects, quotations, and customer reviews.";
    }

    if (q.includes("foundation")) {
      return "A strong foundation depends on soil condition, building load, and structural design. Soil testing is recommended before starting construction.";
    }

    if (q.includes("roof")) {
      return "For roofing, RCC slabs are commonly used in residential construction. Waterproofing is very important to prevent leakage.";
    }

    if (q.includes("plan") || q.includes("timeline")) {
      return "A typical house project includes planning, foundation, structure, brickwork, plastering, electrical, plumbing, flooring, painting, and finishing stages.";
    }

    return "I can help with construction materials, cost estimation, builders, foundation, roofing, painting, and project planning. Try asking about any of these.";
  };

  const askAI = () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    const aiMessage = {
      sender: "ai",
      text: getAIAnswer(question.toLowerCase()),
    };

    setMessages([...messages, userMessage, aiMessage]);
    setQuestion("");
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 pb-16">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-orange-500 font-bold uppercase tracking-widest">
            Smart Help
          </p>

          <h1 className="text-5xl font-extrabold mt-3">
            AI Construction Assistant
          </h1>

          <p className="text-gray-500 mt-4">
            Get instant guidance for materials, cost, builders, and project planning.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          <div className="bg-slate-950 text-white p-5">
            <h2 className="text-2xl font-bold">
              ConstructCraft AI Chat
            </h2>
            <p className="text-gray-300 text-sm">
              Rule-based demo assistant for your minor project
            </p>
          </div>

          <div className="h-[430px] overflow-y-auto p-6 space-y-4 bg-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] p-4 rounded-2xl shadow ${
                    msg.sender === "user"
                      ? "bg-orange-500 text-white rounded-br-none"
                      : "bg-white text-gray-700 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 border-t bg-white flex gap-3">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") askAI();
              }}
              placeholder="Ask about cement, cost, steel, builder..."
              className="flex-1 border p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <button
              onClick={askAI}
              className="bg-orange-500 text-white px-8 rounded-xl font-bold hover:bg-orange-600 transition"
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