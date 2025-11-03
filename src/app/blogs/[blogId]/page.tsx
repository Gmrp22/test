'use client'
import { useState } from "react";

export default function ReviewDetail({
  params,
}: {
  params: { blogId: string };
}) {
  const [countReset, setCounter] = useState(parseInt(params.blogId));
  const add = () => setCounter((c) => c + 1);
  const remove = () => setCounter((c) => c - 1);
  const reset = () => setCounter(0);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">
        Review {params.blogId} for product
      </h1>

      {/* Contenedor de botones */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={add}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add
        </button>
        <button
          onClick={remove}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Remove
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>

      <h3 className="text-lg font-medium">{countReset}</h3>
    </div>
  );
}
