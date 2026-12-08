import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Report and references | Silverhand',
  description: 'The Silverhand final project report and the main references it compares against.',
};

const references = [
  'M. Roy Chowdhury et al., "MyoText: sEMG to Text via Finger Classification and Transformer-Based Decoding," Proc. ACM IMWUT, 2026.',
  'W. Geng et al., "Gesture Recognition by Instantaneous Surface EMG Images," Scientific Reports, vol. 6, 36571, 2016.',
  'A. Wege and A. Zimmermann, "Electromyography Sensor Based Control for a Hand Exoskeleton," IEEE ROBIO, 2007, pp. 1470 to 1475.',
  'D. Farina et al., "The Extraction of Neural Information from the Surface EMG for the Control of Upper-Limb Prostheses," IEEE Reviews in Biomedical Engineering, vol. 7, pp. 121 to 136, 2014.',
  'T. Bao et al., "Toward Robust, Adaptive, and Reliable Upper-Limb Motion Estimation," IEEE JBHI, vol. 26, no. 8, pp. 3822 to 3835, 2022.',
];

export default function PublicationsPage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">Report and references</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold md:text-7xl">The written record.</h1>
      </section>
      <section className="site-shell pb-12">
        <article className="glass-card flex gap-5 p-6">
          <FileText className="shrink-0 text-[#89a7ca]" />
          <div>
            <p className="eyebrow">Final project report · 2026</p>
            <h2 className="mt-3 text-2xl font-semibold">Silverhand: Design and Development of a sEMG-Based Assistive Hand Exoskeleton</h2>
            <p className="mt-3 text-sm text-[#a3aab4]">Omer Mohammed. Guided by Dr. Ramya S. Moorthy and Mr. Sivayazi Kappagantula.</p>
            <p className="mt-1 text-sm text-[#8f98a4]">B.Tech final-year project report, Manipal Institute of Technology, July 2026.</p>
            <p className="mt-4 text-sm text-[#c4c8cf]">
              Final report available on request. <Link href="/contact" className="text-[#a9c1df] underline">Contact the author</Link>.
            </p>
          </div>
        </article>
        <p className="mt-6 text-sm text-[#8f98a4]">No peer-reviewed publication has come from this project yet.</p>
      </section>
      <section className="site-shell pb-20">
        <p className="rule-label">Key references from the report</p>
        <ul className="mt-6 grid gap-3">
          {references.map((r) => (
            <li key={r} className="border-l border-[#536d8a] pl-4 text-sm text-[#a3aab4]">{r}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
