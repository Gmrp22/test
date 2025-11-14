'use client'
import { useLayoutEffect, useState, useRef } from "react";

export default function Component() {   
    const [parentHeight, setParentHeight] = useState(0);
    const ref = useRef(null);
    useLayoutEffect(() => {
        if (typeof window !== 'undefined') {
       const computedStyle = getComputedStyle(ref.current);
        console.log("Computed height:", computedStyle.height); 
        setParentHeight( computedStyle.height);
        }
    }, []);

    return (    
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6" >
            <div className="h-96 w-96 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center p-8" ref={ref}>
               <ChildComponent height={parentHeight} />
            </div>
        </div>
    )
}

function ChildComponent({ height }: { height: number }) {
    useLayoutEffect(() => {

    }, [height]);
    return (
        <div className="w-64 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg flex flex-col items-center justify-center p-6 text-white" style={{ height: height }}>
            <h1 className="text-2xl font-bold mb-4">Child Component</h1>
        </div>
    );
}