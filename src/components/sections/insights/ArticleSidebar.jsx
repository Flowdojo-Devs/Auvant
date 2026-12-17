"use client";

import { useEffect, useState } from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const SHARE = [
  { label: "Facebook", Icon: FaFacebookF, url: (page) => `https://www.facebook.com/sharer/sharer.php?u=${page}` },
  { label: "LinkedIn", Icon: FaLinkedinIn, url: (page) => `https://www.linkedin.com/sharing/share-offsite/?url=${page}` },
  { label: "X", Icon: FaXTwitter, url: (page) => `https://twitter.com/intent/tweet?url=${page}` },
];

const LABEL = "text-large border-l-2 border-green py-1 pl-3 font-medium text-primary";

/** Table of contents (the article's h2s, the one being read is marked) and share buttons. */
export default function ArticleSidebar({ headings }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    // the last heading to pass the upper third of the screen is the one being read
    const update = () => {
      const passed = headings.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight / 3);
      setActive((passed.at(-1) ?? headings[0])?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);

  const share = (url) => window.open(url(encodeURIComponent(window.location.href)), "_blank", "noopener,noreferrer");

  return (
    <aside className="flex flex-col gap-8 large:sticky large:top-24 large:self-start">
      <nav aria-label="Table of contents" className="flex flex-col gap-4">
        <p className={LABEL}>Table of Contents</p>
        <ul className="flex flex-col">
          {headings.map(({ id, text }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === active ? "location" : undefined}
                className="text-large block px-3 py-2 text-muted transition-colors hover:text-primary aria-[current]:font-medium aria-[current]:text-green"
              >
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-4 border-t border-border pt-8">
        <p className={LABEL}>Share This Post</p>
        <div className="flex gap-3">
          {SHARE.map(({ label, Icon, url }) => (
            <button
              key={label}
              type="button"
              aria-label={`Share on ${label}`}
              onClick={() => share(url)}
              className="flex cursor-pointer rounded-md border border-border bg-white p-2.5 text-muted transition-colors hover:border-green hover:text-green"
            >
              <Icon className="size-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
