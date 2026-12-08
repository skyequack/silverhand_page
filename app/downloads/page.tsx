import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, FileText, Github, PackageOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Project files | Silverhand',
  description: 'Where Silverhand files are and what is available.',
};

const groups = [
  {
    icon: Github,
    title: 'Earlier public repository',
    copy: 'The GitHub repository holds the earlier v1 work (2025). It does not yet reflect the v2 prototype described on this site.',
    cta: 'Open GitHub',
    href: 'https://github.com/skyequack/Silverhand',
    external: true,
  },
  {
    icon: FileText,
    title: 'Final project report',
    copy: 'The July 2026 report covers requirements, design, the six classifier phases, results and limitations. Available on request.',
    cta: 'Ask for the report',
    href: '/contact',
    external: false,
  },
  {
    icon: PackageOpen,
    title: 'v2 CAD, PCB, firmware and app',
    copy: 'Not published here yet. The build page lists what exists.',
    cta: 'Build status',
    href: '/build-instructions',
    external: false,
  },
];

export default function Downloads() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">Project files</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold md:text-7xl">Only files that exist.</h1>
        <p className="mt-7 max-w-2xl text-lg text-[#a3aab4]">
          No placeholder downloads. Each item below says where it is and whether you can get it.
        </p>
      </section>
      <section className="site-shell grid gap-4 pb-20 md:grid-cols-3">
        {groups.map(({ icon: Icon, title, copy, cta, href, external }) => (
          <article key={title} className="glass-card flex min-h-[280px] flex-col p-6">
            <Icon className="text-[#89a7ca]" />
            <h2 className="mt-10 text-2xl font-semibold">{title}</h2>
            <p className="mt-4 text-sm text-[#969eaa]">{copy}</p>
            {external ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 pt-8 text-sm font-semibold text-[#a9c1df]">
                {cta}
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <Link href={href} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-8 text-sm font-semibold text-[#a9c1df]">
                {cta}
                <ArrowUpRight size={15} />
              </Link>
            )}
          </article>
        ))}
      </section>
      <section className="border-y border-[#29313a] bg-[#0e1216]">
        <div className="site-shell py-10 text-sm text-[#8f98a4]">
          Licensing for new material is under review. See the <Link href="/license" className="text-[#a9c1df] underline">licence page</Link>.
        </div>
      </section>
    </>
  );
}
