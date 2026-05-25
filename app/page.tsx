"use client";

import { useState, useEffect } from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "./firebase";

import { useRouter } from "next/navigation";

export default function Home() {

  const [open, setOpen] = useState(false);

  const [user, setUser] = useState<any>(null);

  const router = useRouter();

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(auth, (currentUser) => {

        setUser(currentUser);

      });

    return () => unsubscribe();

  }, []);

  const logout = async () => {

    await signOut(auth);

    setOpen(false);

    router.push("/");

  };

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-x-hidden relative">

      {/* BACKGROUND */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full"></div>

      {/* NAVBAR */}

      <header className="fixed top-0 left-0 w-full z-50 bg-[#020817]/70 backdrop-blur-2xl border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}

          <div className="flex items-center gap-4">

            <img
              src="/logo.png"
              alt="logo"
              className="w-14 h-14 rounded-full border-2 border-blue-500 shadow-[0_0_25px_rgba(37,99,235,0.8)]"
            />

            <div>

              <h1 className="text-2xl font-black">

                SHAN
                <span className="text-blue-500">
                  {" "}ACADEMY
                </span>

              </h1>

              <p className="text-sm text-gray-400">
                PREMIUM ICT LMS
              </p>

            </div>

          </div>

          {/* PROFILE MENU */}

          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              className="hover:scale-110 transition-all duration-300"
            >

              <img
                src={
                  user?.photoURL ||
                  "/logo.png"
                }
                alt="profile"
                className="w-16 h-16 rounded-full border-4 border-white/20 object-cover shadow-[0_0_30px_rgba(37,99,235,0.7)]"
              />

            </button>

            {/* ADVANCED MENU */}

            {open && (

              <div className="absolute right-0 mt-5 w-[320px] rounded-[32px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#07182d]/95 via-[#081121]/95 to-[#020817]/95 backdrop-blur-[35px] shadow-[0_0_80px_rgba(37,99,235,0.35)] z-50">

                {/* GLOW */}

                <div className="absolute top-[-120px] right-[-120px] w-[250px] h-[250px] bg-blue-500/20 blur-[100px] rounded-full"></div>

                <div className="absolute bottom-[-120px] left-[-120px] w-[220px] h-[220px] bg-cyan-500/10 blur-[90px] rounded-full"></div>

                {/* TOP */}

                <div className="relative p-5 border-b border-white/10">

                  <div className="flex items-center gap-4">

                    <div className="relative">

                      <img
                        src={
                          user?.photoURL ||
                          "/logo.png"
                        }
                        alt="profile"
                        className="w-20 h-20 rounded-full object-cover border-4 border-blue-500 shadow-[0_0_40px_rgba(37,99,235,0.7)]"
                      />

                      <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#081121] animate-pulse"></div>

                    </div>

                    <div>

                      <h2 className="text-2xl font-black leading-tight">

                        {user?.displayName ||
                          "Guest User"}

                      </h2>

                      <p className="text-gray-400 text-xs mt-1 break-all">

                        {user?.email ||
                          "Not Logged In"}

                      </p>

                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/20">

                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>

                        <span className="text-[10px] font-bold text-blue-300 tracking-wide">

                          PREMIUM

                        </span>

                      </div>

                    </div>

                  </div>

                </div>

                {/* USER MENU */}

                {user ? (

                  <div className="p-4 flex flex-col gap-3">

                    {/* DASHBOARD */}

                    <a href="/dashboard">

                      <button className="group w-full flex items-center gap-4 px-5 py-4 rounded-[24px] bg-white/5 hover:bg-blue-500/20 border border-white/5 hover:border-blue-500/30 transition-all duration-300">

                        <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl">

                          📊

                        </div>

                        <div className="text-left">

                          <h2 className="font-black text-lg">

                            Dashboard

                          </h2>

                          <p className="text-gray-400 text-xs mt-1">

                            Open LMS dashboard

                          </p>

                        </div>

                      </button>

                    </a>

                    {/* COURSES */}

                    <a href="/courses">

                      <button className="group w-full flex items-center gap-4 px-5 py-4 rounded-[24px] bg-white/5 hover:bg-cyan-500/20 border border-white/5 hover:border-cyan-500/30 transition-all duration-300">

                        <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-2xl">

                          📚

                        </div>

                        <div className="text-left">

                          <h2 className="font-black text-lg">

                            My Courses

                          </h2>

                          <p className="text-gray-400 text-xs mt-1">

                            Access enrolled classes

                          </p>

                        </div>

                      </button>

                    </a>

                    {/* SETTINGS */}

                    <a href="/settings">

                      <button className="group w-full flex items-center gap-4 px-5 py-4 rounded-[24px] bg-white/5 hover:bg-purple-500/20 border border-white/5 hover:border-purple-500/30 transition-all duration-300">

                        <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl">

                          ⚙️

                        </div>

                        <div className="text-left">

                          <h2 className="font-black text-lg">

                            Settings

                          </h2>

                          <p className="text-gray-400 text-xs mt-1">

                            Customize your profile

                          </p>

                        </div>

                      </button>

                    </a>

                    {/* LOGOUT */}

                    <button
                      onClick={logout}
                      className="group mt-1 w-full flex items-center justify-center gap-3 py-4 rounded-[24px] bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 font-black text-lg transition-all duration-300"
                    >

                      🚪 Logout

                    </button>

                  </div>

                ) : (

                  <div className="p-5">

                    <div className="rounded-[28px] bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-white/10 p-6">

                      <h2 className="text-2xl font-black mb-2">

                        Welcome 👋

                      </h2>

                      <p className="text-gray-400 text-sm leading-relaxed">

                        Login to access premium LMS features.

                      </p>

                      <div className="flex flex-col gap-3 mt-6">

                        <a href="/login">

                          <button className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black transition-all hover:scale-105">

                            🔐 Sign In

                          </button>

                        </a>

                        <a href="/register">

                          <button className="w-full bg-white/10 border border-white/10 hover:bg-white/20 py-4 rounded-2xl font-black transition-all hover:scale-105">

                            ✨ Sign Up

                          </button>

                        </a>

                      </div>

                    </div>

                  </div>

                )}

              </div>

            )}

          </div>

        </div>

      </header>

      {/* HERO */}

      <section className="pt-36 px-6 relative z-10">

        <div className="max-w-7xl mx-auto">

          <div className="relative rounded-[40px] overflow-hidden border border-white/10 min-h-[650px] shadow-[0_0_60px_rgba(37,99,235,0.15)]">

            {/* BANNER */}

            <img
              src="/banner.png"
              alt="banner"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* OVERLAY */}

            <div className="absolute inset-0 bg-[#020817]/75"></div>

            {/* CONTENT */}

            <div className="relative z-10 p-10 md:p-20 flex items-center min-h-[650px]">

              <div className="max-w-3xl">

                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-blue-500/20 border border-blue-500/20 mb-8 backdrop-blur-xl">

                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>

                  <p className="text-blue-300 font-semibold">

                    NEXT LEVEL ICT LMS PLATFORM

                  </p>

                </div>

                <h1 className="text-5xl md:text-7xl font-black leading-tight drop-shadow-[0_0_25px_rgba(37,99,235,0.6)]">

                  SHAN
                  <span className="text-blue-500">
                    {" "}ACADEMY
                  </span>

                </h1>

                <p className="mt-6 text-2xl text-blue-200 font-semibold">

                  Learn • Practice • Achieve

                </p>

                <p className="mt-8 text-gray-300 text-lg leading-relaxed max-w-2xl">

                  Sri Lanka’s premium ICT learning platform for O/L students.
                  Smart classes, HD video lessons, revision programs and modern digital education.

                </p>

                <div className="flex gap-6 mt-12 flex-wrap">

                  <a href="/courses">

                    <button className="bg-blue-600 hover:bg-blue-500 px-10 py-5 rounded-2xl text-xl font-bold transition-all hover:scale-105 shadow-[0_0_35px_rgba(37,99,235,0.5)]">

                      🚀 Join Classes

                    </button>

                  </a>

                  <a href="/dashboard">

                    <button className="bg-white/10 border border-white/20 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all hover:scale-105 backdrop-blur-xl">

                      💻 Explore LMS

                    </button>

                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-3 gap-6 mt-10 pb-20">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-2xl">

              <h2 className="text-5xl font-black text-blue-400">

                5K+

              </h2>

              <p className="text-gray-300 mt-2">

                Active Students

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-2xl">

              <h2 className="text-5xl font-black text-blue-400">

                100+

              </h2>

              <p className="text-gray-300 mt-2">

                Video Lessons

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-2xl">

              <h2 className="text-5xl font-black text-blue-400">

                A+

              </h2>

              <p className="text-gray-300 mt-2">

                Smart Results

              </p>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}