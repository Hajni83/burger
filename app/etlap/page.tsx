export const metadata = {
  title: "Étlap — KP Burger Műhely Dunakeszi",
  description:
    "Prémium és klasszikus burgereink — Angus marhából, sertésből és csirkéből. Kézműves briós buci, házi szószok, friss alapanyagok.",
};

type Price = { label: string; value: string; highlight?: boolean };
type Item = {
  name: string;
  desc: string;
  allergens: string;
  prices: Price[];
  menu?: string;
  badge?: string;
};

const premium: Item[] = [
  {
    name: "KP Burger",
    desc: "Kézműves prémium húspogácsa, burgonyás briós buci, cheddar sajt, jégsaláta, vöröshagyma, KP szósz, édes savanyú uborka.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [
      { label: "Sertés", value: "1890 Ft" },
      { label: "Dupla hússal", value: "2490 Ft" },
      { label: "Angus Marha", value: "2790 Ft" },
      { label: "Dupla hússal", value: "2990 Ft" },
    ],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
  },
  {
    name: "Crispy Cheese & Meat Burger",
    desc: "Kézműves húspogácsa, burgonyás briós buci, ropogós bundás cheddar sajt, jégsaláta, vöröshagyma, édes savanyú uborka.",
    allergens: "1, 3, 5, 6, 7, 8, 10, 11",
    prices: [
      { label: "Sertés", value: "2290 Ft" },
      { label: "Dupla hússal", value: "2890 Ft" },
      { label: "Angus Marha", value: "2590 Ft" },
      { label: "Dupla hússal", value: "3390 Ft" },
    ],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
  },
  {
    name: "Hot Salsa Burger",
    desc: "Kézműves húspogácsa, burgonyás briós buci, salsa szósz, jalapeño paprika, cheddar sajt, jégsaláta, vöröshagyma.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [
      { label: "Sertés", value: "2290 Ft" },
      { label: "Dupla hússal", value: "2890 Ft" },
      { label: "Angus Marha", value: "2590 Ft" },
      { label: "Dupla hússal", value: "3390 Ft" },
    ],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
    badge: "Csípős",
  },
  {
    name: "KP Bacon Burger",
    desc: "Kézműves húspogácsa, jégsaláta, vöröshagyma, KP szósz, ropogós bacon szalonna, édes savanyú uborka, cheddar sajt.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [
      { label: "Sertés", value: "2290 Ft" },
      { label: "Dupla hússal", value: "2890 Ft" },
      { label: "Angus Marha", value: "2590 Ft" },
      { label: "Dupla hússal", value: "3390 Ft" },
    ],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
    badge: "Ajánljuk",
  },
];

const classic: Item[] = [
  {
    name: "KP Sajtburger",
    desc: "Briós buci, 100% Angus marha hús, cheddar sajt, jégsaláta, KP szósz, édes savanyú uborka.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [{ label: "Angus Marha", value: "1190 Ft" }],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
  },
  {
    name: "KP Dupla Sajtburger",
    desc: "Briós buci, 2× 100% Angus marha hús, cheddar sajt, jégsaláta, KP szósz, édes savanyú uborka.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [{ label: "Dupla hússal", value: "1690 Ft" }],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
  },
  {
    name: "Spicy Pig Burger",
    desc: "Briós buci, sertés hús, cheddar sajt, jégsaláta, KP spicy szósz, vöröshagyma, édes savanyú uborka.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [
      { label: "Sertés", value: "1190 Ft" },
      { label: "Dupla hússal", value: "1790 Ft" },
    ],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
    badge: "Csípős",
  },
  {
    name: "Crispy Cheese Burger",
    desc: "Briós buci, ropogós bundás cheddar sajt, jégsaláta, majonéz.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [{ label: "Vegetáriánus", value: "1690 Ft" }],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
    badge: "Vega",
  },
  {
    name: "KP Crispy Chicken Burger",
    desc: "Briós buci, crispy csirkemell hús (120 g), cheddar sajt, jégsaláta, KP szósz.",
    allergens: "1, 3, 6, 7, 8, 10, 11",
    prices: [{ label: "Csirke", value: "1590 Ft" }],
    menu: "Menüben 1190 Ft — kis burgonya + Coca-Cola termék",
  },
];

function MenuCard({ item }: { item: Item }) {
  return (
    <article className="menu-card border-2 border-white/10 bg-kpgray p-6 md:p-8 relative">
      {item.badge && (
        <div className="absolute -top-3 -right-3 bg-kpred text-white px-3 py-1 text-xs uppercase tracking-widest font-bold rotate-3">
          {item.badge}
        </div>
      )}
      <h3 className="font-display text-3xl md:text-4xl tracking-wider mb-2">
        <span className="red-slash">{item.name}</span>
      </h3>
      <p className="text-white/70 leading-relaxed mt-4">{item.desc}</p>
      <p className="text-[11px] text-white/40 mt-3">
        Allergének: {item.allergens}
      </p>

      <div className="mt-5 space-y-2">
        {item.prices.map((p, i) => (
          <div
            key={i}
            className="flex justify-between items-center border-b border-white/10 pb-2"
          >
            <span className="text-white/80">{p.label}</span>
            <span className="font-display text-xl tracking-wider text-kpred">
              {p.value}
            </span>
          </div>
        ))}
      </div>

      {item.menu && (
        <div className="mt-4 ribbon text-white text-xs">{item.menu}</div>
      )}
    </article>
  );
}

export default function Etlap() {
  return (
    <>
      <section className="grunge-bg py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="ribbon text-white mb-6">Étlap</div>
          <h1 className="font-display text-7xl md:text-9xl leading-none distressed">
            ÉTLAP
          </h1>
          <p className="mt-6 text-white/70 text-lg max-w-2xl">
            Kézműves prémium és klasszikus burgereink — Angus marhából,
            sertésből és csirkéből. Mindegyik a saját műhelyünkben készül.
          </p>
        </div>
      </section>

      <section className="bg-black py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-5xl md:text-6xl distressed mb-10">
            <span className="red-slash">PRÉMIUM</span> BURGEREK
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {premium.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-kpgray/40 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-5xl md:text-6xl distressed mb-10">
            <span className="red-slash">KLASSZIKUS</span> ÉTLAP
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {classic.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-12 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 text-white/50 text-sm">
          <p>
            <strong className="text-white/80">Allergének:</strong> 1 — glutén, 3
            — tojás, 5 — földimogyoró, 6 — szója, 7 — tej (laktóz), 8 — diófélék,
            10 — mustár, 11 — szezámmag. A részletes allergén információ
            kéréskor szóban is rendelkezésre áll.
          </p>
        </div>
      </section>
    </>
  );
}
