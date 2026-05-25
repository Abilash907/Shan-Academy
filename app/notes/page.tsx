"use client";

export default function NotesPage() {

  const notes = [
    {
      title: "ICT Theory Notes",
      type: "PDF Document",
    },
    {
      title: "Revision Pack",
      type: "PDF Document",
    },
    {
      title: "MCQ Discussion",
      type: "PDF Document",
    },
    {
      title: "Database Notes",
      type: "PDF Document",
    },
    {
      title: "Programming Basics",
      type: "PDF Document",
    },
    {
      title: "Past Papers",
      type: "PDF Document",
    },
  ];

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
              PDF Notes
            </h1>

            <p className="text-blue-300 text-sm">
              LMS Smart Notes System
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

      <section className="relative z-10 px-8 py-12">

        <h1 className="text-5xl font-black">
          Study Materials 📄
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Access premium ICT PDF notes and revision packs.
        </p>

        {/* NOTES GRID */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10 mt-14">

          {notes.map((note, index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-[35px] p-8 backdrop-blur-2xl hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(37,99,235,0.15)]"
            >

              {/* ICON */}

              <div className="text-7xl">
                📄
              </div>

              {/* TITLE */}

              <h2 className="text-3xl font-black mt-6">
                {note.title}
              </h2>

              <p className="text-gray-400 mt-4">
                {note.type}
              </p>

              {/* BUTTONS */}

              <div className="flex gap-4 mt-8">

                <button className="flex-1 bg-blue-600 hover:bg-blue-500 transition-all py-4 rounded-2xl font-bold shadow-[0_0_30px_rgba(37,99,235,0.5)]">

                  👁 View

                </button>

                <button className="flex-1 bg-white/10 hover:bg-white/20 transition-all py-4 rounded-2xl font-bold">

                  ⬇ Download

                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>

  );

}