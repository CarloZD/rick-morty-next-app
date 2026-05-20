import Image from "next/image";
import Link from "next/link";
import { Character, CharacterListResponse } from "@/types/character";
import { GiAlienBug } from "react-icons/gi";
import CharacterSearch from "@/components/CharacterSearch";

async function getCharacters(): Promise<Character[]> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache",
  });

  if (!res.ok) {
    return [];
  }

  const contentType = res.headers.get("content-type");

  if (!contentType || !contentType.includes("application/json")) {
    return [];
  }

  const data: CharacterListResponse = await res.json();
  return data.results;
}

export default async function CharactersPage() {
  const characters = await getCharacters();

  return (
    <main className="p-8">
      <section className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <GiAlienBug className="inline-block text-green-400 mr-2" />
            Personajes de Rick and Morty
          </h1>

          <p className="text-gray-300 text-lg">
            Lista de personajes generada con Next.js y consumo de API.
          </p>
        </div>

        <CharacterSearch />

        <h2 className="text-3xl font-bold text-white mb-6">
          Personajes principales
        </h2>

        {characters.length === 0 ? (
          <p className="text-gray-300 text-lg">
            No se pudieron cargar los personajes principales en este momento.
          </p>
        ) : (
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
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}