'use client';
import { useEffect, useState } from "react";
export default function EffectPage() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prevCount) => prevCount + 1);
        }, 900);

        return () => {
            clearInterval(interval);
        };
    }, []);
  return (
    <>
      <h1>Effect Page: {count}</h1>
      <button
        className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:from-blue-500 hover:to-green-500 transition-all duration-200"
        onClick={() => setCount(0)}
      >
        Reset Count
      </button>
    </>
  );
}