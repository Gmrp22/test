'use client';
import { useRef, useState } from "react";
export default function Player() {
  const [input, setInput] = useState("");

  const name = useRef(null);
  const handleSubmit = () => {
    setInput(name.current.value);
  };
  return (
    <section id="player" className="min-h-0 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Welcome <span className="text-indigo-600">{input || "entity"}</span>
        </h2>

        <div className="flex gap-3 items-center">
          <input
            ref={name}
            type="text"
            className="flex-1 px-4 py-2 rounded-lg border border-gray-200 shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
            aria-label="Name"
          />

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg
                       shadow hover:scale-105 transform transition"
            aria-label="Set name"
          >
            Set
          </button>
        </div>

        <p className="mt-4 text-sm text-gray-500">Tip: press Enter to submit.</p>
      </div>
    </section>
  );
}