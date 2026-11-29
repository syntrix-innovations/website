"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui";
import { mainNav, type NavItem } from "@/lib/site";

// Gold text is too faint on white, so the light theme marks the active page in bold navy.
const activeCls = "font-semibold text-navy-900 dark:text-gold";
const idleCls = "text-navy-900/70 hover:text-navy-900 dark:text-white/75 dark:hover:text-white";

function ThemeToggle() {
  // ponytail: no React state; the icon follows data-theme through the dark: variant.
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme"
      className="rounded-full p-2 text-navy-900 transition-colors hover:bg-paper dark:text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5 dark:hidden" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg viewBox="0 0 24 24" className="hidden h-5 w-5 dark:block" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v2m0 18v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M1 12h2m18 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
      </svg>
    </button>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  // Bumped on click so the hovered dropdown closes after choosing a link.
  const [closeKey, setCloseKey] = useState(0);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeAll = () => {
    setOpen(false);
    setSection(null);
    setCloseKey((k) => k + 1);
    (document.activeElement as HTMLElement | null)?.blur();
  };

  // A link to the page you're already on does nothing in Next.js; take it as "back to the top".
  const toTop = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a && !a.hash && a.pathname === pathname) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header onClick={toTop} className="sticky top-0 z-50 border-b border-rule bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="SYNTRIX home" className="shrink-0" onClick={closeAll}>
          <Image src="/logo/syntrix-logo-light.svg" alt="SYNTRIX" width={1600} height={280} priority className="h-8 w-auto dark:hidden" />
          <Image src="/logo/syntrix-logo-dark.svg" alt="SYNTRIX" width={1600} height={280} priority className="hidden h-8 w-auto dark:block" />
        </Link>

        <nav key={closeKey} className="hidden h-full items-center gap-1 xl:flex" aria-label="Main">
          {mainNav.map((item) =>
            item.menu ? (
              <DesktopDropdown key={item.href} item={item} active={isActive(item.href)} isActive={isActive} onNavigate={closeAll} />
            ) : (
              <Link key={item.href} href={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors ${isActive(item.href) ? activeCls : idleCls}`}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/contact" className="hidden rounded-sm bg-gold px-5 py-2.5 text-xs font-bold tracking-[0.15em] text-navy transition-colors hover:bg-gold-light sm:inline-block">
            LET’S TALK
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu"
            className="rounded-sm p-2 text-navy-900 hover:bg-paper dark:text-white xl:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-rule bg-white px-4 pb-6 pt-2 xl:hidden" aria-label="Mobile">
          {mainNav.map((item) =>
            item.menu ? (
              <div key={item.href} className="border-b border-rule">
                <button type="button" onClick={() => setSection(section === item.href ? null : item.href)} aria-expanded={section === item.href}
                  className={`flex w-full items-center justify-between py-3 text-left text-base font-medium ${isActive(item.href) ? activeCls : idleCls}`}>
                  {item.label}
                  <Chevron className={`transition-transform ${section === item.href ? "rotate-180" : ""}`} />
                </button>
                {section === item.href && (
                  <div className="pb-3 pl-3">
                    {item.menu.items.map((sub) => (
                      <Link key={sub.href} href={sub.href} onClick={closeAll}
                        className={`flex items-center gap-3 py-2 text-sm ${isActive(sub.href) ? activeCls : "text-body"}`}>
                        <Icon name={sub.icon} className="h-4 w-4 text-gold-dark" />{sub.label}
                      </Link>
                    ))}
                    <Link href={item.href} onClick={closeAll} className="mt-1 flex items-center gap-2 py-2 text-sm font-semibold text-gold-dark">
                      {item.menu.overview} <Icon name="arrow" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} onClick={closeAll}
                className={`block border-b border-rule py-3 text-base font-medium ${isActive(item.href) ? activeCls : idleCls}`}>
                {item.label}
              </Link>
            ),
          )}
          <Link href="/contact" onClick={closeAll} className="mt-5 block rounded-sm bg-gold py-3 text-center text-sm font-bold tracking-[0.15em] text-navy">LET’S TALK</Link>
        </nav>
      )}
    </header>
  );
}

// ponytail: CSS hover/focus-within dropdown, no JS state; keyboard users tab into it.
function DesktopDropdown({ item, active, isActive, onNavigate }: {
  item: NavItem; active: boolean; isActive: (href: string) => boolean; onNavigate: () => void;
}) {
  const menu = item.menu!;
  const wide = menu.items.length > 3;
  return (
    <div className="group relative flex h-full items-center">
      <Link href={item.href} onClick={onNavigate} aria-haspopup="true"
        className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${active ? activeCls : `${idleCls} group-hover:text-navy-900 dark:group-hover:text-white`}`}>
        {item.label}
        <Chevron className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>
      <div className={`invisible absolute left-1/2 top-full -translate-x-1/2 pt-px opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${wide ? "w-[44rem]" : "w-[24rem]"}`}>
        <div className="border border-rule border-t-2 border-t-gold bg-white shadow-2xl">
          <p className="px-6 pt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">{menu.title}</p>
          <div className={`grid gap-1 p-3 ${wide ? "grid-cols-2" : ""}`}>
            {menu.items.map((sub) => (
              <Link key={sub.href} href={sub.href} onClick={onNavigate}
                className={`group/item flex gap-4 p-3 transition-colors hover:bg-paper ${isActive(sub.href) ? "bg-paper" : ""}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-gold"><Icon name={sub.icon} className="h-5 w-5" /></span>
                <span>
                  <span className="block text-sm font-semibold text-navy group-hover/item:text-gold-dark">{sub.label}</span>
                  <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-body">{sub.text}</span>
                </span>
              </Link>
            ))}
          </div>
          <Link href={item.href} onClick={onNavigate} className="flex items-center justify-between border-t border-rule bg-paper px-6 py-3.5 text-sm font-semibold text-navy hover:text-gold-dark">
            {menu.overview} <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
