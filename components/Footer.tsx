import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t-2 border-kpred mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center">
              <span className="font-display text-2xl">KP</span>
            </div>
            <div>
              <div className="font-display text-2xl tracking-wider">KP Burger Műhely</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-kpred">
                Több mint Street Food
              </div>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Kézműves prémium burgerek Dunakeszin. Mert egy igazi burger nem
            sietség kérdése — hanem szenvedélyé.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xl tracking-wider text-kpred mb-3">
            Menü
          </h4>
          <ul className="space-y-2 text-white/80">
            <li><Link href="/rolunk" className="hover:text-kpred">Rólunk</Link></li>
            <li><Link href="/hirek" className="hover:text-kpred">Hírek</Link></li>
            <li><Link href="/etlap" className="hover:text-kpred">Étlap</Link></li>
            <li><Link href="/kapcsolat" className="hover:text-kpred">Kapcsolat</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl tracking-wider text-kpred mb-3">
            Hol találsz minket
          </h4>
          <address className="not-italic text-white/80 space-y-1 text-sm">
            <div>2120 Dunakeszi</div>
            <div>Fő út — KP Burger Műhely</div>
            <div className="pt-2">Nyitva: K–V 11:30 – 21:00</div>
            <div>Hétfő: zárva</div>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} KP Burger Műhely — Minden falat egy mestermű.
      </div>
    </footer>
  );
}
