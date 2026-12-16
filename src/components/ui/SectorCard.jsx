import Image from "next/image";
import Link from "next/link";
import s from "./SectorCard.module.css";

/** <SectorCard icon="/…svg" title text tags={[]} link="#" /> — put it in a grid cell. */
export default function SectorCard({ icon, title, text, tags = [], link = "#", linkText = "More Details" }) {
  return (
    <Link href={link} className={s.card}>
      {/* only this inner box tilts, so the cell and its neighbours never move */}
      <div className={s.face}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <span className={s.icon}>
                <Image src={icon} alt="" width={12} height={12} />
              </span>
              <h3 className={s.title}>{title}</h3>
            </div>
            <p className={s.text}>{text}</p>
          </div>
          <ul className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <li key={tag} className={s.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <span className={s.more}>
          {linkText}
          <Image src="/images/insights/caret-green.svg" alt="" width={16} height={16} />
        </span>
      </div>
    </Link>
  );
}
