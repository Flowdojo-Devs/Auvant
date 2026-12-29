"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Button from "@/components/ui/Button";
import { PRODUCTS } from "./ProductPreviews";
import s from "../sections/scenario/scenario.module.css";

const navItems = [
  { href: "/industries", label: "Industries" },
  { label: "Product", menu: true },
  { href: "/platform", label: "Platform" },
  { href: "/insights", label: "Insights" },
  { href: "/about-us", label: "About Us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [hovered, setHovered] = useState(0);
  const pathname = usePathname();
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

  // close the Product menu after any navigation, and on Escape
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setProductOpen(false);
  }
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setProductOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(
    () => () => {
      tlRef.current?.kill();
      window.lenisCustomStart?.();
    },
    [],
  );

  return (
    <header className="sticky top-0 z-50 w-full" onMouseLeave={() => setProductOpen(false)}>
      <div className="relative z-50 bg-background py-3">
        <Container className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" aria-label="Auvant home" className="flex shrink-0">
            <Image src="/images/auvant-logo.svg" alt="Auvant" width={105} height={20} priority className="w-full max-w-[6.534rem]" />
          </Link>
          <span className="hidden border-l border-border py-1.5 large:block" aria-hidden="true" />
          <nav className="hidden items-center gap-6 large:flex">
            {navItems.map((item) =>
              item.menu ? (
                <button
                  key={item.label}
                  type="button"
                  aria-expanded={productOpen}
                  aria-controls="product-menu"
                  onMouseEnter={() => setProductOpen(true)}
                  onFocus={() => setProductOpen(true)}
                  onClick={() => setProductOpen((open) => !open)}
                  className="link-underline flex cursor-pointer items-center gap-1 text-small text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                  <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform duration-300 ${productOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" /></svg>
                </button>
              ) : (
                <Link key={item.label} href={item.href} onMouseEnter={() => setProductOpen(false)} className="link-underline text-small text-muted transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="hidden items-center gap-2 large:flex">
          <Link href="/contact" className="text-small rounded-chip p-2 font-medium text-muted transition-colors hover:text-foreground">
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

      {/* Product menu (desktop): names on the left, a preview of the hovered page on the right */}
      <div
        id="product-menu"
        data-open={productOpen ? "" : undefined}
        className="invisible absolute inset-x-0 top-full z-40 hidden -translate-y-2 border-t border-border bg-background opacity-0 shadow-[0_1.5rem_2rem_-1rem_#0000001a] transition-[opacity,translate,visibility] duration-300 data-[open]:visible data-[open]:translate-y-0 data-[open]:opacity-100 large:block"
      >
        <Container className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] gap-8 py-6">
          <ul className="flex flex-col gap-1">
            {PRODUCTS.map((item, i) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  className={`group flex items-center justify-between gap-4 rounded-lg border p-4 transition-colors ${hovered === i ? "border-border bg-white" : "border-transparent"}`}
                >
                  <span className="flex flex-col gap-1"><span className="font-heading text-[1.25rem] leading-none">{item.title}</span><span className="max-w-[20rem] text-body text-muted">{item.text}</span></span>
                  <span className={`text-muted transition-transform duration-300 ${hovered === i ? "translate-x-1 text-foreground" : ""}`} aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={`${s.panel} min-h-[15rem]`} data-tone={PRODUCTS[hovered].tone} aria-hidden="true">
            <div key={hovered} className="flex w-full justify-center" style={{ animation: "menu-preview 0.4s ease both" }}>{PRODUCTS[hovered].preview}</div>
          </div>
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
            {navItems.map((item) =>
              item.menu ? (
                <li key={item.label} className="overflow-hidden border-b border-white/10 py-2 first:border-t">
                  <p className="mobile-nav-link-text block pt-4 pb-1 font-heading text-[1.5rem] leading-[1.2]">{item.label}</p>
                  <ul className="mobile-nav-link-text flex flex-col pb-2">
                    {PRODUCTS.map((product) => (
                      <li key={product.title}><Link href={product.href} onClick={() => setOpen(false)} className="block py-1.5 text-large text-white/70 transition-colors hover:text-white">{product.title}</Link></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label} className="overflow-hidden border-b border-white/10 py-2 first:border-t">
                  <Link href={item.href} onClick={() => setOpen(false)} className="mobile-nav-link-text block pt-4 pb-3 font-heading text-[1.5rem] leading-[1.2] transition-colors hover:text-secondary">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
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
