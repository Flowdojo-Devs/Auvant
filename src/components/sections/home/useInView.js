import { useEffect, useState } from "react";

/** True while the referenced element is on screen. */
export default function useInView(ref) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setInView(entries.at(-1).isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}
