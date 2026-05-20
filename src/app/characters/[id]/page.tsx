import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Character, CharacterListResponse } from "@/types/character";
import { GiPortal } from "react-icons/gi";

interface CharacterPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 }, // 10 días
  });

  if (!res.ok) {
    notFound();
  }

  const contentType = res.headers.get("content-type");

  if (!contentType || !contentType.includes("application/json")) {
    notFound();
  }

  return res.json();
}

export async function generateStaticParams() {
  const res = await fetch("https://rickandmortyapi.com/api/character");

  if (!res.ok) {
    return [];
  }

  const contentType = res.headers.get("content-type");

  if (!contentType || !contentType.includes("application/json")) {
    return [];
  }

  const data: CharacterListResponse = await res.json();
  const totalCharacters = data.info.count;

  return Array.from({ length: totalCharacters }, (_, index) => ({
    id: String(index + 1),
  }));
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);

  return {
    title: `${character.name} - Rick and Morty`,
    description: `Detalle del personaje ${character.name}`,
  };
}

export default async function CharacterDetailPage({
  params,
}: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <main className="p-8">
      <section className="max-w-5xl mx-auto bg-white/10 border border-green-400/20 rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-black/50 p-8 text-center">
          <GiPortal className="text-green-400 text-6xl mx-auto mb-4" />

          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {character.name}
          </h1>

          <p className="text-green-400 text-lg mt-2">
            Personaje #{character.id}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          <div className="flex justify-center">
            <Image
              src={character.image}
              alt={character.name}
              width={400}
              height={400}
              className="rounded-2xl shadow-xl"
              priority={false}
            />
          </div>

          <div className="text-white space-y-4">
            <h2 className="text-3xl font-bold text-green-400 mb-6">
              Información del personaje
            </h2>

            <p>
              <strong>Estado:</strong> {character.status}
            </p>

            <p>
              <strong>Especie:</strong> {character.species}
            </p>

            <p>
              <strong>Tipo:</strong>{" "}
              {character.type ? character.type : "Sin tipo registrado"}
            </p>

            <p>
              <strong>Género:</strong> {character.gender}
            </p>

            <p>
              <strong>Origen:</strong> {character.origin.name}
            </p>

            <p>
              <strong>Ubicación actual:</strong> {character.location.name}
            </p>

            <p>
              <strong>Cantidad de episodios:</strong>{" "}
              {character.episode.length}
            </p>

            <p>
              <strong>URL del personaje:</strong>{" "}
              <span className="text-green-400 break-all">
                {character.url}
              </span>
            </p>

            <p>
              <strong>Fecha de creación:</strong>{" "}
              {new Date(character.created).toLocaleDateString("es-PE")}
            </p>
          </div>
        </div>

        <div className="p-8 bg-black/40">
          <h3 className="text-2xl font-bold text-white mb-4">
            Episodios donde aparece
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            {character.episode.map((episode) => (
              <div
                key={episode}
                className="bg-white/10 text-gray-200 p-3 rounded-lg border border-white/10 break-all"
              >
                {episode}
              </div>
            ))}
          </div>

          <Link
            href="/characters"
            className="inline-block bg-green-500 hover:bg-green-600 text-black font-bold px-6 py-3 rounded-lg transition"
          >
            ← Volver a personajes
          </Link>
        </div>
      </section>
    </main>
  );
}