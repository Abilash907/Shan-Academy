"use client";

import {
  Video,
  Users,
  Mic,
  Monitor,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Rocket,
  Crown,
  Flame,
  Bell,
  Wifi,
  PlayCircle,
  Activity,
  Brain,
  ChevronRight,
} from "lucide-react";

export default function LiveClassPage() {

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-hidden relative">

      {/* BACKGROUND EFFECTS */}

      <div className="absolute top-[-250px] left-[-250px] w-[650px] h-[650px] bg-blue-600/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-[-300px] right-[-300px] w-[700px] h-[700px] bg-cyan-500/10 blur-[220px] rounded-full"></div>

      <div className="absolute top-[30%] left-[40%] w-[350px] h-[350px] bg-purple-500/10 blur-[140px] rounded-full"></div>

      {/* GRID */}

      <div className="absolute inset-0 opacity-[0.03]">

        <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      </div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 py-10">

        {/* HERO */}

        <div className="relative overflow-hidden rounded-[50px] border border-white/10 bg-gradient-to-br from-[#071428] via-[#081121] to-[#0f172a] p-10 md:p-14 mb-10 shadow-[0_0_60px_rgba(37,99,235,0.15)]">

          {/* GLOWS */}

          <div className="absolute top-[-150px] right-[-150px] w-[450px] h-[450px] bg-blue-500/20 blur-[150px] rounded-full"></div>

          <div className="absolute bottom-[-150px] left-[-150px] w-[350px] h-[350px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

          {/* TOP CONTENT */}

          <div className="relative z-10 flex flex-col xl:flex-row items-center justify-between gap-16">

            {/* LEFT */}

            <div className="max-w-4xl">

              {/* LIVE BADGE */}

              <div className="inline-flex items-center gap-4 bg-red-600/20 border border-red-500/20 px-7 py-4 rounded-full mb-10 backdrop-blur-xl shadow-[0_0_30px_rgba(239,68,68,0.2)]">

                <div className="relative">

                  <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse"></div>

                  <div className="absolute inset-0 w-4 h-4 rounded-full bg-red-500 animate-ping"></div>

                </div>

                <span className="font-black tracking-[0.2em] text-lg">

                  LIVE CLASS ACTIVE

                </span>

              </div>

              {/* TITLE */}

              <h1 className="text-7xl md:text-9xl font-black leading-[0.95]">

                LIVE
                <span className="text-blue-500 drop-shadow-[0_0_25px_rgba(37,99,235,0.8)]">
                  {" "}CLASSROOM
                </span>

              </h1>

              <p className="text-gray-300 mt-10 text-2xl leading-relaxed max-w-3xl">

                Experience Sri Lanka’s most advanced
                premium ICT live classroom with
                ultra HD streaming, AI-powered learning,
                screen sharing, voice chat and smart LMS technology.

              </p>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-6 mt-12">

                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-black shadow-[0_0_50px_rgba(37,99,235,0.5)] flex items-center gap-4">

                  <PlayCircle size={30} />
                  JOIN LIVE CLASS

                </button>

                <button className="bg-white/10 hover:bg-white/20 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-black border border-white/10 flex items-center gap-4">

                  <Brain size={28} />
                  AI LEARNING

                </button>

              </div>

              {/* STATS */}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl">

                  <Users
                    className="text-cyan-400 mb-4"
                    size={40}
                  />

                  <h1 className="text-4xl font-black">

                    20K+

                  </h1>

                  <p className="text-gray-400 mt-2">

                    Students

                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl">

                  <Wifi
                    className="text-green-400 mb-4"
                    size={40}
                  />

                  <h1 className="text-4xl font-black">

                    HD

                  </h1>

                  <p className="text-gray-400 mt-2">

                    Streaming

                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl">

                  <Activity
                    className="text-orange-400 mb-4"
                    size={40}
                  />

                  <h1 className="text-4xl font-black">

                    LIVE

                  </h1>

                  <p className="text-gray-400 mt-2">

                    Real-Time

                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl">

                  <Crown
                    className="text-yellow-400 mb-4"
                    size={40}
                  />

                  <h1 className="text-4xl font-black">

                    PRO

                  </h1>

                  <p className="text-gray-400 mt-2">

                    LMS System

                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="relative">

              {/* MAIN LOGO */}

              <img
                src="/logo.png"
                className="w-[420px] h-[420px] rounded-full border-4 border-blue-500 shadow-[0_0_120px_rgba(37,99,235,0.9)] object-cover"
              />

              {/* FLOATING CARDS */}

              <div className="absolute -top-6 -left-10 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl px-6 py-5 flex items-center gap-4 shadow-[0_0_30px_rgba(37,99,235,0.2)]">

                <Mic className="text-green-400" />

                <div>

                  <h2 className="font-black">

                    Voice Chat

                  </h2>

                  <p className="text-gray-400 text-sm">

                    Real-Time Audio

                  </p>

                </div>

              </div>

              <div className="absolute -bottom-6 -right-10 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl px-6 py-5 flex items-center gap-4 shadow-[0_0_30px_rgba(37,99,235,0.2)]">

                <Monitor className="text-blue-400" />

                <div>

                  <h2 className="font-black">

                    Screen Share

                  </h2>

                  <p className="text-gray-400 text-sm">

                    Smart Teaching

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* LIVE VIDEO SECTION */}

        <div className="grid xl:grid-cols-[1.3fr_0.7fr] gap-10">

          {/* VIDEO */}

          <div className="bg-white/5 border border-white/10 rounded-[45px] overflow-hidden backdrop-blur-3xl shadow-[0_0_60px_rgba(37,99,235,0.1)]">

            {/* TOP BAR */}

            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#071428]/70">

              <div className="flex items-center gap-5">

                <div className="w-20 h-20 rounded-3xl bg-red-600/20 flex items-center justify-center border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">

                  <Video
                    className="text-red-500"
                    size={42}
                  />

                </div>

                <div>

                  <h1 className="text-4xl font-black">

                    SHAN LIVE CLASS

                  </h1>

                  <p className="text-gray-400 text-lg mt-2">

                    Premium Real-Time ICT Classroom 🚀

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-green-500/20 border border-green-500/20 px-6 py-4 rounded-full">

                <div className="relative">

                  <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse"></div>

                  <div className="absolute inset-0 w-4 h-4 rounded-full bg-green-400 animate-ping"></div>

                </div>

                <span className="font-black text-lg">

                  LIVE NOW

                </span>

              </div>

            </div>

            {/* VIDEO FRAME */}

            <div className="w-full h-[950px] bg-black">

              <iframe
                src="https://meet.jit.si/ShanAcademyICTLiveClass"
                allow="camera; microphone; fullscreen; display-capture"
                className="w-full h-full border-0"
              ></iframe>

            </div>

          </div>

          {/* RIGHT PANEL */}

          <div className="space-y-8">

            {/* CLASS INFO */}

            <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-3xl">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-18 h-18 rounded-3xl bg-blue-600/20 flex items-center justify-center border border-blue-500/20">

                  <Sparkles
                    className="text-blue-500"
                    size={38}
                  />

                </div>

                <div>

                  <h1 className="text-4xl font-black">

                    LIVE FEATURES

                  </h1>

                  <p className="text-gray-400 mt-2">

                    Smart Classroom System

                  </p>

                </div>

              </div>

              <div className="space-y-5">

                {[
                  {
                    icon: Mic,
                    color: "text-green-400",
                    title: "Voice Chat",
                    desc: "Real-time audio communication",
                  },
                  {
                    icon: Monitor,
                    color: "text-blue-400",
                    title: "Screen Sharing",
                    desc: "Teacher live presentations",
                  },
                  {
                    icon: MessageCircle,
                    color: "text-purple-400",
                    title: "Student Chat",
                    desc: "Interactive class discussion",
                  },
                  {
                    icon: Bell,
                    color: "text-orange-400",
                    title: "Live Notifications",
                    desc: "Instant class updates",
                  },
                ].map((item, index) => (

                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-3xl p-5 flex items-center gap-5 hover:bg-white/10 transition-all duration-300"
                  >

                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">

                      <item.icon
                        className={item.color}
                        size={32}
                      />

                    </div>

                    <div>

                      <h2 className="text-xl font-black">

                        {item.title}

                      </h2>

                      <p className="text-gray-400 mt-1">

                        {item.desc}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* QUICK ACTIONS */}

            <div className="bg-gradient-to-br from-blue-600/20 to-cyan-500/10 border border-blue-500/20 rounded-[40px] p-8">

              <h1 className="text-4xl font-black mb-8">

                QUICK ACTIONS ⚡

              </h1>

              <div className="space-y-5">

                <button className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-5 rounded-3xl text-xl font-black flex items-center justify-center gap-4 shadow-[0_0_40px_rgba(37,99,235,0.4)]">

                  <Rocket size={30} />
                  JOIN LIVE SESSION

                </button>

                <button className="w-full bg-white/10 hover:bg-white/20 transition-all duration-300 py-5 rounded-3xl text-xl font-black flex items-center justify-center gap-4 border border-white/10">

                  <ChevronRight size={30} />
                  OPEN LMS DASHBOARD

                </button>

              </div>

            </div>

            {/* LIVE STATUS */}

            <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-3xl">

              <div className="flex items-center gap-4 mb-6">

                <Flame
                  className="text-orange-400"
                  size={40}
                />

                <h1 className="text-4xl font-black">

                  LIVE STATUS

                </h1>

              </div>

              <div className="space-y-6">

                <div>

                  <div className="flex justify-between mb-3">

                    <span className="text-gray-400">

                      Server Performance

                    </span>

                    <span className="font-black text-green-400">

                      98%

                    </span>

                  </div>

                  <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">

                    <div className="w-[98%] h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded-full"></div>

                  </div>

                </div>

                <div>

                  <div className="flex justify-between mb-3">

                    <span className="text-gray-400">

                      Streaming Quality

                    </span>

                    <span className="font-black text-blue-400">

                      HD Ultra

                    </span>

                  </div>

                  <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">

                    <div className="w-[92%] h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>

  );

}