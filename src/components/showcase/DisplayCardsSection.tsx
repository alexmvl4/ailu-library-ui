"use client";

import { MdAccessibility, MdPalette } from "react-icons/md";
import { HiSparkles } from "react-icons/hi2";
import DisplayCards from "./DisplayCards";

const cards = [
  {
    icon: <MdAccessibility className="size-4 text-blue-300" />,
    title: "Accesible",
    description: "WCAG por defecto",
    date: "Incluido",
    className:
      "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <MdPalette className="size-4 text-blue-300" />,
    title: "Temado",
    description: "Tokens claro/oscuro",
    date: "Runtime",
    className:
      "[grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <HiSparkles className="size-4 text-blue-300" />,
    title: "Compatible IA",
    description: "Integración simple",
    date: "Nuevo",
    className:
      "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10",
  },
];

export default function DisplayCardsSection() {
  return (
    <div className="flex w-full items-center justify-center py-10 scale-[0.7] sm:scale-90 lg:scale-100 origin-center">
      <DisplayCards cards={cards} />
    </div>
  );
}
