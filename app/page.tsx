import Link from "next/link";
import { projects } from "./projects/data";

const services = [
  "PLC Programming",
  "SCADA / HMI Development",
  "System Integration",
  "Industrial Automation",
  "Troubleshooting & Optimization",
  "Commissioning & Support",
];

const industries = [
  "Manufacturing",
  "Food & Beverage",
  "Packaging",
  "Energy",
  "Water & Utilities",
  "Custom Industrial Solutions",
];

const strengths = [
  {
    title: "Reliable Engineering",
    text: "Stable, production-ready control systems designed for long-term performance.",
  },
  {
    title: "Fast Delivery",
    text: "Efficient commissioning, debugging, and startup support for industrial projects.",
  },
  {
    title: "Scalable Solutions",
    text: "Automation architectures that grow with your plant, line, or process.",
  },
  {
    title: "Industry Flexibility",
    text: "Built for multiple sectors — not limited to one application or industry.",
  },
];

function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-cyan-300">{eyebrow}</div>
      <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white lg:text-4xl">{title}</h2>
      {text ? <p className="mt-4 max-w-4xl text-sm sm:text-base text-slate-400 leading-7 sm:leading-8">{text}</p> : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <a
        href="https://wa.me/40721444138"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500 px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-2xl shadow-emerald-500/30 transition hover:scale-105"
      >
        <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/20 text-sm">✆</span>
        WhatsApp
      </a>

      <section className="relative overflow-hidden border-b border-cyan-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 left-1/2 h-56 w-56 sm:h-72 sm:w-72 -translate-x-1/2 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute bottom-0 left-8 sm:left-16 h-40 w-40 sm:h-56 sm:w-56 rounded-full bg-blue-500 blur-3xl" />
          <div className="absolute right-6 top-6 sm:right-10 sm:top-10 h-28 w-28 sm:h-40 sm:w-40 rounded-full bg-sky-300 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:px-5 sm:py-4 backdrop-blur">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="group/logo flex items-center justify-center rounded-2xl border border-cyan-300/25 bg-slate-950/80 px-3 py-2 sm:px-4 sm:py-3 shadow-[0_0_45px_rgba(34,211,238,0.22)] transition-all duration-300 md:hover:shadow-[0_0_60px_rgba(34,211,238,0.28)] md:hover:border-cyan-200/40">
                <img src="/logo.svg" alt="A.Sy.B logo" className="h-20 w-auto sm:h-28 md:h-32 object-contain drop-shadow-[0_0_24px_rgba(34,211,238,0.32)] transition-transform duration-300 motion-reduce:transition-none md:group-hover/logo:scale-[1.03] md:group-hover/logo:-translate-y-0.5" />
              </div>
              <div className="min-w-0 hidden lg:block">
                <div className="text-xl sm:text-2xl font-black tracking-[0.18em] sm:tracking-[0.25em] text-white">A.Sy.B</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-cyan-300">PLC Programming & Industrial Solutions</div>
              </div>
            </div>
            <div className="hidden gap-6 text-sm text-slate-300 md:flex">
              <a href="#services">Services</a>
              <a href="#industries">Industries</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:grid-cols-2 lg:px-10 lg:pb-28 lg:pt-16">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 sm:px-4 text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.25em] text-cyan-200">
              PLC Programming • Industrial Automation • System Integration
            </div>
            <h1 className="max-w-4xl text-3xl sm:text-5xl font-black leading-tight tracking-tight text-white lg:text-7xl">
              Advanced Automation Systems for Every Industry
            </h1>
            <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-300">
              A.Sy.B delivers modern PLC programming, SCADA/HMI development, and control system integration with a high-tech, reliable, and industry-neutral approach.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <a href="#contact" className="rounded-2xl border border-cyan-300/40 bg-cyan-400/20 px-5 py-3 text-center text-sm font-semibold text-cyan-100 shadow-2xl shadow-cyan-500/20">
                Request a Consultation
              </a>
              <a href="#services" className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-center text-sm font-semibold text-white">
                View Services
              </a>
            </div>

            <div className="group/heroLogo mt-8 sm:mt-10 rounded-[1.75rem] border border-cyan-300/20 bg-slate-950/50 p-3 sm:p-4 shadow-[0_0_45px_rgba(34,211,238,0.12)] backdrop-blur transition-all duration-300 md:hover:shadow-[0_0_65px_rgba(34,211,238,0.18)] md:hover:border-cyan-200/35">
              <img
                src="/logo.svg"
                alt="A.Sy.B Automation Systems logo"
                className="w-full max-w-4xl object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.30)] transition-transform duration-300 motion-reduce:transition-none md:group-hover/heroLogo:scale-[1.02] md:group-hover/heroLogo:-translate-y-0.5"
              />
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[1.5rem] sm:rounded-[2rem] border border-cyan-400/20 bg-white/5 p-4 sm:p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-cyan-300">System Status</div>
                  <div className="mt-1 text-xl sm:text-2xl font-bold text-white">Control Dashboard</div>
                </div>
                <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] sm:text-xs text-emerald-300">Online</div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                  <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-slate-400">PLC Core</div>
                  <div className="mt-3 text-2xl sm:text-3xl font-bold text-white">99.9%</div>
                  <div className="mt-1 text-sm text-slate-300">Stability & runtime reliability</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                  <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-slate-400">Commissioning</div>
                  <div className="mt-3 text-2xl sm:text-3xl font-bold text-white">Fast</div>
                  <div className="mt-1 text-sm text-slate-300">Efficient startup & support</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 md:col-span-2">
                  <div className="mb-3 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-slate-400">Automation Network</div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/70" />
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300" />
                    <div className="h-3 w-3 rounded-full bg-blue-400 shadow-lg shadow-blue-400/70" />
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300" />
                    <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/70" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs text-slate-300">
                    <div>PLC</div>
                    <div>SCADA</div>
                    <div>Field Systems</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <SectionTitle
          eyebrow="Services"
          title="Industrial Automation Capabilities"
          text="End-to-end engineering for control systems, process lines, and automation upgrades."
        />
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div key={service} className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 shadow-lg shadow-black/20">
              <div className="mb-4 h-10 w-10 rounded-xl border border-cyan-400/30 bg-cyan-400/10" />
              <h3 className="text-lg sm:text-xl font-semibold text-white">{service}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Professional, robust, and maintainable solutions tailored to industrial environments.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="industries" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <SectionTitle
            eyebrow="Industries"
            title="Flexible Solutions Across Multiple Sectors"
            text="A.Sy.B is positioned as a universal automation partner, bringing the same technical quality to production, utilities, packaging, and custom industrial projects."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry} className="rounded-[1.5rem] border border-cyan-400/15 bg-slate-900/80 p-5 text-white">
                <div className="text-lg font-semibold">{industry}</div>
                <div className="mt-2 text-sm text-slate-400">Reliable control and scalable automation support.</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <SectionTitle
          eyebrow="Case Studies"
          title="Premium Project Pages"
          text="Detailed project stories that show real work, technical capability, and business results."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] text-left transition hover:-translate-y-1 hover:border-cyan-400/30"
            >
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img src={project.heroImage} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full border border-cyan-300/30 bg-slate-950/60 px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-cyan-200">
                  {project.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{project.summary}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  View case study <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <SectionTitle eyebrow="Why A.Sy.B" title="Built for Performance and Trust" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {strengths.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-10">
        <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 via-blue-500/10 to-cyan-300/10 p-6 sm:p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div>
              <div className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-cyan-300">Contact</div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white lg:text-5xl">Ready to automate your next project?</h2>
              <p className="mt-5 max-w-2xl text-sm sm:text-base text-slate-300 leading-7 sm:leading-8">
                Let’s build reliable, smart, and scalable control solutions for your plant, machine, or production line.
              </p>
              <div className="mt-8 space-y-3 text-sm text-slate-300">
                <div><span className="font-semibold text-white">Email:</span> contact@asyb.ro</div>
                <div><span className="font-semibold text-white">Phone:</span> +40 721 444 138</div>
                <div><span className="font-semibold text-white">Web:</span> www.asyb.ro</div>
              </div>
            </div>

            <form
              action="https://formsubmit.co/contact@asyb.ro"
              method="POST"
              className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5 sm:p-6"
            >
              <input type="hidden" name="_subject" value="New message from ASyB website" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <div className="grid gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Name</label>
                  <input name="name" required className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Email</label>
                  <input type="email" name="email" required className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Company</label>
                  <input name="company" className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" placeholder="Company name" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Message</label>
                  <textarea rows={5} name="message" required className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" placeholder="Tell us about your automation project" />
                </div>
                <button className="rounded-2xl border border-cyan-300/40 bg-cyan-400/20 px-5 py-3 font-semibold text-cyan-100">
                  Send Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
