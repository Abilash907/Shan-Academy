"use client";

import { useState } from "react";

export default function AIPage() {

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      role: "ai",
      text: "👋 Welcome to SHAN AI Assistant",
    },
  ]);

  const sendMessage = () => {

    if (!message) return;

    setChat([
      ...chat,
      {
        role: "user",
        text: message,
      },
      {
        role: "ai",
        text: "🤖 AI is processing your ICT question...",
      },
    ]);

    setMessage("");

  };

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-hidden relative">

      {/* BACKGROUND */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full"></div>

      {/* TOP BAR */}

      <div className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-xl">

        <div className="flex items-center gap-4">

          <img
            src="/logo.png"
            className="w-16 h-16 rounded-full border-2 border-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.8)]"
          />

          <div>

            <h1 className="text-3xl font-black">
              SHAN AI
            </h1>

            <p className="text-blue-300 text-sm">
              Smart LMS Assistant
            </p>

          </div>

        </div>

        <a href="/dashboard">

          <button className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl font-bold">

            ← Dashboard

          </button>

        </a>

      </div>

      {/* CHAT AREA */}

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">

        <div className="bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-2xl h-[70vh] flex flex-col overflow-hidden">

          {/* CHAT MESSAGES */}

          <div className="flex-1 overflow-y-auto p-6 space-y-5">

            {chat.map((msg, index) => (

              <div
                key={index}
                className={`max-w-[80%] px-6 py-4 rounded-3xl ${
                  msg.role === "user"
                    ? "ml-auto bg-blue-600"
                    : "bg-white/10 border border-white/10"
                }`}
              >

                <p className="text-lg">
                  {msg.text}
                </p>

              </div>

            ))}

          </div>

          {/* INPUT */}

          <div className="p-5 border-t border-white/10 flex gap-4">

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything about ICT..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 hover:bg-blue-500 transition-all px-8 rounded-2xl font-black shadow-[0_0_30px_rgba(37,99,235,0.7)]"
            >

              Send

            </button>

          </div>

        </div>

      </div>

    </main>

  );

}