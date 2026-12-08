import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Next steps | Silverhand',
  description: 'Planned work after Silverhand v2: a safe unified grip, real measurements, better EMG sensing, and a strict test before finger selection returns.',
};

const steps = [
  {
    n: '01',
    title: 'A safe, unified grip',
    body: 'Keep the control that works: one effort signal, three fingers closing together. Make it safe by default.',
    points: [
      'Boot into an idle state; nothing moves until calibrated and armed',
      'Watchdog, signal-fault detection and command timeout',
      'On a fault or lost signal, the hand relaxes open and the servos detach',
      'A per-user maximum angle',
    ],
  },
  {
    n: '02',
    title: 'Measure what has no number',
    body: 'Every figure on this site should trace to a log. The missing ones get measured next, with the method published alongside the result.',
    points: [
      'Grip force, assisted versus unassisted, repeated trials',
      'Effort-to-motion latency from a firmware test stream, plus video for the full chain',
      'Calibration time, false activations at rest, device mass, battery life',
    ],
  },
  {
    n: '03',
    title: 'Better EMG sensing',
    body: 'The modules output a rectified envelope, and the three channels largely move together. The next front end should expose more of the signal.',
    points: [
      'Raw differential EMG: instrumentation amplifier, proper filtering, safe isolation',
      'Electrode remapping until channel correlation during contraction is well below 0.81',
      'More channels or another modality (force, tendon motion, mechanomyography) if needed',
    ],
  },
  {
    n: '04',
    title: 'Finger selection, only if it passes',
    body: 'Finger selection is paused, not abandoned. It returns only if new sensing passes a test fixed in advance.',
    points: [
      'At least 80% whole-trial accuracy',
      'At least 75% recall for every finger',
      'At least 10 trials per finger across at least 2 sessions, held out by trial',
    ],
  },
  {
    n: '05',
    title: 'Hardware that outgrows the Nano',
    body: 'The Nano\'s 2 KB of RAM is nearly full. Later revisions need a larger controller, lighter actuators than three MG996 servos, force or current sensing for closed-loop grip, and a sealed electronics enclosure.',
  },
  {
    n: '06',
    title: 'Testing beyond one hand',
    body: 'All testing so far is on one able-bodied user, the author. Testing with people who have reduced hand function comes after the safety work, with ethical review and a clinician present.',
  },
];

export default function FuturePage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">06 / Next steps</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <h1 className="text-5xl font-semibold leading-[1.02] md:text-7xl">Make the simple thing excellent.</h1>
          <p className="self-end text-lg text-[#a4abb5]">
            The order is deliberate: safety, then measurement, then sensing. Finger selection comes back only when the data earns it. These are plans, not results.
          </p>
        </div>
      </section>
      <section className="site-shell pb-20">
        <div className="grid gap-px border border-[#29313a] bg-[#29313a]">
          {steps.map((s) => (
            <article key={s.n} className="grid gap-4 bg-[#11151a] p-6 md:grid-cols-[72px_260px_1fr]">
              <span className="font-mono text-xs text-[#718dad]">{s.n}</span>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <div>
                <p className="text-sm text-[#a3aab4]">{s.body}</p>
                {s.points && (
                  <ul className="mt-4 grid gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="border-l border-[#536d8a] pl-4 text-sm text-[#949ca7]">{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
