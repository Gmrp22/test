'use client'
import {useEffect, useMemo, useState} from 'react';

export default function UseMemoPage() {
 let [state, setState] = useState([]);
 let [count, setCount] = useState(0);
 
    useEffect(() => {
         fetch('https://pokeapi.co/api/v2/pokemon?limit=10').then(res => res.json()).then(data => setState(data.results));

    }, [count]);    

const pokemons = useMemo(() => 
  state.map((p: any) => (
    <div key={p.name}>
      <p>{p.name}</p>
    </div>
  )),
  [state]
);

return (
  <div>
    <h1>useMemo Page</h1>
    {pokemons}
    <button onClick={() => setCount(count + 1)}>MORE</button>
  </div>
);
}