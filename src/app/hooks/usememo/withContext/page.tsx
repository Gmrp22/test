'use client'
import { useMemo, useState, useCallback, useContext, createContext, useRef } from 'react';

type MyContextType = {
  state: number;
  handleClick: () => void;
};

const MyContext = createContext<MyContextType | undefined>(undefined);

export default function Component() {
  const [state, setState] = useState(0);
const ref = useRef(0);

  const handleClick = useCallback(() => {
    console.log("ref current before click:", ref.current);
    if(ref.current % 2 === 0){
        ref.current = ref.current + 1;
        setState(s => s + 1);
    }else{
     ref.current = ref.current + 1;
    }
  }, []);

  const localProviderValue = useMemo(() => ({ state, handleClick }), [state, handleClick]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <div className="h-96 w-96 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center p-8">
        <MyContext.Provider value={localProviderValue}>
          <ChildComponent />
        </MyContext.Provider>
      </div>
    </div>
  );
}

function ChildComponent() {
    console.log("Child Component rendered");
  const context = useContext(MyContext);
  if (!context) throw new Error('ChildComponent must be used inside MyContext.Provider');

  return (
    <div className="h-64 w-64 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl shadow-lg flex flex-col items-center justify-center p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Child Component</h1>
      <p className="text-center text-sm">{context.state}</p>
      <button
        className="mt-4 px-4 py-2 bg-white text-purple-600 rounded-lg shadow-md hover:bg-purple-100"
        onClick={context.handleClick}
      >
        Change state
      </button>
    </div>
  );
}