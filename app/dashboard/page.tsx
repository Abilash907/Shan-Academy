"use client";

import { useEffect, useState } from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase";

import { useRouter } from "next/navigation";

export default function DashboardPage() {

  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {

        if (!currentUser) {

          router.push("/login");

        } else {

          setUser(currentUser);

        }

        setLoading(false);

      }
    );

    return () => unsubscribe();

  }, []);

  const logout = async () => {

    await signOut(auth);

    router.push("/login");

  };

  if (loading) {

    return (

      <main className="min-h-screen bg-black flex items-center justify-center text-white text-4xl font-black">

        Loading...

      </main>

    );

  }

  return (

    <main className="min-h-screen bg-[#020817] text-white flex overflow-hidden relative">

      {/* BACKGROUND */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full"></div>

      {/* SIDEBAR */}

      <aside className="w-[280px] bg-white/5 border-r border-white/10 backdrop-blur-2xl p-6 hidden md:flex flex-col relative z-10">

        {/* LOGO */}

        <div className="flex items-center gap-4">

          <img
            src={user?.photoURL || "/logo.png"}
            alt="logo"
            className="w-16 h-16 rounded-full border-2 border-blue-500 shadow-[0_0_25px_rgba(37,99,235,0.8)]"
          />

          <div>

            <h1 className="text-2xl font-black">
              SHAN
            </h1>

            <p className="text-blue-400 text-sm">
              LMS Dashboard
            </p>

          </div>

        </div>

        {/* MENU */}

        <div className="mt-14 flex flex-col gap-4">

          <a href="/dashboard">
            <button className="w-full bg-blue-600 px-5 py-4 rounded-2xl text-left font-bold hover:bg-blue-500 transition-all">
              📊 Dashboard
            </button>
          </a>

          <a href="/courses">
            <button className="w-full bg-white/5 px-5 py-4 rounded-2xl text-left font-bold hover:bg-white/10 transition-all">
              📚 My Courses
            </button>
          </a>

          <a href="/notes">
            <button className="w-full bg-white/5 px-5 py-4 rounded-2xl text-left font-bold hover:bg-white/10 transition-all">
              📄 Notes
            </button>
          </a>

          <a href="/ai">
            <button className="w-full bg-white/5 px-5 py-4 rounded-2xl text-left font-bold hover:bg-white/10 transition-all">
              🧠 AI Assistant
            </button>
          </a>

          <a href="/chat">
            <button className="w-full bg-white/5 px-5 py-4 rounded-2xl text-left font-bold hover:bg-white/10 transition-all">
              💬 Student Chat
            </button>
          </a>

          <a href="/settings">
            <button className="w-full bg-white/5 px-5 py-4 rounded-2xl text-left font-bold hover:bg-white/10 transition-all">
              ⚙ Settings
            </button>
          </a>

        </div>

        {/* PROFILE */}

        <div className="mt-auto bg-white/5 border border-white/10 rounded-3xl p-5">

          <div className="flex items-center gap-4">

            <img
              src={user?.photoURL || "/logo.png"}
              alt="profile"
              className="w-14 h-14 rounded-full object-cover"
            />

            <div>

              <h2 className="font-black">
                {user?.displayName || "SHAN ACADEMY"}
              </h2>

              <p className="text-sm text-gray-400">
                {user?.email}
              </p>

            </div>

          </div>

          <button
            onClick={logout}
            className="mt-5 w-full bg-red-600 hover:bg-red-500 transition-all py-3 rounded-2xl font-bold"
          >

            Logout

          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <section className="flex-1 p-8 overflow-y-auto relative z-10">

        {/* TOP BAR */}

        <div className="flex justify-between items-center flex-wrap gap-6">

          <div>

            <h1 className="text-5xl font-black">
              Welcome Back 👋
            </h1>

            <p className="text-gray-400 mt-3">
              {user?.email}
            </p>

          </div>

          <img
            src={user?.photoURL || "/logo.png"}
            alt="profile"
            className="w-20 h-20 rounded-full border-4 border-blue-500 object-cover shadow-[0_0_40px_rgba(37,99,235,0.8)]"
          />

        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-2xl">

            <h2 className="text-gray-400">
              Courses
            </h2>

            <h1 className="text-5xl font-black mt-4">
              12
            </h1>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-2xl">

            <h2 className="text-gray-400">
              Completed
            </h2>

            <h1 className="text-5xl font-black mt-4 text-green-400">
              8
            </h1>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-2xl">

            <h2 className="text-gray-400">
              Progress
            </h2>

            <h1 className="text-5xl font-black mt-4 text-blue-400">
              78%
            </h1>

          </div>

        </div>

        {/* COURSES */}

        <div className="mt-16">

          <div className="flex justify-between items-center">

            <h1 className="text-4xl font-black">
              Continue Learning
            </h1>

            <button className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl font-bold">
              View All
            </button>

          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">

            {[
              "2026 ICT Theory",
              "Revision Class",
              "Paper Discussion",
            ].map((course, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[35px] overflow-hidden backdrop-blur-xl hover:scale-105 transition-all duration-300"
              >

                <img
                  src="/banner.png"
                  alt="course"
                  className="w-full h-52 object-cover"
                />

                <div className="p-6">

                  <h2 className="text-2xl font-black">
                    {course}
                  </h2>

                  <p className="text-gray-400 mt-3">
                    Premium HD lessons and smart learning system.
                  </p>

                  <button className="mt-6 bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl font-bold">
                    Continue
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* MOBILE NAV */}

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden">

        <div className="flex items-center gap-4 bg-white/10 border border-white/10 backdrop-blur-2xl px-6 py-4 rounded-full shadow-[0_0_40px_rgba(37,99,235,0.3)]">

          <a href="/dashboard">
            <button className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(37,99,235,0.7)]">
              🏠
            </button>
          </a>

          <a href="/courses">
            <button className="w-14 h-14 rounded-full bg-white/5 hover:bg-blue-600 transition-all flex items-center justify-center text-2xl">
              📚
            </button>
          </a>

          <a href="/notes">
            <button className="w-14 h-14 rounded-full bg-white/5 hover:bg-blue-600 transition-all flex items-center justify-center text-2xl">
              📄
            </button>
          </a>

          <a href="/chat">
            <button className="w-14 h-14 rounded-full bg-white/5 hover:bg-blue-600 transition-all flex items-center justify-center text-2xl">
              💬
            </button>
          </a>

          <a href="/ai">
            <button className="w-14 h-14 rounded-full bg-white/5 hover:bg-blue-600 transition-all flex items-center justify-center text-2xl">
              🤖
            </button>
          </a>

        </div>

      </div>

    </main>

  );

}