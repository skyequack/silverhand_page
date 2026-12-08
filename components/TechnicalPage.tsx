import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export type TechSection = { title: string; body: string; points?: string[] };
export type TechFigure = { src: string; alt: string; caption: string; width: number; height: number };
export type TechPart = { src: string; name: string; file: string; alt: string };
export type TechPartGroup = { title: string; note?: string; parts: TechPart[] };

export default function TechnicalPage({
  index,
  title,
  lede,
  stats,
  sections,
  figures,
  parts,
  next,
}: {
  index: string;
  title: string;
  lede: string;
  stats: [string, string][];
  sections: TechSection[];
  figures?: TechFigure[];
  parts?: { title: string; lede: string; groups: TechPartGroup[] };
  next: { label: string; href: string };
}) {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <Link href="/deep-dive" className="inline-flex min-h-11 items-center gap-2 text-sm text-[#8993a0]">
          <ArrowLeft size={15} /> Engineering index
        </Link>
        <p className="eyebrow mt-8">03.{index} / Engineering</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <h1 className="text-5xl font-semibold leading-[1.02] md:text-7xl">{title}</h1>
          <p className="self-end text-lg text-[#a4abb5]">{lede}</p>
        </div>
      </section>

      <section className="border-y border-[#29313a] bg-[#0e1216]">
        <div className="site-shell grid grid-cols-2 md:grid-cols-4">
          {stats.map(([v, l], i) => (
            <div key={l} className={`${i ? 'border-l' : ''} border-[#29313a] p-6`}>
              <div className="metric-value text-2xl">{v}</div>
              <div className="mt-2 text-xs text-[#818995]">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {figures && figures.length > 0 && (
        <section className="site-shell pt-16">
          <div className={`grid gap-6 ${figures.length > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-3xl'}`}>
            {figures.map((f) => (
              <figure key={f.src} className="border border-[#29313a] bg-[#0d1014] p-3">
                <Image
                  src={f.src}
                  alt={f.alt}
                  width={f.width}
                  height={f.height}
                  className="h-auto w-full"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <figcaption className="border-t border-[#29313a] p-3 text-xs text-[#8a939e]">{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {parts && (
        <section className="site-shell pb-4">
          <div className="border-t border-[#29313a] pt-16">
            <p className="eyebrow">Parts</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{parts.title}</h2>
            <p className="mt-4 max-w-3xl text-[#a4abb5]">{parts.lede}</p>
          </div>
          {parts.groups.map((g) => (
            <div key={g.title} className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#29313a] pb-3">
                <h3 className="text-lg font-semibold">{g.title}</h3>
                {g.note && <p className="text-xs text-[#818995]">{g.note}</p>}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {g.parts.map((p) => (
                  <figure key={p.src} className="border border-[#29313a] bg-[#0d1014]">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      width={800}
                      height={600}
                      className="h-auto w-full"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    <figcaption className="border-t border-[#29313a] px-3 py-2">
                      <span className="block text-sm text-[#d5dbe2]">{p.name}</span>
                      <span className="block font-mono text-[11px] text-[#718dad]">{p.file}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="site-shell py-20">
        <div className="mx-auto max-w-4xl">
          {sections.map((s, i) => (
            <article key={s.title} className="grid gap-5 border-b border-[#29313a] py-10 md:grid-cols-[80px_1fr]">
              <span className="font-mono text-xs text-[#718dad]">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-3xl font-semibold">{s.title}</h2>
                <p className="mt-5 text-[#abb1ba]">{s.body}</p>
                {s.points && (
                  <ul className="mt-6 grid gap-3">
                    {s.points.map((x) => (
                      <li key={x} className="border-l border-[#536d8a] pl-4 text-sm text-[#949ca7]">
                        {x}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="site-shell border border-[#29313a] bg-[#11151a] p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Next</p>
          <h2 className="mt-2 text-2xl font-semibold">{next.label}</h2>
        </div>
        <Link href={next.href} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#a9c1df] sm:mt-0">
          Continue <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
