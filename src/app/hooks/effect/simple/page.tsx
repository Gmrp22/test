"use client";
import { useState, useEffect } from "react";
const EffectPage = () => {
  const [characterData, setCharacterData] = useState({});
  const [nextCharacter, setNextCharacter] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    //this is inot denpotent,
    console.log("Effect Page mounted");
    setLoading(true);

      if(nextCharacter >= 1){
        fetch(`https://rickandmortyapi.com/api/character/${nextCharacter}`)
        .then((res) => res.json())
        .then((data) => {
          setCharacterData({
            name: data.name,
            image: data.image,
            species: data.species,
            status: data.status,
          });
          setLoading(false);
        });
      }


  }, [nextCharacter]);

  return (
    <>
      <h1>Effect Page</h1>
      {loading ? <p>Loading...</p> : ( <>
      <CardComponet data={characterData} />
      <button
        className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:from-pink-500 hover:to-purple-500 transition-all duration-200"
        onClick={() => (setNextCharacter(nextCharacter + 1), setLoading(true))}
      >
        Next
      </button> </> )
      }
    </>
  );
};

const CardComponet = (props:Object) => {
  let { image, name, species, status } = props.data;

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white p-6 mt-6">
      <img
        className="w-full h-48 object-cover mb-4"
        src={image}
        alt="Avatar"
      />
      <div className="font-bold text-xl mb-2">{name}</div>
      <p className="text-gray-700 text-base">
        Científico loco y protagonista de la serie Rick and Morty.
      </p>
      <div className="pt-4 pb-2">
        <span className="inline-block bg-green-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #{species}
        </span>
        <span className="inline-block bg-blue-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #{status}
        </span>
      </div>
    </div>
  );
};
};

export default EffectPage;

//TODO FIX EL LOADER ISSUE CON ALGUN ABORT O ALGO(missing abort)
//PROBAR CON WEBSOCKET ok

//idempotency Pressing a traffic light button multiple times does not make the light change faster – it simply registers the need for a pedestrian crossing once.