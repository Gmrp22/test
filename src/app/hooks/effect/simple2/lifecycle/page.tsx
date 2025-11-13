'use client'
import { use, useEffect, useState } from "react";
 const EffectComponent = () => {
    console.log("rendering Effect Component");
    useEffect(() => {
        console.log("Effect was Component mounted");

        return () => {
            console.log("Effect Component is being cleaned up");
        }
    })

  return (
    <>
      <h1>Effect Component</h1>
    </>
  );
}

 const EffectComponent2 = () => {
    console.log("rendering Effect2 Component");
    useEffect(() => {
        console.log("Effect2 Component was mounted");

        return () => {
            console.log("Effect2 Component is being cleaned up");
        }
    }, [])

  return (
    <>
      <h1>Effect Component</h1>
    </>
  );
}

const EffectComponent3 = (props) => {
     console.log("rendering Effect3 Component");
    useEffect(() => {
        console.log("Effect3 Component was mounted");

        return () => {
            console.log("Effect3 Component is being cleaned up");
        }
    }, [props])

  return (
    <>
      <h1>Effect Component</h1>
    </>
  );  
}


export default function EffectPage() {
    const [state, setState] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    useEffect(() => {
        if(state>2){
            setIsVisible(false);
        }
    }, [state]);
    return (
        <>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 
                       text-white rounded-lg shadow-md 
                       hover:from-purple-500 hover:to-blue-500 
                       transform transition-all duration-300 hover:scale-105" 
                    onClick={() => setState(state + 1)}>
                ReRender
            </button>
            <div className="mt-6 flex justify-center items-center">
                <main className="h-[300px] w-[600px] flex items-center justify-center p-4 
                                bg-gradient-to-br from-emerald-400 to-sky-400 
                                rounded-xl shadow-lg">
                                    {isVisible && <EffectComponent3 props={state}></EffectComponent3>}
                                         </main>
                    <div className="h-[200px] w-[400px] flex items-center justify-center p-3 
                                  bg-gradient-to-br from-amber-400 to-rose-400 
                                  rounded-lg shadow-md">    <EffectComponent2 ></EffectComponent2>     </div>
                        <div className="h-[150px] w-[300px] flex items-center justify-center p-2 
                                      bg-gradient-to-br from-violet-400 to-fuchsia-400 
                                      rounded-md shadow-sm">
                            <EffectComponent />
                        </div>
          
           
            </div>
        </>
    );
}

//[] effect runs once on mount
//[var] effect runs on mount and when var changes
//no deps effect runs on every render