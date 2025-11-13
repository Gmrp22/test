'use client'
import { useEffect, useRef } from "react";
export default function EffectPage() {
    const inputRef = useRef<HTMLInputElement>(null);
    const handleFocus = (event) => {
        console.log("Input focused:", event);
        if (inputRef.current) {
            inputRef.current.style.borderColor = "red";
            inputRef.current.style.boxShadow = "0 0 5px red";
        }
        }
    const handleBlur = () => {
    if (inputRef.current) {
      inputRef.current.style.borderColor = "";
      inputRef.current.style.boxShadow = "";
    }
  };
    return (
        <>
        <h1>Effect Page</h1>
        <input type="text" ref={inputRef} placeholder="Type something..." className="mt-4 p-2 border border-gray-300 rounded-md" onBlur={handleBlur} onFocus={handleFocus} />

        </>
    );
}