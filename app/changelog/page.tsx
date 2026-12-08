import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Build log | Silverhand',
  description: 'How Silverhand changed from v1 to v2, and the classifier phases in between.',
};

const entries = [
  ['Now', 'Sensor 1 unified firmware', 'Control from one EMG module. Rest and flex calibration in EEPROM, proportional 0 to 90° command, all three servos together. Finger selection removed from the running firmware.'],
  ['VI', 'Linear softmax, 16 features', 'Synchronized 250 Hz path. 48.2% leave-one-trial-out window accuracy, 40% whole-trial accuracy. Best result, still below the 80% target.'],
  ['V', 'Sensor-ratio classifier', 'Hierarchical ratio rule. About 35%. Middle was almost never predicted.'],
  ['IV', 'Leave-one-trial-out', 'Validation moved from random windows to held-out trials, removing leakage. A 9-feature LDA fell to about 33%, chance level.'],
  ['III', 'Normalized LDA', 'Rest subtraction and unit normalization. About 42% on one session under random splits; unstable across sessions.'],
  ['I to II', 'Small neural networks', 'Phase I used seven classes and reached 30 to 39% under random splits, with classes collapsing into each other. Phase II cut to three fingers; it did not fix the overlap.'],
  ['v2', 'Per-finger hardware (2026)', 'Three conditioned EMG modules, three MG996 servos with one linkage each, three-rail 12 V power, OLED, KiCad PCB, PySide6 companion app.'],
  ['v1', 'First prototype (2025)', 'One EMG channel, one MG996R, a four-bar linkage closing three fingers together, Serial menu interface.'],
];

export default function Changelog() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">Build log</p>
        <h1 className="mt-5 text-5xl font-semibold md:text-7xl">Two prototypes,<br />one clearer problem.</h1>
      </section>
      <section className="site-shell pb-16">
        <div className="border-t border-[#29313a]">
          {entries.map(([r, t, c]) => (
            <article key={r} className="grid gap-4 border-b border-[#29313a] py-8 md:grid-cols-[100px_260px_1fr]">
              <span className="font-mono text-sm text-[#7e9fc8]">{r}</span>
              <h2 className="text-xl font-semibold">{t}</h2>
              <p className="text-sm text-[#969eaa]">{c}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="site-shell pb-20">
        <p className="rule-label">From the design notebook</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <figure className="border border-[#29313a] bg-[#0d1014] p-3">
            <Image src="/img/linkage-concept-2025.png" alt="CAD view of an earlier single-servo finger linkage with a ring-shaped finger attachment" width={592} height={521} className="h-auto w-full" sizes="(max-width: 768px) 100vw, 50vw" />
            <figcaption className="border-t border-[#29313a] p-3 text-xs text-[#8a939e]">Earlier single-servo linkage concept, CAD, late 2025. Each finger was attached at one ring point.</figcaption>
          </figure>
          <figure className="border border-[#29313a] bg-[#0d1014] p-3">
            <Image src="/img/notebook-finger-linkage-redesign.jpg" alt="Handwritten notebook page dated 31 December 2025 sketching a redesigned finger linkage" width={899} height={1091} className="h-auto w-full" sizes="(max-width: 768px) 100vw, 50vw" />
            <figcaption className="border-t border-[#29313a] p-3 text-xs text-[#8a939e]">Notebook, 31 Dec 2025: one ring point moved the finger but did not carry load well, so the linkage was redesigned.</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
