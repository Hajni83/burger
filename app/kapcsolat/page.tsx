export const metadata = {
  title: "Kapcsolat — KP Burger Műhely Dunakeszi",
  description:
    "Hol találsz minket Dunakeszin? Nyitvatartás, cím, telefonszám és üzenetküldés.",
};

export default function Kapcsolat() {
  return (
    <>
      <section className="grunge-bg py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="ribbon text-white mb-6">Kapcsolat</div>
          <h1 className="font-display text-6xl md:text-8xl distressed">
            GYERE EL A <span className="text-kpred">MŰHELYBE.</span>
          </h1>
          <p className="mt-6 text-white/70 text-lg max-w-2xl">
            Dunakeszin találsz minket. Foglalás nem szükséges, csak gyere
            éhesen.
          </p>
        </div>
      </section>

      <section className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-3xl tracking-wider text-kpred mb-2">
                Cím
              </h2>
              <address className="not-italic text-white/80 text-lg">
                2120 Dunakeszi
                <br />
                Fő út — KP Burger Műhely
              </address>
            </div>

            <div>
              <h2 className="font-display text-3xl tracking-wider text-kpred mb-2">
                Nyitvatartás
              </h2>
              <ul className="text-white/80 space-y-1">
                <li className="flex justify-between border-b border-white/10 pb-1">
                  <span>Hétfő</span>
                  <span className="text-white/50">Zárva</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1">
                  <span>Kedd – Péntek</span>
                  <span>11:30 – 21:00</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1">
                  <span>Szombat</span>
                  <span>12:00 – 22:00</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1">
                  <span>Vasárnap</span>
                  <span>12:00 – 21:00</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-3xl tracking-wider text-kpred mb-2">
                Elérhetőség
              </h2>
              <ul className="text-white/80 space-y-1">
                <li>
                  Telefon:{" "}
                  <a href="tel:+36201234567" className="hover:text-kpred">
                    +36 20 123 4567
                  </a>
                </li>
                <li>
                  E-mail:{" "}
                  <a
                    href="mailto:hello@kpburger.hu"
                    className="hover:text-kpred"
                  >
                    hello@kpburger.hu
                  </a>
                </li>
                <li>Instagram: @kpburgermuhely</li>
                <li>Facebook: KP Burger Műhely</li>
              </ul>
            </div>
          </div>

          <form
            className="bg-kpgray border-2 border-white/10 p-6 md:p-8 space-y-4"
            action="mailto:hello@kpburger.hu"
            method="post"
            encType="text/plain"
          >
            <h2 className="font-display text-3xl tracking-wider mb-2">
              <span className="red-slash">ÍRJ NEKÜNK</span>
            </h2>
            <div>
              <label className="block text-sm uppercase tracking-widest mb-1 text-white/70">
                Név
              </label>
              <input
                name="nev"
                required
                className="w-full bg-black border border-white/20 px-3 py-2 focus:border-kpred outline-none"
              />
            </div>
            <div>
              <label className="block text-sm uppercase tracking-widest mb-1 text-white/70">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-black border border-white/20 px-3 py-2 focus:border-kpred outline-none"
              />
            </div>
            <div>
              <label className="block text-sm uppercase tracking-widest mb-1 text-white/70">
                Üzenet
              </label>
              <textarea
                name="uzenet"
                rows={5}
                required
                className="w-full bg-black border border-white/20 px-3 py-2 focus:border-kpred outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-kpred hover:bg-red-700 text-white font-display text-2xl tracking-wider px-6 py-3 w-full"
            >
              Küldés
            </button>
          </form>
        </div>
      </section>

      <section className="bg-kpgray/30 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="aspect-[16/8] border-2 border-white/10 overflow-hidden">
            <iframe
              title="KP Burger Műhely Dunakeszi térkép"
              src="https://www.openstreetmap.org/export/embed.html?bbox=19.130%2C47.620%2C19.170%2C47.650&layer=mapnik&marker=47.6357%2C19.1473"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
