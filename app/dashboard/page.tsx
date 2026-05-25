"use client";

import {
  LayoutDashboard,
  BookOpen,
  Brain,
  Trophy,
  Users,
  PlayCircle,
  Settings,
  LogOut,
  Bell,
  Flame,
  Star,
  ChevronRight,
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase";

import { useRouter } from "next/navigation";

export default function DashboardPage() {

  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(auth, async (currentUser) => {

        if (!currentUser) {

          router.push("/login");

        } else {

          setUser(currentUser);

          const docRef = doc(
            db,
            "users",
            currentUser.uid
          );

          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {

            setProfile(docSnap.data());

          }

        }

      });

    return () => unsubscribe();

  }, []);

  const logout = async () => {

    await signOut(auth);

    router.push("/");

  };

  return (

    <main className="min-h-screen bg-[#020817] text-white flex">

      {/* SIDEBAR */}

      <aside className="w-[300px] h-screen bg-[#071428]/90 border-r border-white/10 backdrop-blur-3xl p-6 sticky top-0">

        {/* LOGO */}

        <div className="flex items-center gap-4 mb-10">

          <img
            src="/logo.png"
            className="w-16 h-16 rounded-full border-2 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.8)]"
          />

          <div>

            <h1 className="text-2xl font-black">
              SHAN ACADEMY
            </h1>

            <p className="text-gray-400 text-sm">
              {profile?.bio || "PREMIUM ICT LMS"}
            </p>

          </div>

        </div>

        {/* PROFILE */}

        <div className="bg-gradient-to-br from-blue-600/20 to-cyan-500/10 border border-blue-500/20 rounded-[30px] p-5 mb-8">

          <div className="flex items-center gap-4">

            <img
              src="/logo.png"
              className="w-20 h-20 rounded-full border-2 border-blue-500"
            />

            <div>

              <h2 className="font-black text-xl">
                {profile?.username || "Student"}
              </h2>

              <p className="text-gray-400 text-sm break-all">
                {user?.email}
              </p>

            </div>

          </div>

          <div className="mt-5">

            <div className="flex justify-between text-sm mb-2">

              <span>Level Progress</span>
              <span>78%</span>

            </div>

            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

              <div className="w-[78%] h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>

            </div>

          </div>

        </div>

        {/* MENU */}

        <div className="space-y-4">

          <button className="w-full flex items-center gap-4 bg-blue-600 px-5 py-4 rounded-2xl font-bold text-lg">

            <LayoutDashboard />
            Dashboard

          </button>

          <button className="w-full flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-all px-5 py-4 rounded-2xl font-bold text-lg">

            <BookOpen />
            My Courses

          </button>

          <button className="w-full flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-all px-5 py-4 rounded-2xl font-bold text-lg">

            <Brain />
            AI Assistant

          </button>

          <button className="w-full flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-all px-5 py-4 rounded-2xl font-bold text-lg">

            <Users />
            Students

          </button>

          <button className="w-full flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-all px-5 py-4 rounded-2xl font-bold text-lg">

            <Settings />
            Settings

          </button>

        </div>

        {/* LOGOUT */}

        <button
          onClick={logout}
          className="w-full mt-10 bg-red-600 hover:bg-red-700 transition-all py-4 rounded-2xl text-lg font-black flex items-center justify-center gap-3"
        >

          <LogOut />
          Logout

        </button>

      </aside>

      {/* MAIN CONTENT */}

      <section className="flex-1 p-8 overflow-hidden">

        {/* TOPBAR */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-5xl font-black">
              Welcome Back 👋
            </h1>

            <p className="text-gray-400 mt-2 text-lg">
              {profile?.bio || "Premium ICT Learning Dashboard"}
            </p>

          </div>

          <div className="flex items-center gap-5">

            <button className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">

              <Bell />

            </button>

            <img
              src="/logo.png"
              className="w-16 h-16 rounded-full border-2 border-blue-500"
            />

          </div>

        </div>

        {/* HERO */}

        <div className="relative overflow-hidden rounded-[40px] border border-blue-500/20 bg-gradient-to-br from-[#071428] to-[#0f172a] p-10 mb-8">

          <img
            src="/banner.jpg"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 flex items-center justify-between">

            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-3 bg-blue-600/20 border border-blue-500/20 px-5 py-3 rounded-full mb-6">

                <Flame className="text-orange-400" />

                <span className="font-bold">
                  NEXT LEVEL ICT EXPERIENCE
                </span>

              </div>

              <h1 className="text-7xl font-black leading-tight">

                SHAN
                <span className="text-blue-500">
                  {" "}ACADEMY
                </span>

              </h1>

              <p className="text-gray-300 mt-6 text-xl leading-relaxed">

                Sri Lanka’s most advanced ICT LMS platform
                with AI learning, smart revision and premium classes.

              </p>

              <div className="flex gap-5 mt-8">

                <button className="bg-blue-600 hover:bg-blue-700 transition-all px-8 py-4 rounded-2xl text-lg font-black">

                  🚀 Start Learning

                </button>

                <button className="bg-white/10 hover:bg-white/20 transition-all px-8 py-4 rounded-2xl text-lg font-black">

                  📚 Explore Courses

                </button>

              </div>

            </div>

            <img
              src="/logo.png"
              className="w-64 h-64 rounded-full border-4 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.8)]"
            />

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-4 gap-6 mb-8">

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

            <PlayCircle className="text-blue-500 mb-5" size={45} />

            <h1 className="text-5xl font-black text-blue-500">
              120+
            </h1>

            <p className="text-xl font-bold mt-3">
              Video Lessons
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

            <Users className="text-purple-500 mb-5" size={45} />

            <h1 className="text-5xl font-black text-purple-500">
              20K+
            </h1>

            <p className="text-xl font-bold mt-3">
              Students
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

            <Trophy className="text-green-400 mb-5" size={45} />

            <h1 className="text-5xl font-black text-green-400">
              A+
            </h1>

            <p className="text-xl font-bold mt-3">
              Smart Results
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8">

            <Brain className="text-cyan-400 mb-5" size={45} />

            <h1 className="text-5xl font-black text-cyan-400">
              AI
            </h1>

            <p className="text-xl font-bold mt-3">
              ICT Assistant
            </p>

          </div>

        </div>

        {/* COURSES */}

        <div>

          <div className="flex items-center justify-between mb-8">

            <h1 className="text-4xl font-black">
              Popular Courses 🚀
            </h1>

            <button className="flex items-center gap-2 text-blue-400 font-bold">

              View All
              <ChevronRight />

            </button>

          </div>

          <div className="grid grid-cols-3 gap-6">

            {[1, 2, 3].map((item) => (

              <div
                key={item}
                className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden hover:scale-[1.03] transition-all duration-300"
              >

                <img
                  src="/banner.jpg"
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">

                  <div className="flex items-center justify-between">

                    <h1 className="text-3xl font-black">
                      2026 O/L ICT
                    </h1>

                    <Star className="text-yellow-400 fill-yellow-400" />

                  </div>

                  <p className="text-gray-400 mt-4 leading-relaxed">

                    Full HD classes, revision programs,
                    AI learning tools and smart LMS features.

                  </p>

                  <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 transition-all py-4 rounded-2xl text-lg font-black">

                    Start Course

                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>

  );

}