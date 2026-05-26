export const metadata = {
  title: "Rólunk — KP Burger Műhely Dunakeszi",
  description:
    "A KP Burger Műhely története: szenvedély, mesterség és prémium alapanyagok Dunakesziről.",
};

export default function Rolunk() {
  return (
    <>
      <section className="grunge-bg py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="ribbon text-white mb-6">Rólunk</div>
          <h1 className="font-display text-6xl md:text-8xl leading-none distressed">
            EGY BURGER, AMI
            <br />
            <span className="text-kpred">MEGÉRDEMLI A NEVÉT.</span>
          </h1>
          <p className="mt-8 text-xl text-white/80 leading-relaxed max-w-3xl">
            A KP Burger Műhely Dunakeszi szívében született — abból a makacs
            meggyőződésből, hogy a hamburger nem gyorskaja. Hanem mesterség.
          </p>
        </div>
      </section>

      <section className="bg-black py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-5 distressed">
              <span className="red-slash">A MŰHELY</span>
            </h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Nálunk minden a húsról kezdődik. Magyar Angus marhát választunk,
              amit a saját műhelyünkben darálunk, fűszerezünk és kézzel
              formázunk pogácsává. Ugyanezt csináljuk a sertéssel és a
              csirkével is — semmi félkész, semmi rejtett adalék.
            </p>
            <p className="text-white/80 leading-relaxed">
              A briós bucink helyi pékműhelyből érkezik, mindennap frissen. A
              KP szószt mi keverjük, és a recept egyelőre a mi titkunk marad.
            </p>
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-5 distressed">
              <span className="red-slash">A HOZZÁÁLLÁS</span>
            </h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Hisszük, hogy egy igazán jó burger nem a méretéről szól, hanem a
              kiegyensúlyozottságról. A pogácsa, a sajt, a szósz, a savanyúság
              — minden eleme egyformán fontos.
            </p>
            <p className="text-white/80 leading-relaxed">
              Ezért dolgozunk lassan, ezért készítjük rendelésre, és ezért
              jössz vissza Te is. Mert egyszer megkóstolva nincs visszaút a
              gyári pogácsához.
            </p>
          </div>
        </div>
      </section>

      <section className="grunge-bg py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl distressed mb-10">
            HÁROM SZABÁLY,
            <br />
            <span className="text-kpred">AMIT SOSEM SZEGÜNK MEG.</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Prémium alapanyag", d: "Angus marha, kézműves briós, friss zöldség. Pont." },
              { n: "02", t: "Saját kéz, saját műhely", d: "Daráljuk, fűszerezzük, formázzuk. Nem vesszük készen." },
              { n: "03", t: "Rendelésre készül", d: "Lassan, gondosan. Mert sietve nincs jó burger." },
            ].map((r) => (
              <div key={r.n} className="border-2 border-white/10 bg-kpgray p-8 menu-card text-left">
                <div className="font-display text-5xl text-kpred mb-3">{r.n}</div>
                <h3 className="font-display text-2xl tracking-wider mb-2">{r.t}</h3>
                <p className="text-white/70">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
