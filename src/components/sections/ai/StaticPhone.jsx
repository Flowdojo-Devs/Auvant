import Image from "next/image";

/**
 * The phone as a picture, for screens narrower than 75rem: the 3D model (PhoneCanvas) is not drawn there because it would lag.
 * Rendered from the same model, one image per scene (0 hero, 1 ask, 2 features, 3 dashboard). Put it inside a `relative` slot.
 */
export default function StaticPhone({ n, priority = false, className = "" }) {
  // the shadow sits on the wrapper so a mask on the picture (the hero's fade) does not cut it off
  return (
    <div className="absolute inset-0 large:hidden [filter:drop-shadow(0_0.5rem_0.75rem_rgb(0_0_0/0.28))_drop-shadow(0_1.5rem_2rem_rgb(0_0_0/0.3))]">
      <Image
        src={`/images/ai/phone-${n}.webp`}
        alt=""
        fill
        priority={priority}
        sizes={n === 3 ? "(min-width: 48rem) 58rem, 100vw" : "(min-width: 48rem) 14rem, 11rem"}
        aria-hidden="true"
        className={`object-contain ${className}`}
      />
    </div>
  );
}
