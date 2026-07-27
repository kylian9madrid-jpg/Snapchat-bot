"use client";

import { useState, useRef, useEffect } from "react";
import { Send, User, Bot as BotIcon } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export default function SimulatorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "bot", text: "Salut ! Je suis ton simulateur de bot Snapchat. Envoie moi un message pour tester tes commandes.", timestamp: new Date() }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  async function handleSend() {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Call simulated bot endpoint
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: input, sender: "TestUser" }),
        headers: { "Content-Type": "application/json" }
      });
      const data = await res.json();

      if (data.response) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: data.response,
          timestamp: new Date()
        }]);
      }
    } catch (error) {
      console.error("Simulation error", error);
    }
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
      <div className="bg-yellow-500 p-4 text-white flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-full">
          <BotIcon size={24} />
        </div>
        <div>
          <h2 className="font-bold">SnapBot Preview</h2>
          <p className="text-xs text-yellow-100">Simulateur de groupe</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] flex items-end gap-2 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`p-2 rounded-full ${msg.sender === "user" ? "bg-blue-100" : "bg-yellow-100"}`}>
                {msg.sender === "user" ? <User size={16} /> : <BotIcon size={16} />}
              </div>
              <div className={`px-4 py-2 rounded-2xl text-sm ${
                msg.sender === "user" 
                  ? "bg-blue-500 text-white rounded-br-none" 
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm"
              }`}>
                {msg.text}
                <div className={`text-[10px] mt-1 opacity-60 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2"
        >
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Écrire un message..."
            className="flex-1 bg-gray-100 border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <button 
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-white p-3 rounded-full transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
