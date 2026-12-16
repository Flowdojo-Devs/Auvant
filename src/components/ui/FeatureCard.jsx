import Image from "next/image";
import s from "./FeatureCard.module.css";

/**
 * <FeatureCard icon="/images/about/gear.svg" title="…" text="…" />
 * White at rest; green on hover, or while a parent with data-hover-group is hovered.
 */
export default function FeatureCard({ icon, title, text }) {
  return (
    <div className={s.card}>
      <span className={s.icon}>
        <Image src={icon} alt="" width={24} height={24} />
      </span>
      <div className="flex flex-col gap-3">
        <h3 className={`heading-h5 capitalize ${s.title}`}>{title}</h3>
        <p className={`text-body ${s.text}`}>{text}</p>
      </div>
    </div>
  );
}
