'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navigation = [
  { name: 'Story', href: '/motivation' },
  { name: 'System', href: '/how-it-works' },
  { name: 'Engineering', href: '/deep-dive' },
  { name: 'Results', href: '/results' },
  { name: 'Build', href: '/build-instructions' },
];

export default function Header() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so it closes itself after navigation.
  const [openOn,setOpenOn] = useState<string|null>(null);
  const open = openOn === pathname;
  return (
    <header className="sticky top-0 z-50 border-b border-[#29313a] bg-[#0a0c0f]/95 backdrop-blur-md">
      <a href="#main-content" className="fixed left-4 top-2 z-[60] -translate-y-20 bg-white px-4 py-2 text-black focus:translate-y-0">Skip to content</a>
      <nav className="site-shell flex min-h-16 items-center justify-between" aria-label="Primary navigation">
        <Link href="/" className="group flex min-h-12 items-center gap-3" aria-label="Silverhand home">
          <span className="grid h-8 w-8 place-items-center border border-[#526b88] bg-[#11151a] font-mono text-xs text-[#9cb8dc]">SH</span>
          <span className="font-[family-name:var(--font-tomorrow)] text-sm font-semibold tracking-[.08em] text-[#f2f0e9]">SILVERHAND</span>
          <span className="hidden text-[10px] tracking-[.12em] text-[#737b86] sm:inline">v2 / 2026</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map(item => {
            const active=pathname.startsWith(item.href);
            return <Link key={item.href} href={item.href} aria-current={active?'page':undefined} className={`flex min-h-11 items-center border-b px-3 text-xs font-medium transition-colors ${active?'border-[#9cb8dc] text-[#f2f0e9]':'border-transparent text-[#9aa1ac] hover:text-white'}`}>{item.name}</Link>
          })}
          <Link href="/downloads" className="ml-3 inline-flex min-h-11 items-center gap-2 border border-[#526b88] px-4 text-xs font-semibold text-[#d6e2f1] hover:bg-[#171c22]">Project files <ArrowUpRight size={14}/></Link>
        </div>
        <button className="grid h-11 w-11 place-items-center text-[#d6d9de] lg:hidden" onClick={()=>setOpenOn(open?null:pathname)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open?'Close navigation':'Open navigation'}>{open?<X/>:<Menu/>}</button>
      </nav>
      {open && <div id="mobile-nav" className="site-shell border-t border-[#29313a] py-3 lg:hidden">{navigation.map(item=><Link key={item.href} href={item.href} className="flex min-h-12 items-center justify-between border-b border-[#1f262e] text-sm text-[#c4c8cf]">{item.name}<span aria-hidden="true">↗</span></Link>)}<Link href="/downloads" className="mt-3 flex min-h-12 items-center justify-center border border-[#526b88] text-sm text-[#d6e2f1]">Project files</Link></div>}
    </header>
  );
}
