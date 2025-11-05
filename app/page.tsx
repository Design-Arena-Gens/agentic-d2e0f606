"use client";
import { motion } from "framer-motion";

const microWins = [
  {
    title: "Day 0-1: Hyper Clarity Sprint",
    bullets: [
      "Google Trends + Exploding Topics pe 3 rising pain points track karo (proof of money)",
      "Reddit / Twitter search se dekh kya log emergency mein solve karwana chahte hain",
      "Ek Airtable sheet banao: column = Problem, Proof, $ Value, DIY Score"
    ],
    outcome: "Top 1 problem pick karo jisme logon ko instant relief chahiye."
  },
  {
    title: "Day 2-4: Problem-Solver Asset",
    bullets: [
      "Canva + ChatGPT se crisp 5-page action guide (no fluff) create karo",
      "Guide ke andar trackable checklist + quick win template daalo",
      "Loom free account se 10 min ka walkthrough video record karo (face optional, voice human)"
    ],
    outcome: "Ek 'Done-For-You Lite' asset ready jo log $29-49 deke khareed sake."
  },
  {
    title: "Day 5-10: No-Audience Distribution",
    bullets: [
      "Z2U / Fiverr pe '24 hr solution kit' ke naam se gig banao (SEO keywords ke saath)",
      "Relevant Discord servers ke #help channel me value snippet drop karo + DM CTA",
      "IndieHackers / Facebook micro groups me pain-specific answer + checkout link share karo"
    ],
    outcome: "First 15-20 trust pings generate; 3-5 warm leads close karo."
  },
  {
    title: "Day 11-20: Micro-Consulting Engine",
    bullets: [
      "Cal.com free slots set karo (30 min) — 'Quick Fix Sprint Call' packaging",
      "Every buyer ko upsell: $149 personalised fix (WhatsApp async support + Notion doc)",
      "Bina skill? Google Bard + YouTube + existing SOP templates use karke execution karo"
    ],
    outcome: "5 sales x $149 = $745. Time-for-cash machine build."
  },
  {
    title: "Day 21-30: Scale To $1k+",
    bullets: [
      "Customer results screenshot + anonymised case study landing page",
      "Product Hunt upcoming + Gumroad bundle launch (guide + call + bonus swipe file)",
      "Affiliate angle: previous buyers ko 30% commission code deke referrals unlock karo"
    ],
    outcome: "$1,120 target: 10 product sales + 4 consults + 2 referral wins."
  }
];

const monetizationStacks = [
  {
    label: "Instant Relief Kits",
    value: "$29 - $49",
    copy:
      "Ready-made playbooks + templates. People buy speed. Koi skill nahi? Curate + simplify karo."
  },
  {
    label: "Express Consult Calls",
    value: "$119 - $179",
    copy:
      "30 min rapid-fire zoom. Pre-call form se inputs lo, call pe structured answers + Notion doc deliver."
  },
  {
    label: "Done-With-You Sprint",
    value: "$249 - $399",
    copy:
      "48 hour async sprint. Loom updates + shared tracker. Internet pe har solution ka SOP already hai."
  }
];

const proofMoves = [
  {
    title: "Signal Hijack",
    detail:
      "Quora, Reddit, Product forums pe top problems ka answer drop karo. CTA = DM karo 'Fix'. Zero followers needed."
  },
  {
    title: "Borrowed Trust",
    detail:
      "Influencer ko cold pitch: \"Main aapke audience ke liye quick fix guide bana raha hoon, aapko 50% revenue\"."
  },
  {
    title: "Outcome Loop",
    detail:
      "Har customer se Loom testimonial mangwao. 3 video proofs = conversion rocket."
  }
];

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 sm:px-10">
      <section className="glass relative overflow-hidden rounded-3xl border border-white/10 p-10 sm:p-16 shadow-glow">
        <div className="absolute inset-0 bg-mesh-gradient opacity-30" />
        <div className="relative z-10 flex flex-col gap-8">
          <span className="pill w-max">Zero To $1k Challenge</span>
          <h1 className="section-title max-w-4xl">
            <span className="gradient-text">Hustle Script:</span> 30 Din mein
            Online $1,000. No Skill. No Followers. Sirf Execution.
          </h1>
          <p className="section-subtitle max-w-3xl text-lg">
            99.999999% log scroll karte rahenge. Ye blueprint un rare action
            machines ke liye hai jo zero se bhi niche feel karte hain but still
            ready to print cash. Hinglish mein crisp, tactical, aur raw hacks.
          </p>
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="glass w-full rounded-2xl p-6 sm:w-1/2">
              <p className="text-sm uppercase tracking-[0.36em] text-secondary">
                Non-Negotiables
              </p>
              <ul className="mt-4 space-y-3 text-sm text-soft/80">
                <li>• 4 ghante daily deep work (Netflix bandh, phone flight mode)</li>
                <li>• 1 keeda problem jo log instant solve chahte hain</li>
                <li>• Value deliver first, payment follow</li>
                <li>• Copy-paste free, voice authentic Hinglish</li>
              </ul>
            </div>
            <div className="glass w-full rounded-2xl p-6 sm:w-1/2">
              <p className="text-sm uppercase tracking-[0.36em] text-accent">
                Core Stack (Free Tools)
              </p>
              <ul className="mt-4 space-y-3 text-sm text-soft/80">
                <li>• ChatGPT / Claude = research + scripting</li>
                <li>• Canva + Notion = deliverables</li>
                <li>• Gumroad + LemonSqueezy free tier = payments</li>
                <li>• Cal.com + WhatsApp = client handling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h2 className="section-title">30 Din Ka Laser Roadmap</h2>
          <p className="section-subtitle">
            Har bucket ke baad micro-proof collect karo. Aim hai trust build karna
            bina personal brand ke. Data + speed se jeeto.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {microWins.map((step) => (
            <motion.article
              key={step.title}
              className="glass rounded-3xl border border-white/10 p-8 shadow-glow"
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
            >
              <h3 className="font-display text-xl text-white">{step.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-soft/90">
                {step.bullets.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-secondary/30 bg-secondary/10 px-4 py-3 text-xs uppercase tracking-[0.26em] text-secondary">
                Outcome: {step.outcome}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl border border-white/10 p-10 shadow-glow">
        <div className="flex flex-col gap-4">
          <h2 className="section-title">Revenue Stack Breakdown</h2>
          <p className="section-subtitle">
            Low-ticket + speed = trust. Fir trust ko higher ticket sprint me flip karo.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {monetizationStacks.map((offer) => (
            <div
              key={offer.label}
              className="glass flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.42em] text-white/60">
                  Offer
                </p>
                <h3 className="mt-2 font-display text-2xl text-white">
                  {offer.label}
                </h3>
                <p className="mt-6 text-sm text-soft/80">{offer.copy}</p>
              </div>
              <p className="mt-10 text-right text-2xl font-semibold text-secondary">
                {offer.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="section-title">Proof Machine tactics</h2>
          <p className="section-subtitle">
            Internet randoms pe koi trust nahi karta. Outcome snapshots sab line pe
            laao warna conversion gir jayega.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {proofMoves.map((move) => (
            <motion.div
              key={move.title}
              className="glass rounded-3xl border border-white/10 p-6"
              whileHover={{ y: -6 }}
            >
              <h3 className="font-display text-lg text-white">{move.title}</h3>
              <p className="mt-4 text-sm text-soft/80">{move.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl border border-white/10 p-10 shadow-glow">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-4">
            <h2 className="section-title text-3xl sm:text-4xl">
              Mindset Rewire: 0 → 1 Rare Breed Protocol
            </h2>
            <ul className="space-y-3 text-sm text-soft/85">
              <li>• Scarcity se play: Har din 5 outreach minimum. Jab tak 30 No nahi milte, hall of fame nahi.</li>
              <li>• Copy-paste nahi — har reply me personalized loom / voice note.</li>
              <li>• Output &gt; Learning: har 48h me naya asset ship karo.</li>
              <li>• Daily scoreboard: Inputs (Outreach, Assets, Testimonials) track without fail.</li>
            </ul>
          </div>
          <div className="glass max-w-sm rounded-2xl border border-accent/40 bg-accent/10 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.36em] text-accent">
              Rule #1
            </p>
            <p className="mt-4 text-lg text-accent/90">
              \"Din khatam nahi hota jab tak kisi ek stranger ko measurable value nahi diya.\" Bas.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-glow">
        <div className="flex flex-col gap-6 md:flex-row md:justify-between md:gap-10">
          <div className="max-w-3xl space-y-4">
            <h2 className="section-title text-3xl sm:text-4xl">
              7 Daily Rituals To Stay Ruthless
            </h2>
            <ol className="space-y-3 text-sm text-soft/85">
              <li>1. Dawn Audit: 15 min journaling — kal ka kya outcome deliver kiya?</li>
              <li>2. 30 DM Challenge: Cold outreach templates tweak karo, 5 personalised loom bhejo.</li>
              <li>3. Knowledge Sniper: 1 micro-skill video consume, turant apply.</li>
              <li>4. Feedback Harvest: Har buyer se 3 questions — struggle, outcome, next desire.</li>
              <li>5. Offer Iteration: Daily Gumroad page me ek split-test change.</li>
              <li>6. Body Prime: 20 min walk ya skipping, kyunki stamina = consistency.</li>
              <li>7. Shutdown Stack: Trello/Notion par next day ke top 3 moves lock karo.</li>
            </ol>
          </div>
          <div className="glass h-max rounded-2xl border border-secondary/40 bg-secondary/10 p-6">
            <p className="text-xs uppercase tracking-[0.36em] text-secondary">
              Money Math
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink">
              <li>• 20 guide sales x $39 = $780</li>
              <li>• 3 sprint calls x $149 = $447</li>
              <li>• 1 referral close x $200 = $200</li>
              <li className="border-t border-white/20 pt-3 text-base font-semibold text-secondary">
                = $1,427 First Month Potential
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="glass rounded-3xl border border-white/10 p-10 text-center shadow-glow">
        <h2 className="section-title text-3xl sm:text-4xl">
          Last Warning For Procrastinators
        </h2>
        <p className="mt-6 text-base text-soft/80">
          Ye guide consume karne se paise nahi aayenge. Execution ke bina ye bhi
          ek aur saved bookmark ban jayega. 30 din ke liye blind faith se karo,
          phir decide karo kaam karta hai ya nahi.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            className="glass inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/60"
            href="https://cal.com"
            target="_blank"
            rel="noreferrer"
          >
            Book Quick Fix Sprint
          </a>
          <a
            className="glass inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/20"
            href="https://gumroad.com"
            target="_blank"
            rel="noreferrer"
          >
            Download Toolkit Template
          </a>
        </div>
      </section>
    </main>
  );
}
