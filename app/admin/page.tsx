"use client";

import { useState } from "react";

export default function AdminPage() {

  const [title, setTitle] = useState("");

  const [video, setVideo] = useState("");

  const [courses, setCourses] = useState([
    {
      title: "2026 ICT Theory",
      video: "https://youtube.com",
    },
  ]);

  const addCourse = () => {

    if (!title || !video) return;

    setCourses([
      ...courses,
      {
        title,
        video,
      },
    ]);

    setTitle("");

    setVideo("");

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
              Admin Panel
            </h1>

            <p className="text-blue-300 text-sm">
              LMS Course Management
            </p>

          </div>

        </div>

        <a href="/dashboard">

          <button className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl font-bold">

            ← Dashboard

          </button>

        </a>

      </div>

      {/* CONTENT */}

      <section className="relative z-10 px-8 py-12 grid lg:grid-cols-[400px_1fr] gap-10">

        {/* FORM */}

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-8 backdrop-blur-2xl h-fit">

          <h2 className="text-4xl font-black mb-8">
            ➕ Add Course
          </h2>

          <div className="space-y-6">

            <input
              type="text"
              placeholder="Course Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white/5 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-blue-500"
            />

            <input
              type="text"
              placeholder="Video URL"
              value={video}
              onChange={(e) => setVideo(e.target.value)}
              className="w-full bg-white/5 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-blue-500"
            />

            <button
              onClick={addCourse}
              className="w-full bg-blue-600 hover:bg-blue-500 transition-all py-5 rounded-2xl text-xl font-black shadow-[0_0_35px_rgba(37,99,235,0.6)]"
            >

              🚀 Upload Course

            </button>

          </div>

        </div>

        {/* COURSE LIST */}

        <div>

          <h1 className="text-5xl font-black">
            Uploaded Courses 📚
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Manage all premium LMS lessons and uploads.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-12">

            {courses.map((course, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[35px] overflow-hidden backdrop-blur-2xl hover:scale-105 transition-all duration-300"
              >

                {/* IMAGE */}

                <img
                  src="/logo.png"
                  className="w-full h-52 object-cover"
                />

                {/* CONTENT */}

                <div className="p-6">

                  <h2 className="text-3xl font-black">
                    {course.title}
                  </h2>

                  <p className="text-gray-400 mt-4 break-all">
                    {course.video}
                  </p>

                  <div className="flex gap-4 mt-8">

                    <button className="flex-1 bg-blue-600 hover:bg-blue-500 transition-all py-4 rounded-2xl font-bold">

                      ✏ Edit

                    </button>

                    <button className="flex-1 bg-red-500 hover:bg-red-400 transition-all py-4 rounded-2xl font-bold">

                      🗑 Delete

                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>

  );

}