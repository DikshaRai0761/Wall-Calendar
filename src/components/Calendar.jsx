import { useState } from "react";
import { motion } from "framer-motion";

export default function Calendar({ setSelectedDate, setCurrentDate }) {
  const [date, setDate] = useState(new Date());
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [isSelecting, setIsSelecting] = useState(false);

  const year = date.getFullYear();
  const month = date.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const today = new Date().getDate();

  const handleMouseDown = (day) => {
    setStart(day);
    setEnd(null);
    setIsSelecting(true);
    setSelectedDate(`${day}-${month + 1}-${year}`);
  };

  const handleMouseEnter = (day) => {
    if (isSelecting) {
      setEnd(day);
    }
  };

  const handleMouseUp = () => {
    setIsSelecting(false);
  };

  const inRange = (day) => {
    if (!start || !end) return false;
    return (
      day >= Math.min(start, end) &&
      day <= Math.max(start, end)
    );
  };

  return (
    <div onMouseUp={handleMouseUp}>

      {/* MONTH + YEAR */}
      <div className="flex justify-between mb-4 text-gray-800 dark:text-white">

        {/* MONTH */}
        <select
          value={month}
          onChange={(e) => {
            const newDate = new Date(year, parseInt(e.target.value), 1);
            setDate(newDate);
            setCurrentDate(newDate); // 🔥 FIX
          }}
          className="px-2 py-1 rounded bg-white dark:bg-gray-700"
        >
          {[
            "January","February","March","April","May","June",
            "July","August","September","October","November","December"
          ].map((m, i) => (
            <option key={i} value={i}>{m}</option>
          ))}
        </select>

        {/* YEAR */}
        <input
          type="number"
          value={year}
          onChange={(e) => {
            let y = parseInt(e.target.value);
            if (y > 0 && y < 3000) {
              const newDate = new Date(y, month, 1);
              setDate(newDate);
              setCurrentDate(newDate); // 🔥 FIX
            }
          }}
          className="w-24 px-2 py-1 rounded bg-white dark:bg-gray-700 text-center"
        />

      </div>

      {/* WEEK */}
      <div className="grid grid-cols-7 text-center mb-2 text-gray-500 dark:text-gray-400 text-sm">
        {["S","M","T","W","T","F","S"].map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-7 gap-2">
        {Array(firstDay).fill("").map((_, i) => <div key={i}></div>)}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const d = i + 1;

          return (
            <motion.div
              key={d}
              onMouseDown={() => handleMouseDown(d)}
              onMouseEnter={() => handleMouseEnter(d)}
              whileHover={{ scale: 1.08 }}
              className={`p-3 rounded-2xl text-center cursor-pointer
              transition-all duration-300
              text-gray-800 dark:text-gray-100

              ${d === start ? "bg-green-500 text-white shadow-lg scale-105" : ""}
              ${d === end ? "bg-red-500 text-white shadow-lg scale-105" : ""}
              ${inRange(d) ? "bg-blue-200/70" : ""}
              ${d === today ? "border border-blue-500" : ""}

              hover:bg-blue-100 dark:hover:bg-gray-700`}
            >
              {d}
            </motion.div>
          );
        })}
      </div>

      {/* RANGE INFO */}
      {start && end && (
        <p className="mt-2 text-sm text-gray-600 dark:text-white">
          Selected {Math.abs(end - start) + 1} days
        </p>
      )}
    </div>
  );
}
