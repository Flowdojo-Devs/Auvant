import Image from "next/image";
import s from "./TeamCard.module.css";

/**
 * <TeamCard photo="/images/about/partner-1.webp" name="…" role="…" />
 * The photo is a cut-out, so the green backdrop and glow are added here.
 */
export default function TeamCard({ photo, name, role }) {
  return (
    <div className="flex flex-col gap-4">
      <div className={s.frame}>
        <Image src={photo} alt={name} fill sizes="(min-width: 62rem) 22rem, 60vw" className={s.photo} />
        <Image src="/images/about/team-glow.svg" alt="" fill className={s.glow} />
      </div>
      <div className="flex flex-col gap-0.5">
        <h3 className="heading-h5 leading-[1.333] capitalize">{name}</h3>
        <p className="text-body text-muted">{role}</p>
      </div>
    </div>
  );
}
