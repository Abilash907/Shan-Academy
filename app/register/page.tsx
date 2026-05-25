"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase";

export default function RegisterPage() {

  const router = useRouter();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const register = async () => {

    setLoading(true);

    setError("");

    try {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(userCredential.user, {
        displayName: name,
        photoURL: "/logo.png",
      });

      router.push("/dashboard");

    } catch (err: any) {

      setError(err.message);

    }

    setLoading(false);
  };

  return (

    <main className="min-h-screen bg-[#020817] flex items-center justify-center px-6 relative overflow-hidden">

      {/* BACKGROUND GLOW */}

      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full top-[-100px] left-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* CARD */}

      <div className="w-full max-w-md relative z-10">

        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-10 shadow-[0_0_80px_rgba(37,99,235,0.3)]">

          {/* LOGO */}

          <div className="flex justify-center mb-8">

            <img
              src="/logo.png"
              alt="logo"
              className="w-28 h-28 rounded-full shadow-[0_0_40px_rgba(37,99,235,0.8)]"
            />

          </div>

          {/* TITLE */}

          <h1 className="text-4xl font-black text-center text-white">
            Create Account
          </h1>

          <p className="text-center text-blue-300 mt-3">
            Join SHAN ACADEMY LMS
          </p>

          {/* ERROR */}

          {error && (

            <div className="mt-6 bg-red-500/10 border border-red-500/30 text-red-300 text-sm p-4 rounded-2xl">
              {error}
            </div>

          )}

          {/* INPUTS */}

          <div className="mt-8 space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition-all"
            />

          </div>

          {/* BUTTON */}

          <button
            onClick={register}
            disabled={loading}
            className="w-full mt-8 bg-blue-600 hover:bg-blue-500 transition-all py-4 rounded-2xl text-xl font-bold shadow-[0_0_40px_rgba(37,99,235,0.6)]"
          >

            {loading ? "Creating..." : "Create Account"}

          </button>

          {/* LOGIN LINK */}

          <div className="mt-8 text-center text-gray-400">

            Already have an account?

            <Link
              href="/login"
              className="text-blue-400 ml-2 font-bold hover:text-blue-300"
            >
              Login
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}