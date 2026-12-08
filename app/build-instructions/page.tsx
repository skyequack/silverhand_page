import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, TriangleAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Build status | Silverhand',
  description: 'The Silverhand v2 build guide is in preparation. What design files exist today and how to ask for them.',
};

const exists = [
  ['Mechanical', 'Fusion 360 model and STL files for the v2 frame and per-finger linkages. The linkage is parametric and was sized to one hand.'],
  ['Electronics', 'KiCad schematic and PCB for the power rails, virtual-ground stage and connectors.'],
  ['Firmware', 'Arduino Nano sketch: Sensor 1 proportional control, rest and flex calibration, OLED, serial commands.'],
  ['Software', 'Python (PySide6) companion app for calibration, recording, testing and classifier validation.'],
];

export default function Build() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">05 / Build</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <h1 className="text-5xl font-semibold md:text-7xl">v2 build guide:<br />in preparation.</h1>
          <p className="self-end text-lg text-[#a3aab4]">
            There is no step-by-step guide for v2 yet. Rather than publish one that has not been tested by anyone else, this page lists what exists.
          </p>
        </div>
      </section>

      <section className="border-y border-[#493f31] bg-[#17140f]">
        <div className="site-shell flex gap-4 py-6">
          <TriangleAlert className="shrink-0 text-[#bd9b62]" />
          <p className="text-sm text-[#b9ad9a]">
            <strong className="text-[#e2d4bb]">Research prototype, not a medical device.</strong> The current firmware starts in active control and has no watchdog or signal-fault protection yet. Do not attach a powered, open-loop mechanism to a person without qualified supervision and an independent risk assessment.
          </p>
        </div>
      </section>

      <section className="site-shell py-20">
        <p className="rule-label">What exists</p>
        <div className="mt-8 grid gap-px border border-[#29313a] bg-[#29313a]">
          {exists.map(([t, c], i) => (
            <article key={t} className="grid gap-4 bg-[#11151a] p-6 md:grid-cols-[72px_200px_1fr]">
              <span className="font-mono text-xs text-[#718dad]">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="text-xl font-semibold">{t}</h2>
              <p className="text-sm text-[#969eaa]">{c}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-[#8f98a4]">
          None of these v2 files are published on this site yet. Licensing for new material is under review. To ask about them, contact the author.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#6f91bf] px-6 text-sm font-semibold text-[#08101a]">
            Contact <ArrowRight size={16} />
          </Link>
          <Link href="/deep-dive" className="inline-flex min-h-12 items-center justify-center border border-[#46515e] px-6 text-sm font-semibold">
            Read the subsystem notes
          </Link>
        </div>
      </section>
    </>
  );
}
