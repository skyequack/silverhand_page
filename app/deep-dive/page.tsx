import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Battery, Code, Cpu, Wrench, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering | Silverhand',
  description: 'Subsystem notes for the Silverhand v2 prototype: mechanical, electronics, power, control and software.',
};

const sections = [
  { title: 'Mechanical design', href: '/deep-dive/mechanical', icon: Wrench, description: 'Per-finger PLA linkage, one MG996 servo per finger, FEA and measured range of motion.' },
  { title: 'Electronics and sensing', href: '/deep-dive/electronics', icon: Zap, description: 'Three conditioned EMG modules, virtual ground, Arduino Nano, OLED and the KiCad board.' },
  { title: 'Power architecture', href: '/deep-dive/power', icon: Battery, description: 'One 12 V battery, a regulated 8 V branch for sensing and logic, a separate 6 V branch for servos.' },
  { title: 'Control and validation', href: '/deep-dive/control', icon: Cpu, description: 'Rest and flex calibration, proportional mapping, and why finger selection failed.' },
  { title: 'Firmware and software', href: '/deep-dive/software', icon: Code, description: 'The 250 Hz Nano loop, firmware states, and the PySide6 companion app.' },
];

export default function DeepDivePage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">03 / Engineering</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <h1 className="text-5xl font-semibold leading-[1.02] md:text-7xl">Subsystem notes.</h1>
          <p className="self-end text-lg text-[#a4abb5]">
            How each part of the v2 prototype works, what was measured, and what was not. Numbers come from the final project report (July 2026) and the current firmware.
          </p>
        </div>
      </section>
      <section className="site-shell pb-20">
        <div className="grid gap-px border border-[#29313a] bg-[#29313a] md:grid-cols-2">
          {sections.map(({ title, href, icon: Icon, description }) => (
            <Link key={href} href={href} className="group bg-[#11151a] p-8 hover:bg-[#161c22]">
              <Icon size={22} className="text-[#89a7ca]" />
              <h2 className="mt-6 text-2xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm text-[#969eaa]">{description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#a9c1df]">
                Read <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
