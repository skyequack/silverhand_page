import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Activity, Cpu, Component, FlaskConical, ShieldCheck } from 'lucide-react';

const stats = [
  ['3', 'EMG modules, 1 used for control'],
  ['250 Hz', 'sampling loop'],
  ['3', 'servos, one per finger, moving together'],
  ['2.473', 'FEA minimum safety factor'],
];

const tracks = [
  { n: '01', title: 'Sense effort', copy: 'Conditioned surface-EMG modules on the forearm. The running firmware controls from one of them.', href: '/deep-dive/electronics', icon: Activity },
  { n: '02', title: 'Scale it', copy: 'An Arduino Nano smooths the signal and maps it between a saved rest point and a saved flex point.', href: '/deep-dive/control', icon: Cpu },
  { n: '03', title: 'Close the hand', copy: 'Three MG996 servos drive rigid printed linkages. Index, middle and ring close together, in proportion to effort.', href: '/deep-dive/mechanical', icon: Component },
];

export default function Home() {
  return (
    <>
      <section className="site-shell grid min-h-[calc(100dvh-64px)] items-center gap-12 py-14 lg:grid-cols-[.92fr_1.08fr] lg:py-20">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#78a8a4]" />
            <span className="eyebrow">Mechatronics · Assistive technology · Research prototype</span>
          </div>
          <h1 className="max-w-3xl text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[.9] tracking-[-.065em] text-[#f2f0e9]">
            Muscle signal<br />
            <span className="text-[#7e9fc8]">to motion.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[#aeb4bd]">
            Silverhand is an EMG-controlled hand exoskeleton made from 3D-printed parts and off-the-shelf electronics. I designed, built and tested it to assist finger flexion, and to find out where low-cost intent sensing stops working.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/how-it-works" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#6f91bf] px-6 text-sm font-semibold text-[#08101a] hover:bg-[#86a5cc]">
              How it works <ArrowRight size={17} />
            </Link>
            <Link href="/results" className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#465666] px-6 text-sm font-semibold text-[#d4d8de] hover:bg-[#171c22]">
              See what failed
            </Link>
          </div>
          <p className="mt-5 text-xs text-[#707984]">Final-year project · Manipal Institute of Technology · Final report July 2026</p>
        </div>
        <figure className="relative border border-[#29313a] bg-[#0d1014] p-3">
          <div className="absolute -left-px -top-7 font-mono text-[10px] tracking-[.13em] text-[#717a85]">FIG_01 / SILVERHAND V2, CAD RENDER</div>
          <Image
            src="/img/silverhand-v2-assembly.jpg"
            alt="CAD render of the Silverhand v2 assembly: hand plate, three finger cuffs and linkages"
            width={800}
            height={740}
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="h-auto w-full"
          />
          <figcaption className="grid grid-cols-2 border-t border-[#29313a] font-mono text-[10px] text-[#7e8792]">
            <span className="p-3">PLA / MG996 / sEMG</span>
            <span className="border-l border-[#29313a] p-3 text-right">PROOF OF CONCEPT</span>
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-[#29313a] bg-[#0d1014]">
        <div className="site-shell grid grid-cols-2 md:grid-cols-4">
          {stats.map(([v, l], i) => (
            <div key={l} className={`py-7 ${i % 2 ? 'border-l' : ''} border-[#29313a] px-5 first:border-l-0 md:border-l`}>
              <div className="metric-value text-2xl text-[#e7e8e5]">{v}</div>
              <div className="mt-1 text-xs text-[#818995]">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="site-shell py-24">
        <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <p className="rule-label">System loop</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#f2f0e9]">One signal.<br />Three fingers.</h2>
            <p className="mt-5 max-w-sm text-[#979faa]">The site follows the signal path. Each number links back to the final report or the firmware.</p>
          </div>
          <div className="grid gap-px border border-[#29313a] bg-[#29313a]">
            {tracks.map(({ n, title, copy, href, icon: Icon }) => (
              <Link key={n} href={href} className="group grid gap-5 bg-[#11151a] p-6 hover:bg-[#161c22] sm:grid-cols-[52px_1fr_28px]">
                <div className="font-mono text-xs text-[#6f91bf]">{n}</div>
                <div>
                  <Icon size={22} className="mb-4 text-[#89a7ca]" />
                  <h3 className="text-xl font-semibold text-[#ecece7]">{title}</h3>
                  <p className="mt-2 max-w-xl text-sm text-[#969eaa]">{copy}</p>
                </div>
                <ArrowRight className="self-center text-[#596777] transition-transform group-hover:translate-x-1" size={19} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#29313a] bg-[#10141a]">
        <div className="site-shell grid gap-10 py-20 lg:grid-cols-2">
          <div>
            <p className="rule-label">The honest result</p>
            <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight">The mechanism worked. Choosing a finger did not.</h2>
            <p className="mt-6 max-w-xl text-[#a1a8b2]">
              Six classifier attempts tried to tell index, middle and ring apart. The best reached 48.2% of held-out windows and 6 of 15 whole trials (40%). Chance is 33%. The target was 80%. The sensors behave like one effort sensor, so the device closes all three fingers together instead.
            </p>
            <Link href="/results" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#a9c1df]">
              Read the evidence <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card p-6">
              <FlaskConical className="text-[#bd9b62]" />
              <div className="metric-value mt-8 text-4xl">48.2%</div>
              <p className="mt-2 text-xs text-[#858e99]">best held-out finger accuracy (windows)</p>
            </div>
            <div className="glass-card p-6">
              <ShieldCheck className="text-[#78a8a4]" />
              <div className="metric-value mt-8 text-4xl">90°</div>
              <p className="mt-2 text-xs text-[#858e99]">measured curl per finger</p>
            </div>
            <div className="glass-card col-span-2 p-6">
              <p className="eyebrow">Not yet measured</p>
              <p className="mt-3 text-lg text-[#d5d7d6]">Grip force, latency, weight and battery life. Tested on one able-bodied user so far.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell py-24 text-center">
        <p className="eyebrow">What comes next</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold">Make the simple grip safe and measured first. Revisit finger selection only with better sensing.</h2>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/future" className="inline-flex min-h-12 items-center justify-center bg-[#f2f0e9] px-6 text-sm font-semibold text-[#0a0c0f]">
            Next steps
          </Link>
          <Link href="/build-instructions" className="inline-flex min-h-12 items-center justify-center border border-[#46515e] px-6 text-sm font-semibold">
            Build status
          </Link>
        </div>
      </section>
    </>
  );
}
