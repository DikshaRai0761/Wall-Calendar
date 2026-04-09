import { useState, useEffect } from "react";
import Calendar from "./components/Calendar";
import Notes from "./components/Notes";

export default function App() {
  const [dark, setDark] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  // 🔥 NEW STATE (IMPORTANT)
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
  }, []);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen relative overflow-hidden">

        {/* Glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400 opacity-30 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 opacity-30 blur-3xl"></div>

        <div className="min-h-screen bg-gradient-to-br 
        from-indigo-100 via-white to-blue-100 
        dark:from-gray-900 dark:via-gray-800 dark:to-black transition">

          <div className="max-w-5xl mx-auto mt-6 rounded-2xl shadow-2xl 
          bg-white/60 dark:bg-white/10 backdrop-blur-xl overflow-hidden">

            {/* HERO */}
            <div className="relative h-56">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              {/* 🔥 FIXED TEXT (DYNAMIC NOW) */}
              <div className="absolute bottom-6 right-6 text-white text-2xl font-bold">
                {currentDate.toLocaleString("default", { month: "long" })}{" "}
                {currentDate.getFullYear()}
              </div>

              <button
                onClick={() => setDark(!dark)}
                className="absolute top-4 right-4 bg-white/80 px-3 py-1 rounded">
                🌙
              </button>
            </div>

            {/* CONTENT */}
            <div className="grid md:grid-cols-2 gap-6 p-6">
              
              {/* 🔥 PASSING STATE */}
              <Calendar 
                setSelectedDate={setSelectedDate} 
                setCurrentDate={setCurrentDate}
              />
              
              <Notes selectedDate={selectedDate} />

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
