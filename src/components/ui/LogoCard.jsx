import Image from "next/image";
import s from "./LogoCard.module.css";

/**
 * <LogoCard logo={{ src, width, height }} name="Coinbase" />
 * Any one-colour logo with a transparent background: it turns white on hover.
 */
export default function LogoCard({ logo, name }) {
  return (
    <div className={s.card}>
      <Image src={logo.src} alt={name} width={logo.width} height={logo.height} className={s.logo} style={{ maxWidth: `min(80%, ${logo.width / 16}rem)` }} />
    </div>
  );
}
