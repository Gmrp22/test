'use client'
import { use, useEffect, useState } from 'react';

export default  function UseEffectTest({ params }: { params: { id: string }; }) {
  const [data, setData] = useState<any>(null);
const { id } = params;

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${parseInt(id)}`)
      .then(res => res.json())
      .then(setData);
  }, [id]);


// useEffect(() => {
//     console.log("📌 Componente montado: iniciando timer");

//     const interval = setInterval(() => {
//       console.log("⏱ Tick");
//     }, 1000);
//     return () => {
//       console.log("🧹 Limpiando timer");
//       clearInterval(interval);
//     };

//   }, [id]);


  return (
    <div className="text-center">
      <h1 className="text-xl font-semibold mb-4">
        Pokémon {id}: {data?.forms?.[0]?.name}
      </h1>

      {data && (
        <img
          src={data.sprites.other['official-artwork'].front_default}
          alt={data.name}
          width={150}
          className="mx-auto"
        />
      )}
    </div>
  );
}
