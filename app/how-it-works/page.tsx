import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How it works | Silverhand',
  description: 'How Silverhand v2 turns forearm EMG into proportional closing of three fingers.',
};

const steps = [
  ['01', 'Sense', 'Three conditioned EMG modules sit on the forearm. The running firmware reads Sensor 1 on A1.'],
  ['02', 'Smooth', 'The Arduino Nano samples at 250 Hz and applies an 8-sample moving average.'],
  ['03', 'Scale', 'A 5 s rest hold and a 5 s flex hold set the 0% and 100% points. Both are saved in EEPROM.'],
  ['04', 'Shape', 'Effort maps to 0 to 90°. A 2° deadband, a low-pass filter and speed and acceleration limits smooth the command.'],
  ['05', 'Move', 'Three MG996 servos, one per finger, receive the same command. Index, middle and ring close together.'],
];

const chain = [
  ['Forearm', 'EMG module (Sensor 1)'],
  ['Nano', '250 Hz, moving average'],
  ['Calibration', 'rest = 0%, flex = 100%'],
  ['Command', '0 to 90°, limited'],
  ['Servos', '3 × MG996, together'],
];

export default function SystemPage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">02 / How it works</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.7fr]">
          <h1 className="text-5xl font-semibold md:text-7xl">Effort in.<br />Grip out.</h1>
          <p className="self-end text-lg text-[#a5acb6]">
            Silverhand reads how hard you are trying to close your hand and closes three fingers by the same amount. It does not choose between fingers.
          </p>
        </div>
      </section>

      <section className="border-y border-[#29313a] bg-[#0d1014]">
        <div className="site-shell py-14">
          <p className="rule-label">Control cycle</p>
          <div className="mt-8 grid gap-px bg-[#29313a] md:grid-cols-5">
            {steps.map(([n, t, c]) => (
              <div key={n} className="bg-[#11151a] p-5">
                <span className="font-mono text-xs text-[#718dad]">{n}</span>
                <h2 className="mt-7 text-lg font-semibold">{t}</h2>
                <p className="mt-3 text-sm text-[#8f98a4]">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <figure className="border border-[#29313a] bg-[#0d1014] p-3">
            <Image
              src="/img/silverhand-v2-assembly.jpg"
              alt="CAD render of the Silverhand v2 assembly with three finger cuffs and linkages"
              width={800}
              height={740}
              className="h-auto w-full"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <figcaption className="border-t border-[#29313a] p-3 font-mono text-[10px] text-[#7d8691]">FIG / SILVERHAND V2 ASSEMBLY, CAD RENDER</figcaption>
          </figure>
          <div className="self-center">
            <p className="rule-label">Signal chain</p>
            <h2 className="mt-5 text-4xl font-semibold">One signal, one command, three fingers.</h2>
            <ol className="mt-8 grid gap-px border border-[#29313a] bg-[#29313a]">
              {chain.map(([a, b], i) => (
                <li key={a} className="grid grid-cols-[40px_120px_1fr] items-center bg-[#11151a] p-4 text-sm">
                  <span className="font-mono text-xs text-[#718dad]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-semibold">{a}</span>
                  <span className="text-[#969eaa]">{b}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-[#a3aab4]">
              Power comes from a 12 V battery: a regulated 8 V branch for the EMG chain and the Nano, and a separate 6 V branch for the servos. A PySide6 desktop app handles calibration, recording and testing over USB serial. An OLED shows the device state.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#29313a] bg-[#10141a]">
        <div className="site-shell grid gap-8 py-20 md:grid-cols-3">
          <article id="emg">
            <p className="eyebrow">What works</p>
            <h2 className="mt-4 text-2xl font-semibold">Rest versus effort</h2>
            <p className="mt-4 text-sm text-[#999fa9]">
              The EMG signal separates rest from effort and gives an approximate effort level. That is enough for proportional closing of the hand.
            </p>
            <Link href="/deep-dive/control" className="mt-5 inline-flex items-center gap-2 text-sm text-[#9cb8dc]">Control <ArrowRight size={15} /></Link>
          </article>
          <article>
            <p className="eyebrow">What does not</p>
            <h2 className="mt-4 text-2xl font-semibold">Choosing a finger</h2>
            <p className="mt-4 text-sm text-[#999fa9]">
              Six classifier attempts tried to tell index, middle and ring apart from the three EMG channels. The best held-out result was 48.2%, against 33% chance.
            </p>
            <Link href="/results" className="mt-5 inline-flex items-center gap-2 text-sm text-[#9cb8dc]">Results <ArrowRight size={15} /></Link>
          </article>
          <article>
            <p className="eyebrow">Not measured yet</p>
            <h2 className="mt-4 text-2xl font-semibold">Force, speed, weight</h2>
            <p className="mt-4 text-sm text-[#999fa9]">
              Grip force, end-to-end latency, device mass and battery life have not been measured. Testing so far is one able-bodied user, the author.
            </p>
            <Link href="/future" className="mt-5 inline-flex items-center gap-2 text-sm text-[#9cb8dc]">Next steps <ArrowRight size={15} /></Link>
          </article>
        </div>
      </section>
    </>
  );
}
