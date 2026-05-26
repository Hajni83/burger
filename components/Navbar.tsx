"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Főoldal" },
  { href: "/rolunk", label: "Rólunk" },
  { href: "/hirek", label: "Hírek" },
  { href: "/etlap", label: "Étlap" },
  { href: "/kapcsolat", label: "Kapcsolat" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-kpdark/95 backdrop-blur border-b-2 border-kpred">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-kpdark group-hover:border-kpred transition-colors">
            <span className="font-display text-2xl text-white leading-none">KP</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-2xl tracking-wider">KP Burger</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-kpred">
              Több mint Street Food
            </div>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="px-4 py-2 font-display text-xl tracking-wider uppercase hover:text-kpred transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 flex flex-col gap-1.5 justify-center items-center"
          aria-label="Menü"
        >
          <span className={`block w-7 h-0.5 bg-white transition ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-7 h-0.5 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`block w-7 h-0.5 bg-white transition ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-kpred/30 bg-kpdark">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 font-display text-xl tracking-wider uppercase border-b border-white/5 hover:bg-kpred/10 hover:text-kpred"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
