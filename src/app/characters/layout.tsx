import { ReactNode } from "react";
import Link from "next/link";
import { Metadata } from "next";
import { GiPortal } from "react-icons/gi";

export const metadata: Metadata = {
  title: "Rick and Morty App",
  description: "Personajes de Rick and Morty con Next.js",
};

interface CharactersLayoutProps {
  children: ReactNode;
}

export default function CharactersLayout({ children }: CharactersLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-green-950">
      <nav className="bg-black/40 backdrop-blur-md sticky top-0 z-50 border-b border-green-400/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            href="/characters"
            className="text-white text-2xl font-bold hover:text-green-400 transition"
          >
            <GiPortal size={34} className="inline-block mr-2 text-green-400" />
            Rick and Morty Explorer
          </Link>
        </div>
      </nav>

      {children}
    </div>
  );
}