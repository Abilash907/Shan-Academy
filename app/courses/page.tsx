"use client";

import { useEffect, useState } from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../firebase";

export default function CoursesPage() {

  const [user, setUser] = useState<any>(null);

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(auth, (currentUser) => {

        setUser(currentUser);

      });

    return () => unsubscribe();

  }, []);

  const courses = [

    {
      title: "2026 ICT Theory",
      image: "/banner.png",
      progress: 75,
      lessons: 42,
      color: "from-blue-500 to-cyan-500",
    },

    {
      title: "2026 Revision Class",
      image: "/banner.png",
      progress: 48,
      lessons: 28,
      color: "from-purple-500 to-pink-500",
    },

    {
      title: "Paper Discussion",
      image: "/banner.png",
      progress: 90,
      lessons: 15,
      color: "from-green-500 to-emerald-500",
    },

    {
      title: "MCQ Master Class",
      image: "/banner.png",
      progress: 22,
      lessons: 33,
      color: "from-orange-500 to-red-500",
    },

  ];

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-x-hidden relative">

      {/* BACKGROUND */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full"></div>

      {/* HEADER */}

      <header className="relative z-10 px-6 pt-10">

        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-6">

          <div>

            <h1 className="text-5xl md:text-6xl font-black">

              My
              <span className="text-blue-500">
                {" "}Courses
              </span>

            </h1>

            <p className="text-gray-400 mt-4 text-lg">

              Continue your premium ICT learning journey 🚀

            </p>

          </div>

          <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-3xl px-5 py-4 backdrop-blur-2xl">

            <img
              src={
                user?.photoURL ||
                "/logo.png"
              }
              alt="profile"
              className="w-16 h-16 rounded-full border-2 border-blue-500 object-cover"
            />

            <div>

              <h2 className="font-black text-xl">

                {user?.displayName ||
                  "Student"}

              </h2>

              <p className="text-gray-400 text-sm">

                Premium Member

              </p>

            </div>

          </div>

        </div>

      </header>

      {/* SEARCH */}

      <section className="relative z-10 px-6 mt-12">

        <div className="max-w-7xl mx-auto">

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-5 backdrop-blur-2xl flex items-center gap-4">

            <div className="text-3xl">
              🔍
            </div>

            <input
              type="text"
              placeholder="Search courses..."
              className="bg-transparent outline-none w-full text-lg"
            />

          </div>

        </div>

      </section>

      {/* COURSES GRID */}

      <section className="relative z-10 px-6 py-14">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-3 gap-10">

          {courses.map((course, index) => (

            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-[35px] overflow-hidden backdrop-blur-2xl hover:scale-[1.02] transition-all duration-300 shadow-[0_0_40px_rgba(37,99,235,0.08)]"
            >

              {/* IMAGE */}

              <div className="relative h-60 overflow-hidden">

                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#020817] to-transparent"></div>

                <div className={`absolute top-5 left-5 px-4 py-2 rounded-full text-sm font-black bg-gradient-to-r ${course.color}`}>

                  PREMIUM

                </div>

              </div>

              {/* CONTENT */}

              <div className="p-7">

                <h2 className="text-3xl font-black">

                  {course.title}

                </h2>

                <p className="text-gray-400 mt-4 leading-relaxed">

                  Full HD video lessons, smart revision and premium LMS learning experience.

                </p>

                {/* STATS */}

                <div className="flex items-center justify-between mt-6 text-sm text-gray-400">

                  <span>
                    📚 {course.lessons} Lessons
                  </span>

                  <span>
                    ⚡ {course.progress}% Complete
                  </span>

                </div>

                {/* PROGRESS */}

                <div className="w-full h-3 rounded-full bg-white/10 mt-5 overflow-hidden">

                  <div
                    style={{
                      width: `${course.progress}%`,
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${course.color}`}
                  ></div>

                </div>

                {/* BUTTONS */}

                <div className="flex gap-4 mt-8">

                  <button className="flex-1 bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black transition-all hover:scale-105 shadow-[0_0_25px_rgba(37,99,235,0.4)]">

                    ▶ Continue

                  </button>

                  <button className="w-16 bg-white/10 hover:bg-white/20 rounded-2xl text-2xl transition-all">

                    📄

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* BOTTOM SECTION */}

      <section className="relative z-10 px-6 pb-20">

        <div className="max-w-7xl mx-auto">

          <div className="rounded-[40px] overflow-hidden border border-white/10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-2xl p-10 md:p-16">

            <div className="max-w-3xl">

              <h1 className="text-5xl font-black leading-tight">

                Ready To Become
                <span className="text-blue-500">
                  {" "}An ICT Master?
                </span>

              </h1>

              <p className="text-gray-300 mt-6 text-lg leading-relaxed">

                Access premium revision classes, AI learning tools,
                smart papers and full LMS experience.

              </p>

              <button className="mt-10 bg-blue-600 hover:bg-blue-500 px-10 py-5 rounded-2xl font-black text-xl transition-all hover:scale-105 shadow-[0_0_35px_rgba(37,99,235,0.5)]">

                🚀 Explore More Courses

              </button>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}