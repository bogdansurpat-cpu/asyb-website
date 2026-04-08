'use client';

import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectDetails } from "../data";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectDetails[params.slug];
  const [selectedImage, setSelectedImage] = useState(project?.gallery?.[0] ?? "");

  if (!project) return notFound();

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
          <div className="absolute left-6 top-8 sm:left-10 sm:top-12 h-36 w-36 sm:h-48 sm:w-48 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute bottom-0 right-6 sm:right-10 h-40 w-40 sm:h-56 sm:w-56 rounded-full bg-blue-500 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <div className="mb-6 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
            >
              ← Back to home
            </Link>
            <div className="group/projectLogo flex items-center justify-center rounded-2xl border border-cyan-300/25 bg-slate-950/80 px-3 py-2 shadow-[0_0_30px_rgba(34,211,238,0.16)] transition-all duration-300 md:hover:shadow-[0_0_45px_rgba(34,211,238,0.22)] md:hover:border-cyan-200/35">
              <img src="/logo.svg" alt="A.Sy.B logo" className="h-12 w-auto sm:h-14 md:h-16 object-contain drop-shadow-[0_0_20px_rgba(34,211,238,0.26)] transition-transform duration-300 motion-reduce:transition-none md:group-hover/projectLogo:scale-[1.03] md:group-hover/projectLogo:-translate-y-0.5" />
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-cyan-200">
                {project.category}
              </div>
              <h1 className="mt-5 text-3xl sm:text-4xl font-black leading-tight text-white lg:text-6xl">{project.title}</h1>
              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-300">{project.summary}</p>

              <div className="mt-8 grid gap-3 sm:gap-4 sm:grid-cols-2">
                {project.technologies.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 sm:p-4">
              <img src={selectedImage} alt={project.title} className="h-64 sm:h-[420px] w-full rounded-[1rem] sm:rounded-[1.5rem] object-cover" />
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {project.gallery.map((image) => (
                  <button key={image} onClick={() => setSelectedImage(image)} className="overflow-hidden rounded-xl border border-white/10">
                    <img src={image} alt="Project thumbnail" className="h-20 sm:h-24 w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-cyan-300">Challenge</div>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-7 sm:leading-8">{project.challenge}</p>
          </div>
          <div className="rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-cyan-300">Solution</div>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-7 sm:leading-8">{project.solution}</p>
          </div>
          <div className="rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-cyan-300">Results</div>
            <ul className="mt-4 space-y-3 text-sm sm:text-base text-slate-300">
              {project.results.map((item) => (
                <li key={item} className="flex gap-3"><span className="text-cyan-300">•</span><span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-10">
        <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 via-blue-500/10 to-cyan-300/10 p-6 sm:p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.35em] text-cyan-300">Next Step</div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white lg:text-5xl">Need a similar automation solution?</h2>
              <p className="mt-5 max-w-2xl text-sm sm:text-base text-slate-300 leading-7 sm:leading-8">
                A.Sy.B supports industrial projects with PLC programming, integration, startup, and system optimization.
              </p>
            </div>
            <Link href="/#contact" className="rounded-2xl border border-cyan-300/40 bg-cyan-400/20 px-6 py-4 text-center font-semibold text-cyan-100">
              Request a Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
