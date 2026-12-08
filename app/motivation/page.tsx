import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Story | Silverhand',
  description: 'Why Silverhand was built.',
};

export default function MotivationPage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">01 / Story</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold md:text-7xl">Built out of need.</h1>
      </section>
      <section className="site-shell pb-20">
        <div className="prose-panel max-w-3xl space-y-6 text-lg">
          <p>
            I have inflammatory arthritis. Carrying weight is hard for me, and some days harder than others. Everything I found to help looked like it belonged in a hospital, not on someone my age.
          </p>
          <p>
            So I built my own. Silverhand was my final-year project at Manipal Institute of Technology. The question was simple: can a microcontroller, a few surface-EMG sensors and a printed linkage turn muscle effort into useful finger movement?
          </p>
          <p>
            Partly, yes. The hand closes in proportion to effort. The harder goal, choosing which finger to move, did not work with this sensing. I have documented both, because the failure is as useful as the success.
          </p>
          <p>
            Silverhand has only been tested on my own hand. It is a research prototype, not a medical device.
          </p>
          <p className="text-base text-[#8f98a4]">Omer Mohammed</p>
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link href="/how-it-works" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#6f91bf] px-6 text-sm font-semibold text-[#08101a]">
            How it works <ArrowRight size={16} />
          </Link>
          <Link href="/results" className="inline-flex min-h-12 items-center justify-center border border-[#46515e] px-6 text-sm font-semibold">
            Results
          </Link>
        </div>
      </section>
    </>
  );
}
