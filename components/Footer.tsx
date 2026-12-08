import Link from 'next/link';
import { Github, Mail, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-[#29313a] bg-[#080a0d]">
      <div className="site-shell grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="eyebrow mb-4">Research and engineering record</p>
          <h2 className="max-w-md text-2xl font-semibold text-[#f2f0e9]">An EMG-controlled hand exoskeleton, documented with its failures.</h2>
          <p className="mt-4 max-w-lg text-sm text-[#9299a4]">
            Built by Omer Mohammed at Manipal Institute of Technology. Experimental research prototype, not a medical device.
          </p>
          <p className="mt-3 max-w-lg text-sm text-[#9299a4]">Silverhand is the prototype behind NUADA.</p>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[.14em] text-[#737b86]">Explore</p>
          <div className="grid gap-2 text-sm text-[#abb1ba]">
            <Link href="/motivation">Story</Link>
            <Link href="/future">Next steps</Link>
            <Link href="/publications">Report and references</Link>
            <Link href="/changelog">Build log</Link>
            <Link href="/license">Licence</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[.14em] text-[#737b86]">Connect</p>
          <div className="flex gap-2">
            <a className="grid h-11 w-11 place-items-center border border-[#29313a]" href="https://github.com/skyequack/Silverhand" aria-label="GitHub"><Github size={18} /></a>
            <a className="grid h-11 w-11 place-items-center border border-[#29313a]" href="mailto:omer.mohammd.m@gmail.com" aria-label="Email"><Mail size={18} /></a>
            <a className="grid h-11 w-11 place-items-center border border-[#29313a]" href="https://linkedin.com/in/omermohammed-" aria-label="LinkedIn"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
      <div className="site-shell flex flex-col gap-3 border-t border-[#1d232a] py-6 text-xs text-[#737b86] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Omer Mohammed · Silverhand v2</p>
        <Link href="/contact" className="inline-flex items-center gap-1 text-[#aebed1]">Talk about the build <ArrowUpRight size={13} /></Link>
      </div>
    </footer>
  );
}
