// app/api/effect/route.ts
export async function GET(req: Request) {
  debugger
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');
  const offset = (page - 1) * limit;

  const listUrl = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const listData = await fetch(listUrl).then(res => res.json());

  // Fetch de detalles de cada Pokémon en paralelo
  const detailedData = await Promise.all(
    listData.results.map(async (p: any) => {
      const res = await fetch(p.url);
      const data = await res.json();
      return {
        name: data.name,
        id: data.id,
        sprite: data.sprites.other['official-artwork'].front_default,
        types: data.types.map((t: any) => t.type.name),
      };
    })
  );
debugger
  return new Response(JSON.stringify(detailedData), {
    headers: { 'Content-Type': 'application/json' },
  });
}
