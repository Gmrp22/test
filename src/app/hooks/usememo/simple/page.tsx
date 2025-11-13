'use client'
import {useMemo} from 'react';
export default function Component() {   
    const memoizedValue = useMemo(() => {
        return "This is a memoized value";
    }, []); // Empty dependency array means this value is computed only once, and reused on re-renders.
    return (    
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
            <div className="h-96 w-96 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center p-8">
                <ChildComponent memoizedValue={memoizedValue} />
            </div>
        </div>
    )
}

function ChildComponent(props: {memoizedValue: string}) {
  return (
    <div className="h-64 w-64 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg flex flex-col items-center justify-center p-6 text-white">
        <h1 className="text-2xl font-bold mb-4">Child Component</h1>
        <p className="text-center text-sm">{props.memoizedValue}</p>
    </div>
  )
}