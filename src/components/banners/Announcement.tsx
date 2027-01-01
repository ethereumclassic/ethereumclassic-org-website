import { ArrowRightIcon } from "../ui/Icons";
import { cx, focusRing } from "../ui/primitives";
import type { AnnouncementProps } from "./announcements";

const glow =
  "shadow-[0_0_18px_color-mix(in_srgb,var(--info)_35%,transparent),inset_0_0_18px_color-mix(in_srgb,var(--info)_12%,transparent)] light:shadow-[0_0_18px_color-mix(in_srgb,var(--info)_25%,transparent),inset_0_0_16px_color-mix(in_srgb,var(--info)_10%,transparent)]";

const tight = "max-[345px]:px-2";

export function Announcement({
  id,
  href,
  label,
  short,
  mark,
  message,
  shortMessage,
  hero = false,
}: AnnouncementProps & { hero?: boolean }) {
  return (
    <a
      href={href}
      data-announcement={id}
      data-pagefind-ignore=""
      className={cx(
        "group relative isolate items-stretch border border-info text-meta font-semibold tracking-[0.02em] text-head! no-underline!",
        "light:bg-[color-mix(in_srgb,white_82%,var(--info))]",
        hero
          ? "inline-flex whitespace-nowrap bg-[color-mix(in_srgb,var(--ink)_78%,transparent)] backdrop-blur-md"
          : "flex bg-[color-mix(in_srgb,var(--info)_12%,var(--ink))]",
        glow,
        focusRing,
      )}
    >
      <span
        className={cx(
          "flex flex-none items-center gap-2 bg-info px-3 py-2 text-ui font-medium tracking-normal whitespace-nowrap text-black transition-colors light:text-white",
          hero && tight,
          "group-hover:bg-[color-mix(in_srgb,var(--info)_72%,white)]",
        )}
      >
        <img
          src={mark}
          alt=""
          className="-mt-0.5 h-5 w-3 rounded-none object-contain light:invert"
        />
        <span className={cx(hero && "max-[430px]:hidden [@media(max-height:700px)]:hidden")}>
          {label}
        </span>
        {hero ? (
          <span className="hidden max-[430px]:inline [@media(max-height:700px)]:inline">
            {short}
          </span>
        ) : null}
      </span>
      <span
        className={cx("flex flex-1 items-center gap-3 px-3 py-2", hero ? tight : "justify-between")}
      >
        {hero ? (
          <>
            <span className="max-[600px]:hidden">{message}</span>
            <span className="hidden max-[600px]:inline">{shortMessage}</span>
          </>
        ) : (
          message
        )}
        {hero ? null : (
          <ArrowRightIcon className="flex-none text-info transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:rtl:group-hover:-translate-x-0.5" />
        )}
      </span>
    </a>
  );
}
