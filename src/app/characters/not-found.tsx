import Link from "next/link";
import { GiAlienSkull } from "react-icons/gi";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-slate-900 to-green-950 text-white p-8">
      <GiAlienSkull className="text-green-400 text-8xl mb-6" />

      <h1 className="text-6xl font-bold mb-4">404</h1>

      <h2 className="text-3xl font-semibold mb-4">
        Personaje no encontrado
      </h2>

      <p className="text-gray-300 text-center max-w-xl mb-8">
        El personaje que estás buscando no existe o no está disponible en la API.
      </p>

      <Link
        href="/characters"
        className="bg-green-500 hover:bg-green-600 text-black font-bold px-6 py-3 rounded-lg transition"
      >
        Volver a personajes
      </Link>
    </main>
  );
}