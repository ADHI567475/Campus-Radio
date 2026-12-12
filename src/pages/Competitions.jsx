
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Mic2,
  Music2,
  Palette,
  PenLine,
  Drama,
  Lightbulb,
  ShieldCheck,
  Trophy,
  Users,
  Sparkles,
  Eye,
  ChevronDown,
  Star,
  Mail,
  MessageCircle,
} from "lucide-react";

const CONTACT_EMAIL = "campusradiosupport@gmail.com";

const categories = [
  {
    number: "01",
    title: "The Voice",
    subtitle: "Let them hear you.",
    description:
      "Singing, rap, beatboxing, mimicry, voice acting and other vocal talents.",
    icon: Mic2,
    color: "from-purple-500/20 to-fuchsia-500/5",
    accent: "text-purple-300",
  },
  {
    number: "02",
    title: "The Movement",
    subtitle: "Express without words.",
    description:
      "Solo dance, choreography and creative movement.",
    icon: Music2,
    color: "from-pink-500/20 to-rose-500/5",
    accent: "text-pink-300",
  },
  {
    number: "03",
    title: "The Creator",
    subtitle: "Make imagination visible.",
    description:
      "Drawing, painting, photography, graphic design, video editing and digital art.",
    icon: Palette,
    color: "from-blue-500/20 to-cyan-500/5",
    accent: "text-blue-300",
  },
  {
    number: "04",
    title: "The Writer",
    subtitle: "Words have power.",
    description:
      "Poetry, short stories, creative writing, spoken word and original expressions.",
    icon: PenLine,
    color: "from-amber-500/20 to-orange-500/5",
    accent: "text-amber-300",
  },
  {
    number: "05",
    title: "The Performer",
    subtitle: "Own the moment.",
    description:
      "Acting, comedy, magic, mimicry and other forms of performance.",
    icon: Drama,
    color: "from-emerald-500/20 to-teal-500/5",
    accent: "text-emerald-300",
  },
  {
    number: "06",
    title: "The Innovator",
    subtitle: "Think beyond ordinary.",
    description:
      "Inventions, creative experiments, unique skills and original demonstrations.",
    icon: Lightbulb,
    color: "from-indigo-500/20 to-violet-500/5",
    accent: "text-indigo-300",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter your category",
    description:
      "Choose the category that best represents your talent.",
  },
  {
    number: "02",
    title: "Share your talent",
    description:
      "Submit your original work or performance when submissions open.",
  },
  {
    number: "03",
    title: "Get discovered",
    description:
      "Approved entries will be presented using contestant IDs.",
  },
  {
    number: "04",
    title: "Take the spotlight",
    description:
      "Finalists compete within their own categories for recognition.",
  },
];

const faqs = [
  {
    question: "Who can participate?",
    answer:
      "Pulse – Hidden Talent is exclusively open to students of RGUKT Nuzvid. Participation is individual, and each student may submit only one entry in one category.",
  },
  {
    question: "Will my identity be revealed?",
    answer:
      "Public entries will use contestant IDs instead of names. Your registration details will be kept private and accessible only to authorized organizers. Remember that your face, voice or surroundings in submitted media may still reveal your identity.",
  },
  {
    question: "Is there an entry fee?",
    answer:
      "There is no entry fee planned for this initiative. Registration details will be confirmed in the official announcement.",
  },
  {
    question: "How will winners be selected?",
    answer:
      "Each category will have its own judging process. The judging criteria, voting method and final rules will be published before the competition begins.",
  },
  {
    question: "When does registration begin?",
    answer:
      "Registration dates and submission instructions will be announced through Pulse FM's official channels.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-violet-400">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function ContactSection() {
  const subject = encodeURIComponent(
    "Pulse - Hidden Talent Enquiry"
  );

  const body = encodeURIComponent(
    "Hello Pulse FM Team,\n\nI have a query regarding Pulse - Hidden Talent.\n\nMy question:\n\n"
  );

  const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  return (
    <section className="px-6 pb-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/60 via-zinc-900 to-zinc-950 p-8 sm:p-12">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-violet-400/20 bg-violet-500/10 p-3">
              <MessageCircle className="h-7 w-7 text-violet-300" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-violet-300">
              We're here to help
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have questions?
              <br />
              Let's talk.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
              Need clarification about categories, eligibility,
              submissions or competition rules? Reach out to the
              Pulse FM team. We're happy to help.
            </p>

            <a
              href={mailtoLink}
              className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
            >
              <Mail className="h-5 w-5" />
              {CONTACT_EMAIL}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative">
            <a
              href={mailtoLink}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-violet-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-violet-500"
            >
              <Mail className="h-4 w-4" />
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </a>

            <p className="mt-4 text-center text-xs text-zinc-500">
              Contact the Pulse FM Team
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Competitions() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen overflow-hidden bg-zinc-950 text-white">

      {/* HERO */}
      <section className="relative flex min-h-[720px] items-center px-6 pb-24 pt-32 sm:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-violet-700/20 blur-[130px]" />
          <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-fuchsia-700/10 blur-[130px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_65%)]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* LEFT HERO CONTENT */}
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-violet-300" />
              <span className="text-xs font-semibold tracking-wide text-violet-200">
                A PULSE FM ORIGINAL INITIATIVE
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400">
              Not everyone knows your name.
            </p>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
              HIDDEN
              <span className="mt-2 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                TALENT.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-300">
              You have a talent. Maybe the world just hasn't seen it yet.
              This is your chance to step forward, express yourself and
              let your skills do the talking.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/competitions/submit")}
                className="inline-flex items-center gap-3 rounded-xl bg-violet-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-violet-500"
              >
                Submit Your Talent
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-4 text-sm font-semibold text-zinc-300 transition hover:border-violet-400/50 hover:text-white"
              >
                How it works
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-zinc-400">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-violet-400" />
                Anonymous public entries
              </span>

              <span className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-violet-400" />
                Separate category winners
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-violet-600/30 to-fuchsia-600/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-zinc-900 via-[#171126] to-zinc-950 p-8 shadow-2xl sm:p-12">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

              <div className="relative">
                <div className="mb-16 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.3em] text-zinc-400">
                    PULSE / 001
                  </span>
                  <Sparkles className="h-5 w-5 text-violet-300" />
                </div>

                <div className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-full border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/5">
                  <div className="absolute inset-5 rounded-full border border-violet-400/20" />
                  <div className="absolute inset-10 rounded-full border border-violet-400/20" />

                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-[0_0_80px_rgba(139,92,246,0.4)]">
                    <Eye className="h-14 w-14 text-white" />
                  </div>
                </div>

                <div className="mt-12 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-300">
                    Your moment awaits
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-tight">
                    BE UNSEEN.
                    <br />
                    BE UNFORGETTABLE.
                  </h3>

                  <p className="mt-4 text-sm text-zinc-500">
                    Your talent deserves the spotlight.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-zinc-900/95 p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-500/15 p-3">
                  <Star className="h-5 w-5 text-violet-300" />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    One stage.
                  </p>
                  <p className="text-xs text-zinc-400">
                    Six ways to shine.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="scroll-mt-24 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Find your spotlight"
            title="Six categories. Infinite possibilities."
            description="Whatever your talent may be, there is a place for it here. Choose your space and show us what makes you different."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.number}
                  className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br ${category.color} p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-zinc-500">
                      CATEGORY / {category.number}
                    </span>

                    <Icon className={`h-7 w-7 ${category.accent}`} />
                  </div>

                  <h3 className="mt-12 text-2xl font-bold tracking-tight text-white">
                    {category.title}
                  </h3>

                  <p className={`mt-2 text-sm font-semibold ${category.accent}`}>
                    {category.subtitle}
                  </p>

                  <p className="mt-4 min-h-[72px] text-sm leading-6 text-zinc-400">
                    {category.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-zinc-300 transition group-hover:text-violet-300">
                    Your category awaits
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-white/[0.06] bg-zinc-900/40 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The journey"
            title="Your talent. Four steps."
            description="A simple journey from discovering your category to getting your moment in the spotlight."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <p className="text-5xl font-black tracking-tighter text-violet-500/30">
                  {step.number}
                </p>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANONYMITY */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/60 via-zinc-900 to-zinc-950 p-8 sm:p-12">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-5 inline-flex rounded-full bg-violet-400/10 p-3">
                <ShieldCheck className="h-7 w-7 text-violet-300" />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-violet-300">
                Beyond identity
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let your talent speak.
                <br />
                Not your name.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
                Your public contestant profile will use a unique ID rather
                than your name. Registration information will be handled
                privately by authorized organizers. You decide what you
                share in your performance, but remember that faces, voices
                and backgrounds can reveal identity.
              </p>
            </div>

            <div className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10">
              <Users className="h-9 w-9 text-violet-300" />

              <span className="mt-3 text-xs font-bold tracking-widest text-violet-200">
                CONTESTANT
              </span>

              <span className="mt-1 text-xl font-black text-white">
                #001
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* JUDGING */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Fair play"
            title="Every talent gets its own stage."
            description="A singer shouldn't be judged against a dancer. Each category will have its own evaluation process and finalists."
          />

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <Trophy className="h-7 w-7 text-violet-300" />

              <h3 className="mt-5 font-bold text-white">
                Category-based judging
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Entries will be evaluated against criteria relevant to
                their own talent category.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <Users className="h-7 w-7 text-violet-300" />

              <h3 className="mt-5 font-bold text-white">
                Independent evaluation
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                The judging and finalist selection process will be
                explained transparently before the competition.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <Star className="h-7 w-7 text-violet-300" />

              <h3 className="mt-5 font-bold text-white">
                Recognition
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Each category will have its own results and recognition.
                Detailed rules will be announced in advance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REGISTRATION CTA */}
      <section className="px-6 pb-28">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-950 via-[#261344] to-fuchsia-950 px-7 py-16 text-center sm:px-12">
          <div className="absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />

          <div className="relative">
            <Sparkles className="mx-auto h-9 w-9 text-violet-300" />

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-violet-300">
              Something is taking shape
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
              The spotlight is waiting.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-300">
              Ready to show what you've got? Take the first step and
              tell us about your talent.
            </p>

            <button
              onClick={() => navigate("/competitions/submit")}
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-violet-950 transition hover:bg-violet-100"
            >
              Submit Your Talent
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/[0.06] bg-zinc-900/30 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Need to know"
            title="Questions, answered."
            description="A few things you should know before joining the competition."
          />

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white">
                  {faq.question}

                  <ChevronDown className="h-4 w-4 shrink-0 text-violet-300 transition group-open:rotate-180" />
                </summary>

                <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm leading-7 text-zinc-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT THE PULSE FM TEAM */}
      <ContactSection />

      {/* FOOTER NOTE */}
      <div className="border-t border-white/[0.06] px-6 py-8 text-center">
        <p className="text-xs text-zinc-500">
          PULSE FM · HIDDEN TALENT · An independent campus initiative
        </p>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-3 inline-block text-xs text-violet-400 transition hover:text-violet-300"
        >
          Contact: {CONTACT_EMAIL}
        </a>
      </div>

    </main>
  );
}
