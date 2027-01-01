import { fill } from "../../i18n/format";
import { embedUrl, providerNames, type VideoRef, watchUrl } from "../../links/video";
import { focusRing, linkQuiet } from "../ui/primitives";

export interface VideoProps extends VideoRef {
  title?: string;
  playLabel?: string;
  page?: { url: string; date?: string; label: string };
  still?: { src: string; width: number; height: number };
}

const figureClass = [
  "video not-prose my-v-8 [[data-video]_[data-page-body]>&]:mt-0",
  "[&_iframe]:block [&_iframe]:aspect-video [&_iframe]:h-auto [&_iframe]:w-full [&_iframe]:rounded-md [&_iframe]:border [&_iframe]:border-line",
].join(" ");

const linkClass = [
  "group relative grid aspect-video place-items-center overflow-hidden rounded-md border border-line bg-deep text-head no-underline",
  focusRing,
  "not-data-still:flex not-data-still:flex-col not-data-still:items-center not-data-still:justify-center not-data-still:gap-v-4 not-data-still:px-4 not-data-still:py-v-4",
].join(" ");

const playClass = [
  "absolute top-1/2 left-1/2 size-sq-2xl -translate-1/2",
  "group-not-data-still:static group-not-data-still:order-first group-not-data-still:flex-none group-not-data-still:translate-none",
].join(" ");

export function Video(props: VideoProps) {
  const { provider, id, title, page, still } = props;
  const { playLabel = "Play: {title}" } = props;
  const href = watchUrl(props);
  const embed = embedUrl(props);
  const label = title ?? providerNames[provider] ?? provider;
  return (
    <figure
      className={figureClass}
      data-directive="video"
      data-provider={provider}
      data-video-id={id}
      data-embed={embed}
    >
      {href ? (
        <a
          href={href}
          rel="noopener"
          data-video-link=""
          aria-label={fill(playLabel, { title: label })}
          data-still={still ? "" : undefined}
          className={linkClass}
        >
          {still ? (
            <img
              src={still.src}
              alt=""
              width={still.width}
              height={still.height}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 m-0 size-full rounded-none object-cover"
            />
          ) : null}
          <span
            data-video-title=""
            className="m-0 max-w-[80%] text-center font-serif text-[1.375rem]/[1.25] font-light group-data-still:sr-only"
          >
            {label}
          </span>
          <svg
            data-play=""
            viewBox="0 0 56 56"
            aria-hidden="true"
            focusable="false"
            className={playClass}
          >
            <circle
              cx="28"
              cy="28"
              r="27.5"
              className="fill-ink-glass stroke-head stroke-hairline group-hover:stroke-accent"
            />
            <path d="M23 19.5v17l14-8.5Z" className="fill-head" />
          </svg>
        </a>
      ) : (
        <span data-video-title="">{label}</span>
      )}
      {page ? (
        <figcaption className="mt-v-2.5 text-meta text-dim">
          <a href={page.url} className={linkQuiet}>
            {page.label}
          </a>
          {page.date ? (
            <>
              {", "}
              <time dateTime={page.date}>{page.date}</time>
            </>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export interface VideoGoneProps {
  text: string;
  archived?: { href: string; label: string };
}

export function VideoGone({ text, archived }: VideoGoneProps) {
  return (
    <p data-video-gone="" data-pagefind-ignore="" className="not-prose my-v-8 text-meta text-dim">
      {text}
      {archived ? (
        <>
          {" "}
          <a href={archived.href} rel="noopener nofollow" className={linkQuiet}>
            {archived.label}
          </a>
        </>
      ) : null}
    </p>
  );
}
