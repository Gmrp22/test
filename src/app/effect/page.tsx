// 'use client';
// import { useState, useEffect } from 'react';
// import Image from 'next/image';
// export default function EffectPage() {
//   const [page, setPage] = useState(1);
//   const [pokemons, setPokemons] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   async function loadPage(p: number) {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/effect?page=${p}&limit=10`);
//       const data = await res.json();
//       setPokemons(data);
//       setPage(p);
//     } catch (err) {
//       console.error('Error fetching Pokémon:', err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadPage(1); // Cargar primera página al montar
//   }, []);

//   return (
//     <div>
//       <h1>Galería de Pokémon</h1>

//       <div>
//         <button onClick={() => loadPage(page - 1)} disabled={page === 1}>
//           Anterior
//         </button>
//         <button onClick={() => loadPage(page + 1)}>Siguiente</button>
//       </div>

//       {loading && <p>Cargando...</p>}

// <ul>
//   {pokemons.map((p: any) => (
//     <li key={p.name}>
//       {/* 🛑 Reemplazar <img> con <Image> */}
//       <Image 
//         src={p.sprite} 
//         alt={p.name} 
//         width={80} // Necesario para evitar CLS
//         height={80} // Necesario para evitar CLS
//         priority={false} // Opcional: solo si no es una imagen crítica
//       />
//       <p>{p.name}</p>
//     </li>
//   ))}
// </ul>


//     </div>
//   );
// }


// 'use client';
// import { useState, useEffect } from 'react';
// import Image from 'next/image'; // 👈 Importado

// export default function EffectPage() {
//   const [page, setPage] = useState(1);
//   const [pokemons, setPokemons] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   async function loadPage(p: number) {
//     // 🛑 No necesitas setPokemons([]) aquí, a menos que quieras limpiar la pantalla.
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/effect?page=${p}&limit=10`);
//       const data = await res.json();
//       setPokemons(data);
//       setPage(p);
//     } catch (err) {
//       console.error('Error fetching Pokémon:', err);
//       // Opcional: Mantener la página anterior en caso de error
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadPage(1);
//   }, []);

//   // Determinar si mostrar la lista o el mensaje de carga
//   const content = loading ? (
//     <p>Cargando Pokémon...</p>
//   ) : (
//     <ul>
//       {pokemons.map((p: any) => (
//         <li key={p.name}>
//           <Image 
//             src={p.sprite} 
//             alt={p.name} 
//             width={80} // ¡CRÍTICO para CLS!
//             height={80} // ¡CRÍTICO para CLS!
//           />
//           <p>{p.name}</p>
//         </li>
//       ))}
//     </ul>
//   );

//   return (
//     <div>
//       <h1>Galería de Pokémon</h1>

//       <div>
//         <button onClick={() => loadPage(page - 1)} disabled={page === 1 || loading}>
//           Anterior
//         </button>
//         <button onClick={() => loadPage(page + 1)} disabled={loading}>
//           Siguiente
//         </button>
//       </div>

//       {content}
//     </div>
//   );
// }


'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image'; // 1. Importar Image de Next.js

// Componente simple para mostrar un placeholder mientras carga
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

export default function EffectPage() {
  const [page, setPage] = useState(1);
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadPage(p: number) {
    if (p < 1) return; // Evitar ir a páginas negativas
    
    setLoading(true);
    // Opcional: setPokemons([]) si quieres limpiar la pantalla mientras carga.
    
    try {
      const res = await fetch(`/api/effect?page=${p}&limit=10`);
      const data = await res.json();
      setPokemons(data);
      setPage(p);
    } catch (err) {
      console.error('Error fetching Pokémon:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPage(1); // Cargar primera página al montar
  }, []);

  // 💡 Lógica para mostrar Skeleton o Contenido Real
  const content = loading ? (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {/* Muestra 10 esqueletos para reservar el espacio exacto */}
      {Array.from({ length: 10 }).map((_, index) => (
        <PokemonSkeleton key={index} />
      ))}
    </ul>
  ) : (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {pokemons.map((p: any) => (
        <li key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          {/* Uso correcto de <Image> con width y height */}
          <Image 
            src={p.sprite} 
            alt={p.name} 
            width={80} // CRÍTICO para CLS
            height={80} // CRÍTICO para CLS
          />
          <p style={{ margin: 0, textTransform: 'capitalize' }}>{p.name}</p>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h1>Galería de Pokémon</h1>

      <div style={{ marginBottom: '20px' }}>
        {/* Deshabilitar los botones durante la carga */}
        <button onClick={() => loadPage(page - 1)} disabled={page === 1 || loading}>
          Anterior
        </button>
        <button onClick={() => loadPage(page + 1)} disabled={loading}>
          Siguiente
        </button>
      </div>

      {/* Renderizar el contenido (Skeleton o Lista) */}
      {content}
      
    </div>
  );
}