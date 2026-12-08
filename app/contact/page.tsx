import type { Metadata } from 'next';
import { Github, Linkedin, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | Silverhand',
  description: 'Get in touch about Silverhand: the report, the design files, research or collaboration.',
};

const channels = [
  { icon: Mail, title: 'Email', copy: 'Questions, report requests, file requests, collaboration.', label: 'omer.mohammd.m@gmail.com', href: 'mailto:omer.mohammd.m@gmail.com' },
  { icon: Github, title: 'GitHub', copy: 'The earlier public repository (v1, 2025).', label: 'skyequack/Silverhand', href: 'https://github.com/skyequack/Silverhand' },
  { icon: Linkedin, title: 'LinkedIn', copy: 'Professional contact.', label: 'Omer Mohammed', href: 'https://linkedin.com/in/omermohammed-' },
];

export default function ContactPage() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">Contact</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <h1 className="text-5xl font-semibold md:text-7xl">Talk about the build.</h1>
          <p className="self-end text-lg text-[#a4abb5]">
            I am glad to hear from researchers, clinicians, engineers and people living with reduced hand function. Ask for the final report or the design files here.
          </p>
        </div>
      </section>
      <section className="site-shell grid gap-4 pb-20 md:grid-cols-3">
        {channels.map(({ icon: Icon, title, copy, label, href }) => (
          <article key={title} className="glass-card flex flex-col p-6">
            <Icon className="text-[#89a7ca]" />
            <h2 className="mt-8 text-2xl font-semibold">{title}</h2>
            <p className="mt-3 text-sm text-[#969eaa]">{copy}</p>
            <a
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="mt-6 inline-flex min-h-11 items-center break-all text-sm font-semibold text-[#a9c1df]"
            >
              {label}
            </a>
          </article>
        ))}
      </section>
    </>
  );
}
