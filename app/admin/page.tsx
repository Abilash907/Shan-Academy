"use client";

import { useState } from "react";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

import {
  Sparkles,
  UploadCloud,
  BookOpen,
  ImageIcon,
  Video,
  Crown,
  Flame,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Layers3,
  PlusCircle,
} from "lucide-react";

export default function AdminPage() {

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [thumbnail, setThumbnail] =
    useState("");

  const [videoUrl, setVideoUrl] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const uploadCourse = async () => {

    if (
      !title ||
      !description ||
      !thumbnail ||
      !videoUrl
    ) {

      alert("Fill all fields 🚨");

      return;

    }

    try {

      setLoading(true);

      await addDoc(
        collection(db, "courses"),
        {
          title,
          description,
          image: thumbnail,
          video: videoUrl,
          students: "20K+",
          lessons: "25 Lessons",
          rating: "5.0",
          premium: true,
          createdAt:
            serverTimestamp(),
        }
      );

      alert(
        "🔥 Premium Course Uploaded Successfully"
      );

      setTitle("");
      setDescription("");
      setThumbnail("");
      setVideoUrl("");

    } catch (error) {

      console.log(error);

      alert(
        "❌ Upload Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-hidden relative">

      {/* BACKGROUND */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-600/20 blur-[160px] rounded-full"></div>

      <div className="absolute bottom-[-250px] right-[-250px] w-[600px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full"></div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        {/* HERO */}

        <div className="relative overflow-hidden rounded-[45px] border border-white/10 bg-gradient-to-br from-[#071428] to-[#0f172a] p-10 md:p-14 mb-12">

          {/* GLOW */}

          <div className="absolute top-[-120px] right-[-120px] w-[350px] h-[350px] bg-blue-500/20 blur-[120px] rounded-full"></div>

          <div className="absolute bottom-[-120px] left-[-120px] w-[300px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

          {/* CONTENT */}

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* LEFT */}

            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-3 bg-blue-600/20 border border-blue-500/20 px-6 py-3 rounded-full mb-8">

                <ShieldCheck className="text-cyan-400" />

                <span className="font-black tracking-wide">

                  PREMIUM LMS ADMIN SYSTEM

                </span>

              </div>

              <h1 className="text-6xl md:text-8xl font-black leading-tight">

                ADMIN
                <span className="text-blue-500">
                  {" "}PANEL
                </span>

              </h1>

              <p className="text-gray-300 mt-8 text-xl leading-relaxed max-w-2xl">

                Upload premium ICT lessons,
                HD video classes, AI learning content,
                smart revision programs and advanced LMS courses.

              </p>

              {/* STATS */}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

                  <Rocket
                    className="text-blue-500 mb-4"
                    size={38}
                  />

                  <h1 className="text-3xl font-black">

                    120+

                  </h1>

                  <p className="text-gray-400 mt-2">

                    Uploaded Lessons

                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

                  <Crown
                    className="text-yellow-400 mb-4"
                    size={38}
                  />

                  <h1 className="text-3xl font-black">

                    PREMIUM

                  </h1>

                  <p className="text-gray-400 mt-2">

                    LMS System

                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

                  <Flame
                    className="text-orange-400 mb-4"
                    size={38}
                  />

                  <h1 className="text-3xl font-black">

                    LIVE

                  </h1>

                  <p className="text-gray-400 mt-2">

                    Firebase Database

                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <img
              src="/logo.png"
              className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-[0_0_80px_rgba(37,99,235,0.8)]"
            />

          </div>

        </div>

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">

          {/* LEFT FORM */}

          <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-10 backdrop-blur-3xl">

            {/* TOP */}

            <div className="flex items-center gap-4 mb-10">

              <div className="w-20 h-20 rounded-3xl bg-blue-600/20 flex items-center justify-center border border-blue-500/20">

                <UploadCloud
                  className="text-blue-500"
                  size={40}
                />

              </div>

              <div>

                <h1 className="text-5xl font-black">

                  Upload Course

                </h1>

                <p className="text-gray-400 text-lg mt-2">

                  Add premium LMS content 🚀

                </p>

              </div>

            </div>

            {/* IMAGE PREVIEW */}

            {thumbnail && (

              <div className="mb-8 relative overflow-hidden rounded-[30px] border border-white/10">

                <img
                  src={thumbnail}
                  className="w-full h-[320px] object-cover"
                />

                <div className="absolute top-5 left-5 bg-blue-600/90 px-5 py-2 rounded-full font-black flex items-center gap-2">

                  <Sparkles size={18} />

                  PREMIUM COURSE

                </div>

              </div>

            )}

            {/* INPUTS */}

            <div className="space-y-8">

              {/* TITLE */}

              <div>

                <label className="flex items-center gap-3 mb-4 text-2xl font-black">

                  <BookOpen className="text-blue-500" />

                  Course Title

                </label>

                <input
                  type="text"
                  placeholder="2026 O/L ICT Theory"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  className="w-full bg-[#071428] border border-white/10 rounded-2xl p-5 text-lg outline-none focus:border-blue-500 transition-all"
                />

              </div>

              {/* DESCRIPTION */}

              <div>

                <label className="flex items-center gap-3 mb-4 text-2xl font-black">

                  <Layers3 className="text-purple-500" />

                  Course Description

                </label>

                <textarea
                  placeholder="Write premium course details..."
                  rows={6}
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className="w-full bg-[#071428] border border-white/10 rounded-2xl p-5 text-lg outline-none focus:border-purple-500 transition-all resize-none"
                ></textarea>

              </div>

              {/* THUMBNAIL */}

              <div>

                <label className="flex items-center gap-3 mb-4 text-2xl font-black">

                  <ImageIcon className="text-pink-500" />

                  Thumbnail URL

                </label>

                <input
                  type="text"
                  placeholder="https://..."
                  value={thumbnail}
                  onChange={(e) =>
                    setThumbnail(
                      e.target.value
                    )
                  }
                  className="w-full bg-[#071428] border border-white/10 rounded-2xl p-5 text-lg outline-none focus:border-pink-500 transition-all"
                />

              </div>

              {/* VIDEO */}

              <div>

                <label className="flex items-center gap-3 mb-4 text-2xl font-black">

                  <Video className="text-red-500" />

                  YouTube Embed URL

                </label>

                <input
                  type="text"
                  placeholder="https://www.youtube.com/embed/..."
                  value={videoUrl}
                  onChange={(e) =>
                    setVideoUrl(
                      e.target.value
                    )
                  }
                  className="w-full bg-[#071428] border border-white/10 rounded-2xl p-5 text-lg outline-none focus:border-red-500 transition-all"
                />

              </div>

            </div>

            {/* BUTTON */}

            <button
              onClick={uploadCourse}
              disabled={loading}
              className="w-full mt-10 bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.02] transition-all duration-300 rounded-2xl py-5 text-2xl font-black shadow-[0_0_50px_rgba(37,99,235,0.5)] flex items-center justify-center gap-4"
            >

              <PlusCircle size={32} />

              {loading
                ? "Uploading..."
                : "UPLOAD PREMIUM COURSE"}

            </button>

          </div>

          {/* RIGHT SIDE */}

          <div className="space-y-8">

            {/* QUICK INFO */}

            <div className="bg-white/5 border border-white/10 rounded-[35px] p-8 backdrop-blur-3xl">

              <h1 className="text-4xl font-black mb-8">

                LMS Features 🚀

              </h1>

              <div className="space-y-5">

                {[
                  "HD Video Lessons",
                  "AI Learning System",
                  "Premium Dashboard",
                  "Firebase Database",
                  "Real Student Access",
                  "Smart Course Upload",
                ].map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5"
                  >

                    <CheckCircle2
                      className="text-green-400"
                      size={28}
                    />

                    <span className="text-lg font-bold">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* PREVIEW */}

            <div className="bg-gradient-to-br from-blue-600/20 to-cyan-500/10 border border-blue-500/20 rounded-[35px] p-8">

              <h1 className="text-4xl font-black mb-6">

                LIVE PREVIEW 👀

              </h1>

              <div className="bg-[#071428] border border-white/10 rounded-[30px] overflow-hidden">

                {thumbnail ? (

                  <img
                    src={thumbnail}
                    className="w-full h-60 object-cover"
                  />

                ) : (

                  <div className="h-60 flex items-center justify-center text-gray-500 text-xl">

                    Thumbnail Preview

                  </div>

                )}

                <div className="p-6">

                  <h1 className="text-3xl font-black">

                    {title ||
                      "Course Title"}

                  </h1>

                  <p className="text-gray-400 mt-4 leading-relaxed">

                    {description ||
                      "Course description preview..."}

                  </p>

                  <button className="mt-6 w-full bg-blue-600 py-4 rounded-2xl text-lg font-black">

                    ▶ Start Learning

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>

  );

}