"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { BookChatLink } from "@/components/BookChatLink";
import { SectionLink } from "@/components/SectionLink";
import { nav } from "@/config/site";
import { cn } from "@/lib/utils";

function isHome(pathname: string) {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return path === "" || path === "/";
}

function NavLinks({
  active,
  onNavigate,
  menu = false,
}: {
  active: string | null;
  onNavigate?: (id: string) => void;
  menu?: boolean;
}) {
  return (
    <>
      {nav.map((item) => {
        const current = active === item.id;
        return (
          <SectionLink
            key={item.id}
            href={item.href}
            sectionId={item.id}
            aria-current={current ? "true" : undefined}
            onNavigate={() => onNavigate?.(item.id)}
            className={cn(
              "ui-text inline-flex items-center whitespace-nowrap rounded-full px-4 text-[length:var(--text-ui)] uppercase text-white",
              menu ? "min-h-11 w-full" : "min-h-11",
              current && "bg-white text-purple",
            )}
          >
            {item.label}
          </SectionLink>
        );
      })}
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = isHome(pathname);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(onHome ? "who-we-are" : null);
  const [heroInView, setHeroInView] = useState(onHome);
  const pendingSection = useRef<string | null>(null);
  const lockedScroll = useRef(0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lockedScroll.current = window.scrollY;
    const body = document.body;
    body.style.position = "fixed";
    body.style.top = `-${lockedScroll.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";
    return () => {
      const y = lockedScroll.current;
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.overflow = "";
      window.scrollTo(0, y);
      const id = pendingSection.current;
      pendingSection.current = null;
      if (!id) return;
      requestAnimationFrame(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        if (window.location.hash !== `#${id}`) {
          history.pushState(null, "", `/#${id}`);
          window.dispatchEvent(new HashChangeEvent("hashchange"));
        }
      });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!onHome) {
      setHeroInView(false);
      return;
    }
    const hero = document.getElementById("who-we-are");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!onHome) {
      setActive(null);
      return;
    }

    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const visible = new Map<string, number>();
    const pick = () => {
      const next = [...visible.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
      if (next) setActive(next);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        pick();
      },
      {
        rootMargin: "-18% 0px -50% 0px",
        threshold: [0.05, 0.15, 0.35, 0.6],
      },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <header className="site-header pointer-events-none sticky top-0 z-40 bg-transparent min-[1200px]:pt-6">
      <div className="page-wrap flex justify-center max-[1199px]:px-0">
        <div className="pointer-events-auto hidden items-center gap-[9px] min-[1200px]:flex">
          <nav
            aria-label="Primary"
            className="flex h-[53px] items-center gap-12 rounded-full border-b border-[rgba(68,68,29,0.15)] bg-purple pl-5 pr-6"
          >
            <Logo />
            <div className="flex items-center gap-4">
              <NavLinks
                active={active}
                onNavigate={(id) => {
                  setActive(id);
                  setOpen(false);
                }}
              />
            </div>
          </nav>
          <BookChatLink size="sm">Book a chat</BookChatLink>
        </div>
        <div className="pointer-events-auto w-full min-[1200px]:hidden">
          <div className="mobile-pill">
            <span className="logo-chip">
              <Logo />
            </span>
            <div className="flex items-center gap-1">
              <BookChatLink
                size="sm"
                className={cn(
                  "h-10 min-h-10 overflow-hidden px-4 text-[length:var(--text-ui)] transition-all duration-300",
                  heroInView && "pointer-events-none max-w-0 px-0 opacity-0",
                )}
                aria-hidden={heroInView || undefined}
                tabIndex={heroInView ? -1 : undefined}
              >
                Book a chat
              </BookChatLink>
              <button
                type="button"
                className="grid size-11 place-items-center text-purple"
                style={{ touchAction: "manipulation" }}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen(true)}
              >
                <span className="sr-only">Open menu</span>
                <span aria-hidden className="flex flex-col gap-1.5">
                  <span className="block h-0.5 w-5 bg-purple" />
                  <span className="block h-0.5 w-5 bg-purple" />
                  <span className="block h-0.5 w-5 bg-purple" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="mobile-menu min-[1200px]:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between">
            <span className="logo-chip">
              <Logo onNavigate={() => setOpen(false)} />
            </span>
            <button
              type="button"
              className="grid size-11 place-items-center text-white"
              style={{ touchAction: "manipulation" }}
              onClick={() => setOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <span aria-hidden className="text-3xl leading-none">
                ×
              </span>
            </button>
          </div>
          <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile">
            <NavLinks
              menu
              active={active}
              onNavigate={(id) => {
                setActive(id);
                pendingSection.current = id;
                setOpen(false);
              }}
            />
            <BookChatLink size="sm" className="mt-4 h-11 min-h-11 w-full text-[length:var(--text-ui)]" onClick={() => setOpen(false)}>
              Book a chat
            </BookChatLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
