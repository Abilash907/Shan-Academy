"use client";

import { useState } from "react";

export default function ChatPage() {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      user: "SHAN ACADEMY",
      text: "👋 Welcome to Student Chat",
    },
  ]);

  const sendMessage = () => {

    if (!message) return;

    setMessages([
      ...messages,
      {
        user: "You",
        text: message,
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
              Student Chat
            </h1>

            <p className="text-blue-300 text-sm">
              LMS Community System
            </p>

          </div>

        </div>

        <a href="/dashboard">

          <button className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl font-bold">

            ← Dashboard

          </button>

        </a>

      </div>

      {/* CHAT BOX */}

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">

        <div className="bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-2xl h-[70vh] flex flex-col overflow-hidden">

          {/* MESSAGES */}

          <div className="flex-1 overflow-y-auto p-6 space-y-5">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`max-w-[80%] px-6 py-4 rounded-3xl ${
                  msg.user === "You"
                    ? "ml-auto bg-blue-600"
                    : "bg-white/10 border border-white/10"
                }`}
              >

                <h2 className="font-black mb-2">
                  {msg.user}
                </h2>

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
              placeholder="Type your message..."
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