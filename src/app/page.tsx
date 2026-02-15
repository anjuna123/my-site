export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-cyan-400/30 selection:text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Header />

        <Hero />

        <Events />

        <HowItWorks />

        <Gallery />

        <Contact />

        <Footer />
      </div>
    </main>
  );
}

/* ---------------- HEADER ---------------- */

function Header() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="grid h-9 w-9 place-items-center rounded-2xl border border-zinc-800 bg-zinc-900/60 shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_0_40px_rgba(34,211,238,0.12)]"
        >
          <span className="text-lg">✦</span>
        </div>
        <div className="text-lg font-semibold tracking-tight">
          NightCrawl
          <span className="ml-2 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/60 px-2 py-0.5 text-[11px] font-medium text-zinc-300">
            Y2K vibes
          </span>
        </div>
      </div>

      <nav className="hidden gap-6 text-sm text-zinc-300 sm:flex">
        <a href="#events" className="hover:text-cyan-300">
          Events
        </a>
        <a href="#how" className="hover:text-lime-300">
          How it works
        </a>
        <a href="#gallery" className="hover:text-amber-300">
          Gallery
        </a>
        <a href="#contact" className="hover:text-sky-300">
          Book
        </a>
      </nav>
    </header>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section className="relative mt-16 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-12">
      {/* neon glow blobs */}
      <div className="pointer-events-none absolute -top-28 left-[-4rem] h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-[-4rem] h-64 w-64 rounded-full bg-lime-500/16 blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-10 h-44 w-44 rounded-full bg-amber-500/12 blur-3xl" />

      <div className="relative">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/40 px-3 py-1 text-xs text-zinc-300">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
          Urban nights • new mates • drink deals
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          The {" "}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-lime-300 bg-clip-text text-transparent">
            coolest
          </span>{" "}
          pub crawls in the city.
        </h1>

        <p className="mt-6 max-w-2xl text-zinc-300">
          For backpackers + young locals who want a chaotic-good night out: friendly hosts,
          bar games, line skips, and a big finish.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#events"
            className="group relative inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-zinc-950"
          >
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-lime-400 opacity-95 transition group-hover:opacity-100" />
            <span className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-lime-400 blur opacity-40 transition group-hover:opacity-60" />
            <span className="relative">See upcoming crawls</span>
          </a>

          <a
            href="#contact"
            className="rounded-2xl border border-zinc-700 bg-zinc-950/30 px-5 py-3 text-sm text-zinc-100 transition hover:border-cyan-400/40 hover:bg-cyan-500/10"
          >
            Private booking
          </a>

          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> 4+ venues
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400" /> deals
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> club entry
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- EVENTS ---------------- */

function Events() {
  return (
    <section id="events" className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Upcoming pub crawls</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Trendy routes, neon wristbands, and a host that keeps the energy up.
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-zinc-800 bg-zinc-900/40 p-1 text-xs text-zinc-300">
          <span className="rounded-xl bg-zinc-950/40 px-3 py-2">This week</span>
          <span className="px-3 py-2 text-zinc-500">Next week</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <EventCard
          title="Friday Neon Crawl"
          date="Every Friday • 8:00pm"
          price="$25"
          desc="4 bars, games, deals, free club entry."
          accent="cyan"
        />
        <EventCard
          title="Saturday Party Route"
          date="Every Saturday • 7:30pm"
          price="$30"
          desc="VIP line skip + hype host + big finish."
          accent="lime"
        />
        <EventCard
          title="Backpacker Meet-Up"
          date="Wednesdays • 8:00pm"
          price="$20"
          desc="Perfect solo travellers — make mates fast."
          accent="amber"
        />
      </div>
    </section>
  );
}

function EventCard({
  title,
  date,
  price,
  desc,
  accent,
}: {
  title: string;
  date: string;
  price: string;
  desc: string;
  accent: "cyan" | "lime" | "amber";
}) {
  const accentStyles =
    accent === "cyan"
      ? {
          chip: "bg-cyan-500/15 text-cyan-200 border-cyan-400/25",
          hover: "hover:border-cyan-400/35 hover:bg-cyan-500/5",
          glow: "shadow-[0_0_0_1px_rgba(34,211,238,0.10),0_0_40px_rgba(34,211,238,0.08)]",
          btn: "from-cyan-300 via-sky-300 to-cyan-200",
        }
      : accent === "lime"
      ? {
          chip: "bg-lime-500/15 text-lime-200 border-lime-400/25",
          hover: "hover:border-lime-400/35 hover:bg-lime-500/5",
          glow: "shadow-[0_0_0_1px_rgba(163,230,53,0.10),0_0_40px_rgba(163,230,53,0.08)]",
          btn: "from-lime-300 via-emerald-300 to-sky-300",
        }
      : {
          chip: "bg-amber-500/15 text-amber-200 border-amber-400/25",
          hover: "hover:border-amber-400/35 hover:bg-amber-500/5",
          glow: "shadow-[0_0_0_1px_rgba(251,191,36,0.10),0_0_40px_rgba(251,191,36,0.08)]",
          btn: "from-amber-300 via-orange-300 to-lime-300",
        };

  return (
    <div
      className={[
        "rounded-3xl border border-zinc-800 bg-zinc-900/60 p-5 transition",
        accentStyles.hover,
        accentStyles.glow,
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-zinc-400">{date}</p>
        </div>
        <span className={["rounded-full border px-2 py-1 text-xs", accentStyles.chip].join(" ")}>
          {price}
        </span>
      </div>

      <p className="mt-3 text-sm text-zinc-300">{desc}</p>

      <button
        className={[
          "mt-4 w-full rounded-2xl px-4 py-2.5 text-sm font-semibold text-zinc-950",
          "bg-gradient-to-r",
          accentStyles.btn,
          "shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:opacity-95",
        ].join(" ")}
        type="button"
      >
        Book spot
      </button>

      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-zinc-400">
        <span className="rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
          wristband
        </span>
        <span className="rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
          host
        </span>
        <span className="rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
          deals
        </span>
      </div>
    </div>
  );
}

/* ---------------- HOW IT WORKS ---------------- */

function HowItWorks() {
  return (
    <section id="how" className="mt-24">
      <h2 className="text-2xl font-semibold">How it works</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Step
          num="1"
          title="Meet the crew"
          desc="Start at our partner bar, grab your wristband, say hi."
          accent="cyan"
        />
        <Step
          num="2"
          title="Hop venues"
          desc="Games + deals at each stop (and no awkward vibes)."
          accent="lime"
        />
        <Step
          num="3"
          title="Big finish"
          desc="Skip the line + enter the final club together."
          accent="amber"
        />
      </div>
    </section>
  );
}

function Step({
  num,
  title,
  desc,
  accent,
}: {
  num: string;
  title: string;
  desc: string;
  accent: "cyan" | "lime" | "amber";
}) {
  const accentNum =
    accent === "cyan"
      ? "text-cyan-300/30"
      : accent === "lime"
      ? "text-lime-300/30"
      : "text-amber-300/30";

  const accentHover =
    accent === "cyan"
      ? "hover:border-cyan-400/30 hover:bg-cyan-500/5"
      : accent === "lime"
      ? "hover:border-lime-400/30 hover:bg-lime-500/5"
      : "hover:border-amber-400/30 hover:bg-amber-500/5";

  return (
    <div
      className={[
        "rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 transition",
        accentHover,
      ].join(" ")}
    >
      <div className={["text-4xl font-extrabold", accentNum].join(" ")}>{num}</div>
      <h3 className="mt-2 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{desc}</p>

      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-lime-400 opacity-60" />
    </div>
  );
}

/* ---------------- GALLERY ---------------- */

function Gallery() {
  const tiles = [
    "from-cyan-400/25 to-zinc-900/0",
    "from-lime-400/25 to-zinc-900/0",
    "from-amber-400/25 to-zinc-900/0",
    "from-sky-400/25 to-zinc-900/0",
    "from-emerald-400/25 to-zinc-900/0",
    "from-cyan-400/20 to-zinc-900/0",
    "from-lime-400/20 to-zinc-900/0",
    "from-amber-400/20 to-zinc-900/0",
  ];

  return (
    <section id="gallery" className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">The vibe</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Swap these tiles for real photos when you’re ready.
          </p>
        </div>

        <div className="text-xs text-zinc-500">
          Tip: later we’ll make this a real gallery + Instagram feed.
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((g, i) => (
          <div
            key={i}
            className={[
              "group relative aspect-square overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40",
              "shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition hover:border-cyan-300/25",
            ].join(" ")}
          >
            <div className={["absolute inset-0 bg-gradient-to-br", g].join(" ")} />
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute -top-10 -left-10 h-28 w-28 rounded-full bg-cyan-500/25 blur-2xl" />
              <div className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-lime-500/20 blur-2xl" />
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-300">
              <span className="rounded-full border border-zinc-800 bg-zinc-950/30 px-2 py-1">
                photo {i + 1}
              </span>
              <span className="text-zinc-500">✦</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

function Contact() {
  return (
    <section id="contact" className="mt-24">
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-10">
        <h2 className="text-2xl font-semibold">Book a private crawl</h2>
        <p className="mt-3 max-w-xl text-zinc-300">
          Birthdays, uni groups, work parties, travel groups. Tell us your date + group size
          and we’ll build a route.
        </p>

        <form className="mt-6 grid max-w-xl gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input placeholder="Name" />
            <Input placeholder="Email" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input placeholder="Date" />
            <Input placeholder="Group size" />
          </div>
          <Textarea placeholder="Notes (music vibe, budget, any must-visit bars…)" rows={4} />

          <button
            className="group relative mt-2 inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-zinc-950"
            type="button"
          >
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-300 via-cyan-300 to-lime-300 opacity-95 transition group-hover:opacity-100" />
            <span className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-amber-300 via-cyan-300 to-lime-300 blur opacity-35 transition group-hover:opacity-55" />
            <span className="relative">Request booking</span>
          </button>

          <p className="mt-2 text-xs text-zinc-500">
            (Next step we can make this form actually send emails + add Stripe tickets.)
          </p>
        </form>
      </div>
    </section>
  );
}

function Input({ placeholder }: { placeholder: string }) {
  return (
    <input
      placeholder={placeholder}
      className="rounded-2xl border border-zinc-700 bg-zinc-950/30 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-cyan-300/40 focus:bg-zinc-950/50"
    />
  );
}

function Textarea({ placeholder, rows }: { placeholder: string; rows: number }) {
  return (
    <textarea
      placeholder={placeholder}
      rows={rows}
      className="rounded-2xl border border-zinc-700 bg-zinc-950/30 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-lime-300/40 focus:bg-zinc-950/50"
    />
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-800 pt-8 text-sm text-zinc-500">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} NightCrawl. All rights reserved.</span>
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400 shadow-[0_0_16px_rgba(163,230,53,0.8)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.8)]" />
        </span>
      </div>
    </footer>
  );
}
