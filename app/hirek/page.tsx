export const metadata = {
  title: "Hírek — KP Burger Műhely",
  description: "Friss hírek, akciók és újdonságok a KP Burger Műhelyből.",
};

const news = [
  {
    date: "2026.05.20",
    tag: "Új burger",
    title: "Megérkezett a Hot Salsa Burger!",
    excerpt:
      "Salsa szósz, jalapeño paprika, cheddar sajt és kézműves húspogácsa — annak, aki bírja a tüzet. Már elérhető sertésből és Angusból is.",
  },
  {
    date: "2026.05.10",
    tag: "Esemény",
    title: "Dunakeszi Street Food Hétvége",
    excerpt:
      "Május utolsó hétvégéjén kitelepülünk a Dunakeszi Főtér rendezvényre. Találkozzunk a műhely külső grilljénél!",
  },
  {
    date: "2026.04.28",
    tag: "Műhelyhír",
    title: "Új briós pékünk van",
    excerpt:
      "Helyi pékműhellyel kezdtünk együttműködést — még puhább, még vajasabb buci, ami pont annyira bírja a szaftot, amennyire kell.",
  },
  {
    date: "2026.04.12",
    tag: "Akció",
    title: "Menüben kedvezőbb",
    excerpt:
      "Mostantól minden prémium burger menüben 1190 Ft-ért elérhető — kis burgonyával és Coca-Cola termékkel.",
  },
];

export default function Hirek() {
  return (
    <>
      <section className="grunge-bg py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="ribbon text-white mb-6">Hírek</div>
          <h1 className="font-display text-6xl md:text-7xl distressed">
            MI <span className="text-kpred">SÜL</span> A MŰHELYBEN?
          </h1>
          <p className="mt-6 text-white/70 text-lg max-w-2xl">
            Új burgerek, akciók, események — minden, ami nálunk történik.
          </p>
        </div>
      </section>

      <section className="bg-black py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          {news.map((n) => (
            <article
              key={n.title}
              className="menu-card border-2 border-white/10 bg-kpgray p-6 md:p-8 grid md:grid-cols-[140px_1fr] gap-6"
            >
              <div>
                <div className="font-display text-2xl tracking-wider text-kpred">
                  {n.date}
                </div>
                <div className="inline-block mt-2 text-[10px] uppercase tracking-[0.2em] border border-white/20 px-2 py-1">
                  {n.tag}
                </div>
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl tracking-wider mb-2">
                  {n.title}
                </h2>
                <p className="text-white/70 leading-relaxed">{n.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
