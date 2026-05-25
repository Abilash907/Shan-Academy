"use client";

import { useState } from "react";

export default function CourseVideoPage() {

  const lessons = [

    {
      title: "Introduction To ICT",
      duration: "12:45",
      video:
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },

    {
      title: "Computer Generations",
      duration: "18:22",
      video:
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },

    {
      title: "Input & Output Devices",
      duration: "22:10",
      video:
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },

    {
      title: "Memory Units",
      duration: "15:30",
      video:
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },

  ];

  const [currentVideo, setCurrentVideo] =
    useState(lessons[0]);

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-hidden relative">

      {/* BACKGROUND */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full"></div>

      <div className="relative z-10 flex flex-col xl:flex-row min-h-screen">

        {/* VIDEO SECTION */}

        <div className="flex-1 p-6 md:p-10">

          {/* TOP */}

          <div className="flex items-center justify-between flex-wrap gap-5 mb-8">

            <div>

              <h1 className="text-4xl md:text-5xl font-black">

                2026 ICT Theory

              </h1>

              <p className="text-gray-400 mt-3">

                Premium HD Learning Experience 🚀

              </p>

            </div>

            <a href="/courses">

              <button className="bg-white/10 border border-white/10 hover:bg-white/20 transition-all px-6 py-4 rounded-2xl font-black">

                ← Back To Courses

              </button>

            </a>

          </div>

          {/* VIDEO PLAYER */}

          <div className="relative rounded-[35px] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(37,99,235,0.15)]">

            <iframe
              src={currentVideo.video}
              title="video"
              allowFullScreen
              className="w-full aspect-video"
            ></iframe>

          </div>

          {/* VIDEO INFO */}

          <div className="mt-8 bg-white/5 border border-white/10 rounded-[30px] p-8 backdrop-blur-2xl">

            <div className="flex items-center justify-between flex-wrap gap-5">

              <div>

                <h2 className="text-3xl font-black">

                  {currentVideo.title}

                </h2>

                <p className="text-gray-400 mt-3">

                  Lesson Duration:
                  {" "}
                  {currentVideo.duration}

                </p>

              </div>

              <div className="px-5 py-3 rounded-full bg-blue-500/20 border border-blue-500/20 text-blue-300 font-black">

                ▶ NOW PLAYING

              </div>

            </div>

            {/* DESCRIPTION */}

            <p className="text-gray-300 leading-relaxed mt-8 text-lg">

              Learn ICT in the smartest way with HD lessons,
              revision support, AI learning tools and modern LMS technology.

            </p>

            {/* ACTIONS */}

            <div className="flex gap-4 flex-wrap mt-10">

              <button className="bg-blue-600 hover:bg-blue-500 transition-all px-8 py-4 rounded-2xl font-black shadow-[0_0_30px_rgba(37,99,235,0.4)]">

                📄 Download Notes

              </button>

              <button className="bg-white/10 border border-white/10 hover:bg-white/20 transition-all px-8 py-4 rounded-2xl font-black">

                💬 Discuss Lesson

              </button>

            </div>

          </div>

        </div>

        {/* PLAYLIST */}

        <aside className="w-full xl:w-[420px] border-l border-white/10 bg-white/5 backdrop-blur-2xl p-6 overflow-y-auto">

          {/* TITLE */}

          <div className="mb-8">

            <h2 className="text-3xl font-black">

              Course Playlist

            </h2>

            <p className="text-gray-400 mt-2">

              {lessons.length} Premium Lessons

            </p>

          </div>

          {/* LESSONS */}

          <div className="flex flex-col gap-5">

            {lessons.map((lesson, index) => (

              <button
                key={index}
                onClick={() =>
                  setCurrentVideo(lesson)
                }
                className={`text-left rounded-[28px] p-5 border transition-all duration-300 hover:scale-[1.02]
                  
                  ${
                    currentVideo.title ===
                    lesson.title
                      ? "bg-blue-600/20 border-blue-500/40 shadow-[0_0_30px_rgba(37,99,235,0.2)]"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }
                `}
              >

                <div className="flex items-start gap-5">

                  {/* ICON */}

                  <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-3xl flex-shrink-0">

                    ▶

                  </div>

                  {/* TEXT */}

                  <div className="flex-1">

                    <h3 className="text-xl font-black leading-snug">

                      {lesson.title}

                    </h3>

                    <p className="text-gray-400 mt-2 text-sm">

                      Duration:
                      {" "}
                      {lesson.duration}

                    </p>

                    {/* PROGRESS */}

                    <div className="w-full h-2 rounded-full bg-white/10 mt-5 overflow-hidden">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                        style={{
                          width: `${(index + 1) * 20}%`,
                        }}
                      ></div>

                    </div>

                  </div>

                </div>

              </button>

            ))}

          </div>

          {/* BOTTOM CARD */}

          <div className="mt-10 rounded-[30px] bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-white/10 p-7">

            <h2 className="text-3xl font-black">

              🚀 Premium LMS

            </h2>

            <p className="text-gray-300 mt-4 leading-relaxed">

              AI learning tools, smart revision,
              premium notes and full HD classes included.

            </p>

            <button className="mt-8 w-full bg-blue-600 hover:bg-blue-500 transition-all py-4 rounded-2xl font-black shadow-[0_0_25px_rgba(37,99,235,0.4)]">

              Unlock More Features

            </button>

          </div>

        </aside>

      </div>

    </main>

  );

}