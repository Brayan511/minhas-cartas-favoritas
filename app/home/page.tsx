"use client";
import { useEffect, useState } from "react";

interface Card {
id: string;
name: string;
images: { large: string };
nationalPokedexNumbers: number[];
types: string[];
}

export default function HomePage() {
const [busca, setBusca] = useState("");
const [cards, setCards] = useState<Card[]>([]);
const [favoritos, setFavoritos] = useState<string[]>([]);

useEffect(() => {
const favs = localStorage.getItem("favoritos");
if (favs) setFavoritos(JSON.parse(favs));
}, []);

const buscarCartas = async () => {
const res = await fetch(
https://api.pokemontcg.io/v2/cards?q=name:${busca}&pageSize=15
);
const data = await res.json();
setCards(data.data);
};

const toggleFavorito = (id: string) => {
let atualizados = [...favoritos];
if (atualizados.includes(id)) {
atualizados = atualizados.filter((f) => f !== id);
} else {
atualizados.push(id);
}
setFavoritos(atualizados);
localStorage.setItem("favoritos", JSON.stringify(atualizados));
};

const logout = () => {
localStorage.removeItem("logado");
window.location.href = "/login";
};

return (



<input
value={busca}
onChange={(e) => setBusca(e.target.value)}
placeholder="Buscar Pokémon..."
className="border p-2 rounded w-1/2"
/>
Buscar
Logout
  <div className="grid grid-cols-3 gap-4">
    {cards.map((c) => (
      <div key={c.id} className="border p-2 rounded shadow">
        <img src={c.images.large} alt={c.name} />
        <h2 className="font-bold">{c.name}</h2>
        <p>#{c.nationalPokedexNumbers?.[0]}</p>
        <p>{c.types?.join(", ")}</p>
        <button
          onClick={() => toggleFavorito(c.id)}
          className={`mt-2 px-3 py-1 rounded ${
            favoritos.includes(c.id) ? "bg-yellow-400" : "bg-gray-300"
          }`}
        >
          {favoritos.includes(c.id) ? "★ Favorito" : "☆ Favoritar"}
        </button>
      </div>
    ))}
  </div>
</div>
);
}