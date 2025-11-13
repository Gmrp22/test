'use client'
import {useMemo, useState, useCallback, useEffect} from 'react';
export default function Component() {   
    const [state, setState] = useState(0);
    console.log("Parent component rendered with state:", state);
    const memoizedValue = useMemo(() => {
        console.log("1 Computing memoized value based on state:", state, "memoized:", state+1);
        return state+1
    }, [state]); // Empty dependency array means this value is computed only once, and reused on re-renders.

    const handleClick = useCallback(() => {
        console.log("2 Button clicked, old memoized value is:", memoizedValue);
        setState(memoizedValue);
    }   , [memoizedValue]);

    useEffect(() => {
        console.log("Memoized value changed:", memoizedValue);
    }, [memoizedValue]);
    return (    
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
            <div className="h-96 w-96 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center p-8">
                <ChildComponent memoizedValue={memoizedValue} handleClick={handleClick}/>
            </div>
        </div>
    )
}

function ChildComponent(props: {memoizedValue: number, handleClick: () => void}) {
  return (
    <div className="h-64 w-64 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg flex flex-col items-center justify-center p-6 text-white">
        <h1 className="text-2xl font-bold mb-4">Child Component</h1>
        <p className="text-center text-sm">{props.memoizedValue}</p>
        <button className="mt-4 px-4 py-2 bg-white text-purple-600 rounded-lg shadow-md hover:bg-purple-100" onClick={props.handleClick}>Change state</button>
    </div>
  )
}