import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Licence | Silverhand',
  description: 'Licensing status of Silverhand material.',
};

export default function LicensePage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">Licence</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold md:text-7xl">Licensing is under review.</h1>
      </section>
      <section className="site-shell pb-20">
        <div className="prose-panel max-w-3xl space-y-5 text-lg">
          <p>
            Earlier public versions of the Silverhand repository were released under the{' '}
            <a href="https://cern.ch/cern-ohl" target="_blank" rel="noopener noreferrer" className="text-[#a9c1df] underline">CERN Open Hardware Licence v2, Strongly Reciprocal (CERN-OHL-S v2)</a>.
            Those versions keep the licence they were published under.
          </p>
          <p>Licensing for new material, including the v2 design described on this site, is being reviewed. No licence is granted for it yet.</p>
          <p>
            To use any Silverhand material, please <Link href="/contact" className="text-[#a9c1df] underline">contact the author</Link> first.
          </p>
          <p className="text-base text-[#8f98a4]">This page states the project&apos;s status. It is not legal advice.</p>
        </div>
        <div className="glass-card mt-12 max-w-3xl p-8">
          <h2 className="text-2xl font-semibold">Disclaimer</h2>
          <p className="mt-4 text-[#c4c8cf]">
            Silverhand is an experimental research prototype and not a medical device. It has not been evaluated for safety or effectiveness by any regulator. It is provided as is, without warranty.
          </p>
        </div>
      </section>
    </>
  );
}
