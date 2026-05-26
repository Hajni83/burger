import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative grunge-bg overflow-hidden">
        <div className="absolute inset-0 opacity-20 animate-slow-zoom"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at center, rgba(227,6,19,0.4) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-36 relative">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <div className="fade-up">
              <div className="ribbon text-white mb-6">Dunakeszi • Kézműves Burger Műhely</div>
              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.9] distressed">
                NEM CSAK BURGER.
                <br />
                <span className="text-kpred">MESTERMŰ.</span>
              </h1>
              <p className="mt-8 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
                Itt nem futószalagon megy a dolog. Minden húspogácsát a saját
                műhelyünkben darálunk, kézzel formázunk és pontosan
                hőkezelünk. A briós bucitól a házi szószokig — minden
                alapanyag prémium, mert te is azt érdemled.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/etlap"
                  className="bg-kpred hover:bg-red-700 text-white font-display text-2xl tracking-wider px-8 py-4 transition-colors"
                >
                  Megnézem az étlapot
                </Link>
                <Link
                  href="/kapcsolat"
                  className="border-2 border-white hover:border-kpred hover:text-kpred font-display text-2xl tracking-wider px-8 py-4 transition-colors"
                >
                  Hol találtok?
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full border-[6px] border-white flex flex-col items-center justify-center text-center bg-kpdark/70 rotate-[-8deg] shadow-2xl">
                  <div className="font-display text-7xl leading-none text-white">KP</div>
                  <div className="font-display text-3xl tracking-wider text-kpred mt-2">
                    BURGER MŰHELY
                  </div>
                  <div className="text-xs uppercase tracking-[0.3em] text-white/80 mt-3">
                    Több mint Street Food!
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 ribbon text-white text-lg">
                  Est. Dunakeszi
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-5xl md:text-6xl text-center mb-4 distressed">
            <span className="red-slash">MIÉRT MÁS</span> EZ ITT?
          </h2>
          <p className="text-center text-white/60 max-w-2xl mx-auto mb-14">
            Mert nem hamburgert sütünk. Műhelymunkát csinálunk — ahol minden
            falat mögött évek tapasztalata és makacs minőségi megszállottság áll.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "100% Angus Marha",
                text: "Csak válogatott Angus marhából dolgozunk. Saját darálás, saját pogácsa — semmi gyári félkész.",
              },
              {
                title: "Kézműves Briós Buci",
                text: "Lágy, vajas, mégis bírja a szaftot. Mindennap frissen, helyi pékműhelyből.",
              },
              {
                title: "Házi KP Szósz",
                text: "A receptet nem áruljuk el. De aki megkóstolta, az visszajön. Garantáltan.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="menu-card border-2 border-white/10 bg-kpgray p-8"
              >
                <div className="w-12 h-1 bg-kpred mb-5" />
                <h3 className="font-display text-3xl tracking-wider mb-3">
                  {card.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE BURGER TEASER */}
      <section className="grunge-bg py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="ribbon text-white mb-5">A ház csúcsa</div>
            <h2 className="font-display text-5xl md:text-7xl leading-none distressed">
              KP BACON
              <br />
              <span className="text-kpred">BURGER</span>
            </h2>
            <p className="mt-6 text-white/80 text-lg leading-relaxed">
              Kézműves húspogácsa, ropogós bacon szalonna, cheddar sajt,
              jégsaláta, vöröshagyma, házi KP szósz és édes savanyú uborka — a
              briós buciban, ahogy kell. Egy falat és érted, miért jönnek
              vissza érte hétről hétre.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="border border-white/20 px-4 py-2 text-sm">
                Sertés 2290 Ft
              </span>
              <span className="border border-white/20 px-4 py-2 text-sm">
                Angus Marha 2590 Ft
              </span>
              <span className="bg-kpred px-4 py-2 text-sm font-semibold">
                Menüben 1190 Ft -tól
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-kpred/30 to-transparent border-2 border-kpred flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display text-9xl text-white leading-none">
                    🍔
                  </div>
                  <div className="font-display text-2xl tracking-wider mt-4">
                    Signature
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-kpred py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl distressed mb-4">
            ÉHES VAGY? MI KÉSZEN ÁLLUNK.
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Gyere el a műhelybe Dunakeszire, vagy nézd meg az étlapot és
            válaszd ki, melyik lesz a tiéd ma.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/etlap"
              className="bg-kpdark hover:bg-black text-white font-display text-2xl tracking-wider px-8 py-4"
            >
              Étlap
            </Link>
            <Link
              href="/kapcsolat"
              className="border-2 border-white hover:bg-white hover:text-kpred font-display text-2xl tracking-wider px-8 py-4"
            >
              Kapcsolat
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
