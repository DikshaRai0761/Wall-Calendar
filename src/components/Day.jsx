export default function Day({ day, isSelected, isInRange, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`p-2 text-center rounded-lg cursor-pointer transition
      ${isSelected ? "bg-blue-600 text-white" : ""}
      ${isInRange ? "bg-blue-200" : ""}
      hover:bg-blue-300`}
    >
      {day}
    </div>
  );
}