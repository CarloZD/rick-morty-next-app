"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Character, CharacterListResponse } from "@/types/character";
import { IoSearch } from "react-icons/io5";

export default function CharacterSearch() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [gender, setGender] = useState("");
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function searchCharacters() {
      setLoading(true);

      const params = new URLSearchParams();

      if (name) params.append("name", name);
      if (status) params.append("status", status);
      if (type) params.append("type", type);
      if (gender) params.append("gender", gender);

      const url = `https://rickandmortyapi.com/api/character/?${params.toString()}`;

      const res = await fetch(url);

      if (!res.ok) {
        setCharacters([]);
        setLoading(false);
        return;
      }

      const data: CharacterListResponse = await res.json();
      setCharacters(data.results);
      setLoading(false);
    }

    searchCharacters();
  }, [name, status, type, gender]);

  return (
    <section className="mb-12">
      <div className="bg-white/10 border border-green-400/20 rounded-2xl p-6 mb-8">
        <h2 className="text-3xl font-bold text-white mb-6">
          <IoSearch className="inline-block text-green-400 mr-2" />
          Búsqueda en tiempo real
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Buscar por nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 rounded-lg bg-black/40 text-white border border-white/20 outline-none focus:border-green-400"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="p-3 rounded-lg bg-black/40 text-white border border-white/20 outline-none focus:border-green-400"
          >
            <option value="">Status</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="p-3 rounded-lg bg-black/40 text-white border border-white/20 outline-none focus:border-green-400"
          >
            <option value="">Type</option>
            <option value="Genetic experiment">Genetic experiment</option>
            <option value="Parasite">Parasite</option>
            <option value="Superhuman">Superhuman</option>
            <option value="Clone">Clone</option>
            <option value="Decoy">Decoy</option>
            <option value="Mythological Creature">Mythological Creature</option>
            <option value="Robot">Robot</option>
            <option value="Disease">Disease</option>
            <option value="Cronenberg">Cronenberg</option>
          </select>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="p-3 rounded-lg bg-black/40 text-white border border-white/20 outline-none focus:border-green-400"
          >
            <option value="">Gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>

      {loading && (
        <p className="text-green-400 text-lg mb-6">
          Buscando personajes...
        </p>
      )}

      {!loading && characters.length === 0 && (
        <p className="text-gray-300 text-lg mb-6">
          No se encontraron personajes con esos filtros.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {characters.map((character) => (
          <Link
            href={`/characters/${character.id}`}
            key={character.id}
            className="group"
          >
            <article className="bg-white/10 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:border-green-400 transition">
              <Image
                src={character.image}
                alt={character.name}
                width={300}
                height={300}
                className="w-full h-64 object-cover"
                priority={false}
              />

              <div className="p-5">
                <h2 className="text-xl font-bold text-white mb-2">
                  {character.name}
                </h2>

                <p className="text-sm text-gray-300">
                  Estado:{" "}
                  <span className="font-semibold text-green-400">
                    {character.status}
                  </span>
                </p>

                <p className="text-sm text-gray-300">
                  Especie: {character.species}
                </p>

                <p className="text-sm text-gray-300">
                  Género: {character.gender}
                </p>

                {character.type && (
                  <p className="text-sm text-gray-300">
                    Tipo: {character.type}
                  </p>
                )}
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}