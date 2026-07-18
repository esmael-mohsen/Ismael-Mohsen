import React from "react";
import Link from "next/link";
import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";

const nav = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const connect = [
  { name: "GitHub", href: socials.github, external: true },
  { name: "LinkedIn", href: socials.linkedin, external: true },
  { name: "Email", href: `mailto:${socials.email}`, external: false },
  { name: "Résumé", href: asset(socials.cv), external: true },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-hairline">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-6">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            Ismael<span className="text-brand">.</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-ink-faint">
            {profile.positioning}
          </p>
          <p className="text-sm text-ink-faint">{profile.location}</p>
        </div>

        <nav className="space-y-3 md:col-span-3" aria-label="Footer">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Navigate
          </h2>
          <ul className="flex flex-col gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-muted transition-colors hover:text-brand"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 md:col-span-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Connect
          </h2>
          <ul className="flex flex-col gap-2">
            {connect.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="text-sm text-ink-muted transition-colors hover:text-brand"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 border-t border-hairline px-5 py-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:px-8">
        <p>© {new Date().getFullYear()} Ismael Mohsen. All rights reserved.</p>
        <p>Flutter Developer &amp; Mobile Software Engineer</p>
      </div>
    </footer>
  );
}
