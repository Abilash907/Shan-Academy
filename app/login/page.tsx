"use client";

import { useState } from "react";

import {
  signInWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../firebase";

import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: any) => {

    e.preventDefault();

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Success 🔥");

      router.push("/dashboard");

    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-5">

      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-[#071428] border border-blue-500/20 rounded-3xl p-8 shadow-2xl"
      >

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Welcome Back 🔥
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-5 p-4 rounded-xl bg-[#0f172a] text-white outline-none"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-5 p-4 rounded-xl bg-[#0f172a] text-white outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all p-4 rounded-xl text-white font-bold text-lg"
        >
          Login
        </button>

      </form>
    </div>
  );
}