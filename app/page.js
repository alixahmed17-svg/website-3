"use client";

import { useEffect, useState } from "react";

const COMMANDS = [
  "npm run build",
  "git push origin main",
  "vercel --prod",
];

function Terminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState([]);

  useEffect(() => {
    if (lineIndex >= COMMANDS.length) return;
    const current = COMMANDS[lineIndex];
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDone((d) => [...d, current]);
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 700);
    return () => clearTimeout(t);
  }, [charIndex, lineIndex]);

  const typing = COMMANDS[lineIndex]?.slice(0, charIndex) ?? "";

  return (
    <div className="w-full max-w-md rounded-sm border border-line bg-panel/80 backdrop-blur-sm font-mono text-sm">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-3 text-xs text-mist">deploy.sh</span>
      </div>
      <div className="px-4 py-4 space-y-1.5 min-h-[132px]">
        {done.map((c, i) => (
          <div key={i} className="text-mist">
            <span className="text-[#7ee081]">$</span> {c}
          </div>
        ))}
        {lineIndex < COMMANDS.length && (
          <div className="text-mist">
            <span className="text-[#7ee081]">$</span> {typing}
            <span className="animate-pulse text-[#7ee081]">▍</span>
          </div>
        )}
        {lineIndex >= COMMANDS.length && (
          <div className="text-[#7ee081]">✓ shipped.</div>
        )}
      </div>
    </div>
  );
}

const services = [
  {
    n: "01",
    title: "Web Development",
    body: "Fast, responsive sites and apps built with Next.js, React, and Tailwind CSS — from landing pages to full products.",
  },
  {
    n: "02",
    title: "AI & Workflow Automation",
    body: "n8n workflows that connect your tools together — order routing, lead capture, WhatsApp and Instagram auto-replies.",
  },
  {
    n: "03",
    title: "Shopify Integrations",
    body: "Custom storefront features and backend automation for Shopify stores, including AI-generated product pipelines.",
  },
];

const projects = [
  {
    name: "WebBuilds",
    desc: "Freelance web services landing page — the storefront for client-facing work.",
    href: "https://webbuild-next.vercel.app",
  },
  {
    name: "Blockcraft",
    desc: "A crypto-learning landing page with scroll-driven animation and interactive sections.",
    href: "#",
  },
  {
    name: "Personal Site",
    desc: "An earlier portfolio build — profile card components and layout experiments.",
    href: "https://ali-eight-sepia.vercel.app",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-ink">
      {/* NAV */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-6 border-b border-line">
        <span className="font-display italic text-lg">Ali Ahmed</span>
        <div className="hidden md:flex gap-8 text-sm text-mist">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a
          href="#contact"
          className="text-xs uppercase tracking-widest border border-line px-4 py-2 rounded-sm hover:border-clay hover:text-clay transition-colors"
        >
          Hire me
        </a>
      </nav>

      {/* HERO */}
      <section className="px-6 md:px-12 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-5">
            Sargodha, Pakistan — Available for freelance
          </p>
          <h1 className="font-display font-medium text-4xl md:text-6xl leading-[0.98] max-w-lg">
            I build the site.<br />
            <span className="italic font-light text-mist">Then I automate</span><br />
            everything behind it.
          </h1>
          <p className="mt-6 max-w-md text-mist font-light leading-relaxed">
            Web developer and AI automation specialist. Next.js and Tailwind
            on the front end, n8n and API workflows running quietly underneath.
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#work"
              className="bg-clay text-ink px-6 py-3 text-sm font-medium rounded-sm hover:opacity-90 transition-opacity"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="border border-line px-6 py-3 text-sm rounded-sm hover:border-mist transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <Terminal />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 md:px-12 py-20 border-t border-line">
        <span className="text-xs uppercase tracking-[0.3em] text-clay">What I do</span>
        <h2 className="font-display font-medium text-3xl md:text-4xl mt-3 mb-14 max-w-xl">
          Three ways I help clients ship.
        </h2>
        <div className="grid md:grid-cols-3 gap-px bg-line">
          {services.map((s) => (
            <div key={s.n} className="bg-ink p-8">
              <span className="font-display italic text-clay text-sm">{s.n}</span>
              <h3 className="font-display text-xl mt-4 mb-3">{s.title}</h3>
              <p className="text-mist text-sm leading-relaxed font-light">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="px-6 md:px-12 py-20 border-t border-line">
        <span className="text-xs uppercase tracking-[0.3em] text-clay">Selected work</span>
        <h2 className="font-display font-medium text-3xl md:text-4xl mt-3 mb-14 max-w-xl">
          A few things I&apos;ve shipped.
        </h2>
        <div className="divide-y divide-line border-t border-b border-line">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col md:flex-row md:items-center justify-between py-6 gap-2"
            >
              <span className="font-display text-2xl group-hover:text-clay transition-colors">
                {p.name}
              </span>
              <span className="text-mist text-sm font-light max-w-md">{p.desc}</span>
              <span className="text-mist text-sm group-hover:text-clay transition-colors">
                Visit →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 md:px-12 py-20 border-t border-line grid md:grid-cols-2 gap-12">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-clay">About</span>
          <h2 className="font-display font-medium text-3xl md:text-4xl mt-3">
            Code by day, case law by night.
          </h2>
        </div>
        <p className="text-mist font-light leading-relaxed">
          I&apos;m a freelance developer working with clients on Upwork and
          Fiverr, building sites in Next.js and Tailwind and wiring up
          automations in n8n so businesses stop doing repetitive work by
          hand. Alongside that, I&apos;m completing an LLB with a focus on
          jurisprudence and civil law — two very different disciplines that
          both come down to the same thing: following a system precisely
          enough that it holds together.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-12 py-24 border-t border-line text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-clay">Get in touch</span>
        <h2 className="font-display font-medium text-3xl md:text-5xl mt-4 mb-8">
          Have a project in mind?
        </h2>
        <a
          href="mailto:hello@example.com"
          className="inline-block bg-clay text-ink px-8 py-4 rounded-sm font-medium hover:opacity-90 transition-opacity"
        >
          hello@example.com
        </a>
      </section>

      <footer className="px-6 md:px-12 py-8 border-t border-line flex flex-col md:flex-row justify-between gap-3 text-xs text-mist uppercase tracking-widest">
        <span>Ali Ahmed</span>
        <span>Built with Next.js &amp; Tailwind</span>
      </footer>
    </main>
  );
}
