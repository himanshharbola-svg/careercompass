"use client";

import React, { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);
    setInput("");

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      setMessages([...messages, userMessage, { role: "bot", content: data.reply }]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open ? (
        <div className="w-80 h-96 bg-white shadow-xl rounded-2xl border flex flex-col">
          <div className="p-3 font-semibold border-b flex justify-between items-center">
            <span>AI Chatbot</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <p
                  className={`inline-block px-3 py-2 rounded-lg ${
                    m.role === "user" ? "bg-blue-500 text-white" : "bg-gray-100"
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t p-2 flex">
            <input
              type="text"
              className="flex-1 border rounded-lg px-3 py-1 text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={handleSend} className="ml-2 px-3 py-1 bg-blue-500 text-white rounded-lg">
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center text-xl"
        >
          💬
        </button>
      )}
    </div>
  );
}
