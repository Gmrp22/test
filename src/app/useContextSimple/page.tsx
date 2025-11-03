"use client";
import { useEffect, useMemo, useState, createContext, useContext, memo } from "react";


const PokemonSkeleton = () => (
  // 💡 El estilo CSS es crucial para reservar el espacio y evitar el CLS.
  // Asegúrate de que esta altura coincida con la altura del <li> real.
  <li style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '10px', 
      padding: '5px',
      height: '90px', // Altura reservada: 80px de la imagen + paddings/margenes
      backgroundColor: '#f0f0f0', // Un color simple para el esqueleto
      borderRadius: '5px',
      marginBottom: '10px'
  }}>
    <div style={{ width: '80px', height: '80px', backgroundColor: '#e0e0e0', borderRadius: '50%' }}></div>
    <div style={{ width: '150px', height: '18px', backgroundColor: '#e0e0e0' }}></div>
  </li>
);


export const myContext = createContext(4);

function Component2() {

  return <div>{"SECOND COMPONENT "}</div>;
}
const MemoizedComponent = memo(Component2);
function Component() {
  let [state, setState] = useState([]);
  let [loading, setLoading] = useState(true);

  let context = useContext(myContext);
  useEffect(() => {

    const limit = 10;
    const offset = (context - 1) * limit;

    fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=10`)
      .then((res) => res.json())
      .then((data) => setState(data.results));
      setLoading(false);
  }, [context]);

  const pokemons = useMemo(
    () =>
      state.map((p: any) => (
        <div key={p.name}>
          <p>{p.name}</p>
        </div>
      )),
    [state]
  );
  const content = loading ? (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {/* Muestra 10 esqueletos para reservar el espacio exacto */}
      {Array.from({ length: 10 }).map((_, index) => (
        <PokemonSkeleton key={index} />
      ))}
    </ul>
  ) : (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {pokemons}
    </ul>
  );



  return (
    <div>
      <h1>useMemo Page</h1>
      {content}
      <MemoizedComponent/>
    </div>
  );
}

export default function UseContextPage() {
  let [context, setContext] = useState(4); // setting page
  
  return (
    <>
      <myContext.Provider value={context}>
        <Component />
      </myContext.Provider>
      <button
        className='className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"'
        onClick={() => setContext(context + 1)}
      >
        MORE
      </button>
    </>
  );
}
