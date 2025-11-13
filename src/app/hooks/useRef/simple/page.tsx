"use client";
import { useEffect, useRef, useState } from "react";
export default function EffectPage() {
    const [state, setState] = useState(0);
  const savedCount = useRef(0);
  let anotherVar = 0
useEffect(() => {
    console.log("Effect ran, updating savedCount from", savedCount, "to:", state, "anotherVar:", anotherVar);
    savedCount.current = state;
   anotherVar = anotherVar + 1
}, [state]);
  return (
    <>
      <h1>Effect Page</h1>

      <button
        className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:from-blue-500 hover:to-green-500 transition-all duration-200"
        onClick={() => setState(prev => prev + 1)}
      >
        Increment Saved Count
      </button>
      <Component state={savedCount.current} />
    </>
  );
}



export function Component({state}) {

  return (
    <>
      <p>Saved Count: {state}</p>

    </>
  );
}
