import { useState } from "react";
import { motion } from "framer-motion";

export default function Calendar({ setSelectedDate }) {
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
    if (isSelecting) setEnd(day);
  };

  const handleMouseUp = () => setIsSelecting(false);

  const inRange = (day) =>
    start && end && day >= Math.min(start, end) && day <= Math.max(start, end);

  return (
    <div onMouseUp={handleMouseUp}>

      {/* DROPDOWN NAV */}
      <div className="flex justify-between items-center mb-4 text-gray-800 dark:text-white">

        {/* MONTH */}
        <select
          value={month}
          onChange={(e) =>
            setDate(new Date(year, parseInt(e.target.value), 1))
          }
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
        <select
          value={year}
          onChange={(e) =>
            setDate(new Date(parseInt(e.target.value), month, 1))
          }
          className="px-2 py-1 rounded bg-white dark:bg-gray-700"
        >
          {Array.from({ length: 50 }, (_, i) => 2000 + i).map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>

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
              transition-all duration-300 backdrop-blur-md
              text-gray-800 dark:text-gray-100
              ${d === start ? "bg-green-500 text-white shadow-lg scale-105" : ""}
              ${d === end ? "bg-red-500 text-white shadow-lg scale-105" : ""}
              ${inRange(d) ? "bg-blue-200/60" : ""}
              ${d === today ? "border border-blue-500" : ""}
              hover:bg-blue-100 dark:hover:bg-gray-700`}
            >
              {d}
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}