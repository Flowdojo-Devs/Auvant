"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Button from "@/components/ui/Button";

const navItems = [
  { href: "/industries", label: "Industries" },
  { href: "/platform", label: "Platform" },
  { href: "/insights", label: "Insights" },
  { href: "/about-us", label: "About Us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const tlRef = useRef(null);

  // Built lazily on first open: the menu starts display:none, so tweens built
  // up front would cache a zero-size reference.
  const buildTimeline = () => {
    const menu = menuRef.current;
    const scrim = menu.querySelector(".mobile-menu-scrim");
    const layers = menu.querySelectorAll(".mobile-menu-layer");
    const links = menu.querySelectorAll(".mobile-nav-link-text");
    const content = menu.querySelectorAll(".mobile-menu-content");

    gsap.set(layers, { xPercent: 100 });
    gsap.set(links, { yPercent: 120 });
    gsap.set(content, { autoAlpha: 0 });

    return gsap
      .timeline({ paused: true, defaults: { ease: "power4.inOut" } })
      .to(scrim, { autoAlpha: 1, duration: 0.3 }, 0)
      .to(layers, { xPercent: 0, stagger: 0.1, duration: 0.6 }, 0)
      .to(content, { autoAlpha: 1, duration: 0.3 }, 0.3)
      .to(links, { yPercent: 0, stagger: 0.05, duration: 0.5 }, 0.35)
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
              <Link key={item.label} href={item.href} className="link-underline text-small text-muted transition-colors hover:text-foreground">
                {item.label}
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
          type="button"
          className="relative z-60 flex p-1 text-primary large:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setOpen(!isOpen)}
        >
          {/* the hamburger turns out as the cross turns in */}
          <span className="grid *:col-start-1 *:row-start-1 *:w-6 *:transition-[opacity,rotate] *:duration-300">
            <svg className={isOpen ? "rotate-90 opacity-0" : ""} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M2 4.75h20v1.5H2zM2 11.25h20v1.5H2zM2 17.75h20v1.5H2z" />
            </svg>
            <svg className={isOpen ? "" : "-rotate-90 opacity-0"} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z" />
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

        <nav className="absolute inset-y-0 right-0 isolate flex w-full flex-col justify-center overflow-hidden px-8 text-white">
          <div className="absolute inset-0 -z-10">
            <div className="mobile-menu-layer absolute inset-0 bg-secondary" />
            <div className="mobile-menu-layer absolute inset-0 bg-background-tertiary" />
          </div>

          <ul className="mobile-menu-content flex flex-col">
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

          <div className="mobile-menu-content mobile-nav-link-text mt-8">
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
