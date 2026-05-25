"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

import {
  Flame,
  PlayCircle,
  Star,
  Trophy,
  Sparkles,
  Search,
  Clock3,
  Users,
} from "lucide-react";

import { db } from "../firebase";

import Link from "next/link";

export default function CoursesPage() {

  const [courses, setCourses] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    const fetchCourses = async () => {

      try {

        const q = query(
          collection(db, "courses"),
          orderBy("createdAt", "desc")
        );

        const querySnapshot =
          await getDocs(q);

        const coursesData: any[] = [];

        querySnapshot.forEach((doc) => {

          coursesData.push({
            id: doc.id,
            ...doc.data(),
          });

        });

        setCourses(coursesData);

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);

      }

    };

    fetchCourses();

  }, []);

  const filteredCourses =
    courses.filter((course) =>
      course.title
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-hidden relative">

      {/* BACKGROUND EFFECTS */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-600/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-250px] right-[-250px] w-[600px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full"></div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        {/* HERO */}

        <div className="relative overflow-hidden rounded-[45px] border border-white/10 bg-gradient-to-br from-[#071428] to-[#0f172a] p-10 md:p-16 mb-12">

          {/* BG IMAGE */}

          <img
            src="/banner.jpg"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          {/* GLOW */}

          <div className="absolute top-[-120px] right-[-120px] w-[350px] h-[350px] bg-blue-500/20 blur-[120px] rounded-full"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* LEFT */}

            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-3 bg-blue-600/20 border border-blue-500/20 px-6 py-3 rounded-full mb-8">

                <Sparkles className="text-cyan-400" />

                <span className="font-black tracking-wide">

                  NEXT LEVEL PREMIUM LMS

                </span>

              </div>

              <h1 className="text-6xl md:text-8xl font-black leading-tight">

                PREMIUM
                <span className="text-blue-500">
                  {" "}COURSES
                </span>

              </h1>

              <p className="text-gray-300 mt-8 text-xl leading-relaxed max-w-2xl">

                Access Sri Lanka’s most advanced ICT learning platform
                with HD video lessons, AI learning tools,
                smart revision programs and premium LMS experience.

              </p>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-5 mt-10">

                <button className="bg-blue-600 hover:bg-blue-700 transition-all px-8 py-5 rounded-2xl text-lg font-black shadow-[0_0_40px_rgba(37,99,235,0.5)]">

                  🚀 Start Learning

                </button>

                <button className="bg-white/10 hover:bg-white/20 transition-all px-8 py-5 rounded-2xl text-lg font-black border border-white/10">

                  ⚡ Explore Features

                </button>

              </div>

            </div>

            {/* RIGHT LOGO */}

            <img
              src="/logo.png"
              className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.9)]"
            />

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-3xl">

            <PlayCircle
              className="text-blue-500 mb-5"
              size={45}
            />

            <h1 className="text-5xl font-black text-blue-500">

              120+

            </h1>

            <p className="text-xl font-bold mt-3">

              HD Lessons

            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-3xl">

            <Users
              className="text-purple-500 mb-5"
              size={45}
            />

            <h1 className="text-5xl font-black text-purple-500">

              20K+

            </h1>

            <p className="text-xl font-bold mt-3">

              Students

            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-3xl">

            <Trophy
              className="text-green-400 mb-5"
              size={45}
            />

            <h1 className="text-5xl font-black text-green-400">

              A+

            </h1>

            <p className="text-xl font-bold mt-3">

              Results

            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-3xl">

            <Flame
              className="text-orange-400 mb-5"
              size={45}
            />

            <h1 className="text-5xl font-black text-orange-400">

              LIVE

            </h1>

            <p className="text-xl font-bold mt-3">

              Smart LMS

            </p>

          </div>

        </div>

        {/* SEARCH */}

        <div className="bg-white/5 border border-white/10 rounded-[30px] p-5 mb-12 backdrop-blur-3xl flex items-center gap-4">

          <Search className="text-blue-400" size={28} />

          <input
            type="text"
            placeholder="Search premium courses..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none w-full text-lg"
          />

        </div>

        {/* LOADING */}

        {loading && (

          <div className="text-center py-40">

            <h1 className="text-5xl font-black">

              Loading Courses...

            </h1>

          </div>

        )}

        {/* EMPTY */}

        {!loading &&
          filteredCourses.length === 0 && (

            <div className="text-center py-40">

              <h1 className="text-6xl font-black">

                No Courses Yet 😢

              </h1>

              <p className="text-gray-400 mt-6 text-xl">

                Upload courses from admin panel.

              </p>

            </div>

          )}

        {/* COURSES */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {filteredCourses.map((course) => (

            <div
              key={course.id}
              className="group bg-white/5 border border-white/10 rounded-[35px] overflow-hidden backdrop-blur-3xl hover:scale-[1.03] transition-all duration-500 shadow-[0_0_40px_rgba(37,99,235,0.08)]"
            >

              {/* IMAGE */}

              <div className="relative overflow-hidden">

                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#020817] to-transparent"></div>

                <div className="absolute top-5 left-5 bg-blue-600/90 px-5 py-2 rounded-full font-black flex items-center gap-2">

                  <Flame size={18} />
                  PREMIUM

                </div>

                <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-full">

                  <Clock3 size={18} />

                  <span className="font-bold">
                    12 Lessons
                  </span>

                </div>

              </div>

              {/* CONTENT */}

              <div className="p-7">

                <div className="flex items-center justify-between mb-5">

                  <div className="flex items-center gap-2">

                    <Star
                      className="text-yellow-400 fill-yellow-400"
                      size={20}
                    />

                    <span className="font-bold">

                      5.0 Rating

                    </span>

                  </div>

                  <div className="text-blue-400 font-black">

                    LIVE

                  </div>

                </div>

                <h1 className="text-4xl font-black leading-tight">

                  {course.title}

                </h1>

                <p className="text-gray-400 mt-5 leading-relaxed text-lg line-clamp-4">

                  {course.description}

                </p>

                {/* PROGRESS */}

                <div className="mt-6">

                  <div className="flex justify-between mb-2">

                    <span className="text-sm text-gray-400">

                      Course Progress

                    </span>

                    <span className="text-sm font-bold text-blue-400">

                      78%

                    </span>

                  </div>

                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

                    <div className="w-[78%] h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>

                  </div>

                </div>

                {/* BUTTONS */}

                <div className="flex gap-4 mt-8">

                  <Link
                    href={`/courses/${course.id}`}
                    className="flex-1"
                  >

                    <button className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-4 rounded-2xl text-lg font-black shadow-[0_0_30px_rgba(37,99,235,0.4)]">

                      ▶ Start Learning

                    </button>

                  </Link>

                  <button className="w-16 rounded-2xl bg-white/10 hover:bg-white/20 transition-all text-2xl">

                    ❤️

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>

  );

}