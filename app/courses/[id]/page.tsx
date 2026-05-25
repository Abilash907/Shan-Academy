"use client";

import { useEffect, useState } from "react";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  PlayCircle,
  BookOpen,
  Brain,
  Trophy,
  ArrowLeft,
  Star,
  Clock3,
  Users,
  Flame,
} from "lucide-react";

import { db } from "../../firebase";

import { useParams } from "next/navigation";

import Link from "next/link";

export default function CourseDetailsPage() {

  const params = useParams();

  const [course, setCourse] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchCourse = async () => {

      try {

        const docRef = doc(
          db,
          "courses",
          params.id as string
        );

        const docSnap =
          await getDoc(docRef);

        if (docSnap.exists()) {

          setCourse({
            id: docSnap.id,
            ...docSnap.data(),
          });

        }

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);

      }

    };

    fetchCourse();

  }, []);

  if (loading) {

    return (

      <main className="min-h-screen bg-[#020817] text-white flex items-center justify-center">

        <h1 className="text-5xl font-black">
          Loading Course...
        </h1>

      </main>

    );

  }

  if (!course) {

    return (

      <main className="min-h-screen bg-[#020817] text-white flex items-center justify-center">

        <h1 className="text-5xl font-black">
          Course Not Found 😢
        </h1>

      </main>

    );

  }

  return (

    <main className="min-h-screen bg-[#020817] text-white overflow-hidden relative">

      {/* BG EFFECTS */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-250px] right-[-250px] w-[600px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full"></div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        {/* BACK */}

        <Link href="/courses">

          <button className="mb-8 flex items-center gap-3 bg-white/5 hover:bg-white/10 transition-all px-6 py-4 rounded-2xl font-bold text-lg border border-white/10">

            <ArrowLeft />
            Back To Courses

          </button>

        </Link>

        {/* HERO */}

        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-[#071428] to-[#0f172a] p-10 mb-10">

          <img
            src={course.image}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-3 bg-blue-600/20 border border-blue-500/20 px-5 py-3 rounded-full mb-8">

                <Flame className="text-orange-400" />

                <span className="font-black">

                  PREMIUM ICT COURSE

                </span>

              </div>

              <h1 className="text-6xl font-black leading-tight">

                {course.title}

              </h1>

              <p className="text-gray-300 mt-8 text-xl leading-relaxed">

                {course.description}

              </p>

              {/* STATS */}

              <div className="grid grid-cols-3 gap-5 mt-10">

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

                  <Clock3
                    className="text-blue-400 mb-3"
                    size={35}
                  />

                  <h1 className="text-3xl font-black">
                    25H
                  </h1>

                  <p className="text-gray-400">
                    Duration
                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

                  <Users
                    className="text-purple-400 mb-3"
                    size={35}
                  />

                  <h1 className="text-3xl font-black">
                    20K+
                  </h1>

                  <p className="text-gray-400">
                    Students
                  </p>

                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

                  <Star
                    className="text-yellow-400 fill-yellow-400 mb-3"
                    size={35}
                  />

                  <h1 className="text-3xl font-black">
                    5.0
                  </h1>

                  <p className="text-gray-400">
                    Rating
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div>

              <img
                src={course.image}
                className="w-full h-[450px] object-cover rounded-[35px] border border-white/10 shadow-[0_0_60px_rgba(37,99,235,0.3)]"
              />

            </div>

          </div>

        </div>

        {/* VIDEO PLAYER */}

        <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-3xl mb-10">

          <div className="flex items-center gap-4 mb-8">

            <PlayCircle
              className="text-blue-500"
              size={45}
            />

            <div>

              <h1 className="text-4xl font-black">

                Video Lesson

              </h1>

              <p className="text-gray-400 text-lg mt-2">

                Premium HD ICT Learning Experience

              </p>

            </div>

          </div>

          <div className="overflow-hidden rounded-[30px] border border-white/10 shadow-[0_0_40px_rgba(37,99,235,0.2)]">

            <iframe
              width="100%"
              height="650"
              src={course.video}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

          </div>

        </div>

        {/* FEATURES */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-[35px] p-8">

            <BookOpen
              className="text-blue-500 mb-5"
              size={45}
            />

            <h1 className="text-3xl font-black">

              Smart Lessons

            </h1>

            <p className="text-gray-400 mt-4 leading-relaxed">

              Premium revision lessons,
              MCQ discussions and theory explanations.

            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[35px] p-8">

            <Brain
              className="text-cyan-400 mb-5"
              size={45}
            />

            <h1 className="text-3xl font-black">

              AI Learning

            </h1>

            <p className="text-gray-400 mt-4 leading-relaxed">

              AI powered learning tools
              and advanced ICT guidance system.

            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-[35px] p-8">

            <Trophy
              className="text-green-400 mb-5"
              size={45}
            />

            <h1 className="text-3xl font-black">

              A+ Results

            </h1>

            <p className="text-gray-400 mt-4 leading-relaxed">

              Proven results system with
              smart LMS technology and revision methods.

            </p>

          </div>

        </div>

      </div>

    </main>

  );

}