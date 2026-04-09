import { useState, useEffect } from "react";
import Calendar from "./components/Calendar";
import Notes from "./components/Notes";

export default function App() {
  const [dark, setDark] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
  }, []);

  const today = new Date();

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen relative overflow-hidden">

        {/* GLOW BACKGROUND */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400 opacity-30 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 opacity-30 blur-3xl"></div>

        <div className="min-h-screen bg-gradient-to-br 
        from-indigo-100 via-white to-blue-100 
        dark:from-gray-900 dark:via-gray-800 dark:to-black transition">

          {/* MAIN CARD */}
          <div className="max-w-5xl mx-auto mt-6 rounded-2xl shadow-2xl overflow-hidden 
          bg-white/60 dark:bg-white/10 backdrop-blur-xl">

            {/* HERO */}
            <div className="relative h-56">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              {/* TRIANGLE */}
              <div
                className="absolute bottom-0 left-0 w-full h-24 bg-indigo-500"
                style={{
                  clipPath:
                    "polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)",
                }}
              />

              {/* MONTH TEXT */}
              <div className="absolute bottom-6 right-6 text-white text-2xl font-bold">
                {today.toLocaleString("default", { month: "long" })}{" "}
                {today.getFullYear()}
              </div>

              {/* DARK MODE */}
              <button
                onClick={() => setDark(!dark)}
                className="absolute top-4 right-4 bg-white/80 px-3 py-1 rounded"
              >
                🌙
              </button>
            </div>

            {/* CONTENT */}
            <div className="grid md:grid-cols-2 gap-6 p-6">
              <Calendar setSelectedDate={setSelectedDate} />
              <Notes selectedDate={selectedDate} />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}