
"use client";

import { faqs } from "../data/faq";
import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "bot";
  text: string;
};

function getBotResponse(question: string): string {
  const text = question.toLowerCase().trim();

  let bestMatch = null;
  let highestScore = 0;

  for (const faq of faqs) {
    let score = 0;

    for (const keyword of faq.keywords) {
      const word = keyword.toLowerCase();

      if (text.includes(word)) {
        score += word.split(" ").length * 10 + word.length;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  return bestMatch
    ? bestMatch.answer
    : "Sorry, I don't have that information yet. Please contact the department.";
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hello! Welcome to Wollo University Mechatronics Department. How can I help you?",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    "About Department",
    "Academic Information",
    "Career Opportunities",
    "Practical Training",
    "Department Staff",
  ];

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, selectedCategory]);

  function handleSend() {
    if (!input.trim()) return;

    const question = input.trim();
    const botReply = getBotResponse(question);

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question },
      { role: "bot", text: botReply },
    ]);

    setInput("");
  }

  function handleQuestionClick(faq: (typeof faqs)[number]) {
  setMessages((prev) => [
    ...prev,
    { role: "user", text: faq.question },
    { role: "bot", text: faq.answer },
  ]);

  setSelectedCategory(null);
}

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end sm:bottom-6 sm:right-6">

      {/* Floating Chat Button */}
      {!isOpen && (
  <button
    onClick={() => setIsOpen(true)}
    className="rounded-full bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white shadow-lg"
  >
    Chat with us
  </button>
)}

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[min(600px,75vh)] w-[350px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-gradient-to-r from-blue-800 to-blue-600 px-5 py-4 text-white">
            <div>
              <h2 className="text-base font-bold tracking-wide">
                Mechatronics Assistant
              </h2>
              <p className="mt-1 text-xs text-blue-100">
                Wollo University Student Support
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-xl transition hover:bg-white/20"
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          {/* Messages and Questions */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">

               {/* Chat Messages */}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <p
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-sm bg-blue-700 text-white shadow-sm"
                      : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}

            {/* FAQ Categories */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Explore our department
              </p>

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`block w-full rounded-xl border p-3 text-left text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? "border-blue-500 bg-blue-50 text-blue-800"
                      : "border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Questions inside selected category */}
            {selectedCategory && (
              <div className="space-y-2 rounded-xl border border-blue-100 bg-blue-50/50 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-blue-800">
                    {selectedCategory}
                  </p>

                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs font-medium text-blue-600 hover:text-blue-800"
                  >
                    Clear
                  </button>
                </div>

                {faqs
                  .filter((faq) => faq.category === selectedCategory)
                  .map((faq, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuestionClick(faq)}
                      className="block w-full rounded-lg border border-gray-200 bg-white p-3 text-left text-sm text-gray-700 transition hover:border-blue-500 hover:bg-blue-50"
                    >
                      {faq.question}
                    </button>
                  ))}

                {faqs.filter(
                  (faq) => faq.category === selectedCategory
                ).length === 0 && (
                  <p className="rounded-lg bg-white p-3 text-sm text-gray-500">
                    Questions for this category will be added soon.
                  </p>
                )}
              </div>
            )}
        

            {/* Automatic Scroll Target */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex shrink-0 gap-2 border-t border-gray-200 bg-white p-3"
          >
            {/*
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 active:scale-95"
            >
              Send
            </button>*/}
          </form>
        </div>
      )}
    </div>
  );
}
