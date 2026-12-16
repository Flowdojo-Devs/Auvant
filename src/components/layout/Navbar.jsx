"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Button from "@/components/ui/Button";

// Pages without a design or route yet point to "#".
const navItems = [
  { href: "#", label: "Advisory" },
  { href: "/industries", label: "Industries" },
  { href: "/platform", label: "Platform", caret: true },
  { href: "/insights", label: "Insights" },
  { href: "/about-us", label: "About Us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const tlRef = useRef(null);

  // Built lazily on first open: the menu starts display:none, so tweens built
  // up front would cache a zero-size reference.
  const buildTimeline = () => {
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    const scrim = menu.querySelector(".mobile-menu-scrim");
    const layers = menu.querySelectorAll(".mobile-menu-layer");
    const links = menu.querySelectorAll(".mobile-nav-link-text");
    const label = toggle.querySelectorAll(".menu-toggle-text");
    const icon = toggle.querySelector(".menu-toggle-icon");

    gsap.set(layers, { xPercent: 100 });
    gsap.set(links, { yPercent: 120 });

    return gsap
      .timeline({ paused: true, defaults: { ease: "power4.inOut" } })
      .to(scrim, { autoAlpha: 1, duration: 0.3 }, 0)
      .to(layers, { xPercent: 0, stagger: 0.08, duration: 0.5 }, 0)
      .to(label, { yPercent: -100, duration: 0.4 }, 0)
      .to(icon, { rotate: 315, duration: 0.4 }, 0)
      .to(links, { yPercent: 0, stagger: 0.05, duration: 0.5 }, 0.25)
      .eventCallback("onReverseComplete", () =>
        menu.classList.add("hidden"),
      );
  };

  const setOpen = (open) => {
    setIsOpen(open);
    const menu = menuRef.current;
    if (!menu) return;

    if (open) {
      menu.classList.remove("hidden");
      if (!tlRef.current) tlRef.current = buildTimeline();
      tlRef.current.play();
      window.lenisCustomStop?.();
    } else {
      tlRef.current?.reverse();
      window.lenisCustomStart?.();
    }
  };

  useEffect(
    () => () => {
      tlRef.current?.kill();
      window.lenisCustomStart?.();
    },
    [],
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="relative z-50 bg-background py-3">
        <Container className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" aria-label="Auvant home" className="flex shrink-0">
            <Image src="/images/auvant-logo.svg" alt="Auvant" width={105} height={20} priority className="w-full max-w-[6.534rem]" />
          </Link>
          <span className="hidden border-l border-border py-1.5 large:block" aria-hidden="true" />
          <nav className="hidden items-center gap-6 large:flex">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="text-small flex items-center gap-1 text-muted transition-colors hover:text-foreground">
                {item.label}
                {item.caret ? <Image src="/images/caret-down.svg" alt="" width={12} height={12} className="w-full max-w-3" /> : null}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 large:flex">
          <Link href="#" className="text-small rounded-chip p-2 font-medium text-muted transition-colors hover:text-foreground">
            Log In
          </Link>
          <Button text="Book a Demo" link="/contact" size="sm" caret />
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="relative z-60 flex items-center gap-2 rounded-full bg-primary py-1.5 pl-4 pr-1.5 text-sm font-medium text-white large:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setOpen(!isOpen)}
        >
          <span className="relative block max-h-[1lh] overflow-hidden whitespace-nowrap">
            <span className="menu-toggle-text block leading-4">Menu</span>
            <span className="menu-toggle-text block leading-4">Close</span>
          </span>
          <span className="flex items-center justify-center rounded-full bg-white/10 p-2">
            <svg
              className="menu-toggle-icon w-[0.75rem] origin-center"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path d="M7.33 16V0h1.34v16H7.33Z" fill="currentColor" />
              <path d="M16 8.67H0V7.33h16v1.34Z" fill="currentColor" />
            </svg>
          </span>
        </button>
      </Container>
      </div>

      <div
        ref={menuRef}
        className="fixed inset-0 z-40 hidden"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu-scrim absolute inset-0 bg-black/50 opacity-0" />

        <nav className="absolute inset-y-0 right-0 flex w-full flex-col justify-center overflow-hidden bg-background-tertiary px-8 text-white">
          <div className="absolute inset-0 -z-10">
            <div className="mobile-menu-layer absolute inset-0 bg-secondary" />
            <div className="mobile-menu-layer absolute inset-0 bg-background-tertiary" />
          </div>

          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="overflow-hidden border-b border-white/10 py-2 first:border-t"
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link-text block py-3 font-heading text-4xl leading-none transition-colors hover:text-secondary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mobile-nav-link-text mt-8">
            <Button
              link="/contact"
              text="Book a Demo"
              variant="secondary"
              caret
              onClick={() => setOpen(false)}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
