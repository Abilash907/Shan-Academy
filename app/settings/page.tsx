"use client";

import { useState } from "react";

export default function SettingsPage() {

  const [dark, setDark] = useState(true);

  const [name, setName] = useState("SHAN ACADEMY");

  const [preview, setPreview] = useState("/logo.png");

  const changePhoto = (e: any) => {

    const file = e.target.files[0];

    if (file) {

      setPreview(URL.createObjectURL(file));

    }

  };

  return (

    <main className={`${dark ? "bg-[#020817]" : "bg-gray-100"} min-h-screen transition-all duration-500`}>

      {/* BACKGROUND */}

      <div className="fixed top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[150px] rounded-full"></div>

      <div className="fixed bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full"></div>

      {/* HEADER */}

      <div className="relative z-10 flex items-center justify-between px-8 py-6">

        <h1 className={`text-4xl font-black ${dark ? "text-white" : "text-black"}`}>

          ⚙ Settings

        </h1>

        <a href="/dashboard">

          <button className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl text-white font-bold">

            ← Dashboard

          </button>

        </a>

      </div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-2 gap-10">

          {/* PROFILE CARD */}

          <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8">

            <h2 className={`text-3xl font-black mb-8 ${dark ? "text-white" : "text-black"}`}>

              👤 Profile

            </h2>

            {/* PROFILE IMAGE */}

            <div className="flex flex-col items-center">

              <img
                src={preview}
                className="w-40 h-40 rounded-full border-4 border-blue-500 object-cover shadow-[0_0_40px_rgba(37,99,235,0.8)]"
              />

              <label className="mt-6 bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-2xl font-bold text-white cursor-pointer">

                Upload Photo

                <input
                  type="file"
                  hidden
                  onChange={changePhoto}
                />

              </label>

            </div>

            {/* NAME */}

            <div className="mt-10">

              <p className={`${dark ? "text-gray-300" : "text-gray-700"} mb-3`}>

                Username

              </p>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 px-5 py-4 rounded-2xl outline-none text-white"
              />

            </div>

          </div>

          {/* CUSTOMIZATION */}

          <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8">

            <h2 className={`text-3xl font-black mb-8 ${dark ? "text-white" : "text-black"}`}>

              🎨 Customization

            </h2>

            {/* THEME */}

            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-2xl font-bold text-white">

                    Dark Mode

                  </h3>

                  <p className="text-gray-400 mt-2">

                    Toggle dashboard appearance

                  </p>

                </div>

                <button
                  onClick={() => setDark(!dark)}
                  className={`w-20 h-10 rounded-full transition-all duration-300 ${
                    dark ? "bg-blue-600" : "bg-gray-400"
                  }`}
                >

                  <div
                    className={`w-8 h-8 bg-white rounded-full mt-1 transition-all duration-300 ${
                      dark ? "ml-11" : "ml-1"
                    }`}
                  ></div>

                </button>

              </div>

            </div>

            {/* SAVE BUTTON */}

            <button className="w-full mt-10 bg-blue-600 hover:bg-blue-500 transition-all py-5 rounded-3xl text-xl font-black text-white shadow-[0_0_40px_rgba(37,99,235,0.7)]">

              💾 Save Changes

            </button>

          </div>

        </div>

      </div>

    </main>

  );

}