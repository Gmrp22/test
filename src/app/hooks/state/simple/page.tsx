"use client";

import { useState } from "react";

export default function EffectPage() {
  // 1. Estado para un contador simple (ya lo tenías)
  const [count, setCount] = useState(0);
  const [data, setData] = useState({ name: "", age: "" });
  // 2. Nuevo estado para manejar el texto del input
  const [inputText, setInputText] = useState("");

  // 3. Función Handler: Se ejecuta en cada pulsación de tecla
  const handleChange = (event) => {
    // Accedemos al valor actual del input a través del evento
    setInputText(event.target.value);
  };

  //4
  const handleTypre=(event)=>{
    if(event.target.name==="age"){
        setData({...data, age:event.target.value})
    }
    else{
        setData({...data, name:event.target.value})}
    }
  return (
    <>
      <h1>Contador: {count}</h1>
      <button
        className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:from-blue-500 hover:to-green-500 transition-all duration-200"
        onClick={() => setCount(count + 1)}
      >
        Aumentar Contador
      </button>

      <h2>Entrada Controlada</h2>

      {/* 4. El Input Controlado */}
      <input
        type="text"
        placeholder="Escribe algo..."
        className="border p-2 mt-2"
        // El valor del input SIEMPRE viene del estado
        value={inputText}
        // El estado se actualiza en cada cambio
        onChange={handleChange}
      />

      <p className="mt-4">
        Valor Actual del Estado: <strong>{inputText}</strong>
      </p>

      <p className="mt-4 text-gray-600">name</p>
      <input value={data.name} onChange={handleTypre}></input>

      <p className="mt-4 text-gray-600">age</p>
      <input value={data.age} onChange={handleTypre}></input>
    </>
  );
}
