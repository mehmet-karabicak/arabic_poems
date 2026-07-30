const featuredPoem = {
  title: "A fleet of thoughts in the moonlight",
  arabic:
    "عندَ الغُصنِ يَغْرِسُ خُفْقَانَهُ،\nوَتَتَسَاقَطُ الأَشْوَاقُ في الدُّجَى",
  meaning:
    "The poet moves between silence and longing, describing the way love lingers like a fragile flame in the dark.",
  imagery:
    "The image of the branch and the night is rich and visual: it turns emotion into an atmosphere the reader can almost touch.",
  theme: "The poem’s central theme is emotional depth and the quiet ache of separation.",
};

const explainers = [
  {
    title: "Line-by-line meaning",
    text: "We break each verse into plain language so the message is easy to follow without losing its poetry.",
  },
  {
    title: "Imagery and symbolism",
    text: "We identify the objects, colors, and settings that carry emotional weight in the poem.",
  },
  {
    title: "Cultural context",
    text: "Every explanation situates the work in its historical and literary background.",
  },
];

const steps = [
  "Choose a poem or a famous line.",
  "Read the Arabic text and the modern explanation.",
  "Explore the mood, metaphor, and historical background.",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#fdf4d8_0%,_#fffaf1_40%,_#f3ede2_100%)] text-stone-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col px-6 pb-16 pt-8 sm:px-8 lg:px-10">
        <header className="mb-10 flex items-center justify-between rounded-full border border-amber-900/10 bg-white/75 px-4 py-3 shadow-sm backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-800">
              Nahr el-Dirayah
            </p>
          </div>
          <nav className="hidden gap-6 text-sm text-stone-700 md:flex">
            <a href="#explore" className="hover:text-amber-900">
              Explore
            </a>
            <a href="#poem" className="hover:text-amber-900">
              Featured poem
            </a>
            <a href="#method" className="hover:text-amber-900">
              How it works
            </a>
          </nav>
        </header>

        <section className="grid items-center gap-8 rounded-[32px] border border-amber-950/10 bg-white/80 p-6 shadow-[0_24px_80px_-50px_rgba(120,53,15,0.55)] backdrop-blur sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <div>
            <span className="mb-4 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-900">
              Arabic Poem Guide
            </span>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl">
              Understand the beauty of Arabic poetry, one line at a time.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-stone-700">
              A modern place to read Arabic verses, uncover their meaning, and discover the emotions, symbols, and culture hidden inside each stanza.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#poem"
                className="rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-900"
              >
                Read a sample explanation
              </a>
              <a
                href="#method"
                className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-800 transition hover:border-amber-700 hover:text-amber-900"
              >
                See how we explain
              </a>
            </div>
          </div>

          <div className="rounded-[28px] bg-stone-950 p-6 text-stone-50">
            <div className="mb-4 flex items-center justify-between text-sm text-stone-300">
              <span>Today’s focus</span>
              <span>Classical imagery</span>
            </div>
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-right text-2xl leading-loose text-amber-200">
                أَسِرُّ وَمَا فِي القَلْبِ يَكْتُمُهُ
              </p>
              <p className="mt-4 text-sm leading-7 text-stone-300">
                “A hidden ache travels silently through the heart, waiting for the right verse to carry it into language.”
              </p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Poems</p>
                <p className="mt-2 text-2xl font-semibold">128+</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Explanations</p>
                <p className="mt-2 text-2xl font-semibold">Daily</p>
              </div>
            </div>
          </div>
        </section>

        <section id="explore" className="mt-10 grid gap-4 md:grid-cols-3">
          {explainers.map((item) => (
            <article
              key={item.title}
              className="rounded-[24px] border border-amber-900/10 bg-white/85 p-5 shadow-sm"
            >
              <div className="mb-3 h-10 w-10 rounded-full bg-amber-100" />
              <h2 className="text-lg font-semibold text-stone-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-7 text-stone-700">{item.text}</p>
            </article>
          ))}
        </section>

        <section id="poem" className="mt-10 grid gap-6 rounded-[32px] bg-stone-950 p-6 text-stone-50 shadow-[0_30px_80px_-56px_rgba(0,0,0,0.85)] lg:grid-cols-[1fr_1fr] lg:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
              Featured verse
            </p>
            <h2 className="mt-3 text-2xl font-semibold">{featuredPoem.title}</h2>
            <p className="mt-5 text-right text-2xl leading-[2.4] text-amber-200">
              {featuredPoem.arabic}
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                Meaning
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-200">{featuredPoem.meaning}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                Imagery
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-200">{featuredPoem.imagery}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                Theme
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-200">{featuredPoem.theme}</p>
            </div>
          </div>
        </section>

        <section id="method" className="mt-10 rounded-[32px] border border-amber-900/10 bg-white/85 p-6 shadow-sm lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-800">
            How it works
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step} className="rounded-[22px] bg-stone-50 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-900">
                  {index + 1}
                </div>
                <p className="text-sm leading-7 text-stone-700">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-[32px] bg-amber-100/70 p-6 text-center lg:p-8">
          <h2 className="text-3xl font-semibold text-stone-950">Make Arabic poetry feel close and clear.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-stone-700">
            This first design is built around a warm editorial experience: elegant typography, a strong featured poem, and clear explanation blocks that invite readers in.
          </p>
        </section>
      </main>
    </div>
  );
}
