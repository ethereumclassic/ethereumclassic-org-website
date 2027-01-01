import { useEffect, useId, useState } from "react";
import {
  defaultInk,
  luma,
  type NeoMode,
  neoLogoFile,
  neoLogoSvg,
  normaliseHex,
} from "../../brand/neo-logo";
import { fill } from "../../i18n/format";
import { downloadLink, logoTileClass, tileLogo, tilesClass } from "./tiles";

const status = "basis-full text-small text-dim";

function groundsFor(ink: string): ("light" | "dark")[] {
  const l = luma(ink);
  if (l > 0.85) return ["dark"];
  if (l < 0.02) return ["light"];
  return ["light", "dark"];
}

export interface NeoVariantsProps {
  swatches: { id: string; hex: string; label: string }[];
  variants: { mode: NeoMode; label: string; href: string }[];
  strings: {
    colour: string;
    custom: string;
    customName: string;
    showing: string;
    noScript: string;
    onLight: string;
    onDark: string;
    svg: string;
  };
}

const dataUrl = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

export function NeoLogoVariants({ swatches, variants, strings }: NeoVariantsProps) {
  const [ink, setInk] = useState(defaultInk);
  const [hydrated, setHydrated] = useState(false);
  const customId = useId();
  useEffect(() => setHydrated(true), []);
  const picked = swatches.find((s) => s.hex === ink);
  const name = picked?.label ?? strings.customName;
  const pick = (value: string) => {
    const hex = normaliseHex(value);
    if (hex) setInk(hex);
  };

  return (
    <div className="neo-variants" data-ink={ink}>
      <fieldset
        className="my-v-4 flex min-w-0 flex-wrap items-center gap-x-4 gap-v-3 border-0 p-0"
        hidden={!hydrated}
      >
        <legend className="float-left p-0 font-semibold">{strings.colour}</legend>
        <div className="flex flex-wrap gap-x-2 gap-v-2">
          {swatches.map((s) => (
            <button
              key={s.id}
              type="button"
              className="size-sq-md cursor-pointer rounded-full border border-line aria-pressed:ring-2 aria-pressed:ring-head aria-pressed:ring-offset-2 aria-pressed:ring-offset-ink"
              data-swatch={s.id}
              aria-pressed={s.hex === ink}
              aria-label={`${s.label}, ${s.hex}`}
              title={`${s.label}, ${s.hex}`}
              style={{ background: s.hex }}
              onClick={() => setInk(s.hex)}
            />
          ))}
        </div>
        <label className="inline-flex items-center gap-2" htmlFor={customId}>
          {strings.custom}
          <input
            id={customId}
            type="color"
            className="h-control-md w-11 p-0"
            value={ink}
            onInput={(e) => pick(e.currentTarget.value)}
            onChange={(e) => pick(e.currentTarget.value)}
          />
        </label>
        <p className={status} aria-live="polite">
          {fill(strings.showing, { name, hex: ink })}
        </p>
      </fieldset>
      {!hydrated && <p className={status}>{strings.noScript}</p>}
      <ul className="grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-x-6 gap-v-6 p-0 *:m-0">
        {variants.map((v) => {
          const svg = neoLogoSvg(v.mode, ink);
          const href = ink === defaultInk ? v.href : dataUrl(svg);
          const grounds = groundsFor(ink);
          const one = grounds.length === 1;
          return (
            <li key={v.mode} data-variant={v.mode}>
              <div className={tilesClass(one)}>
                {grounds.map((ground) => (
                  <div
                    key={ground}
                    data-ground={ground}
                    className={logoTileClass(ground, one)}
                    title={ground === "light" ? strings.onLight : strings.onDark}
                  >
                    <span
                      className={`brand-svg ${tileLogo}`}
                      aria-hidden="true"
                      // biome-ignore lint/security/noDangerouslySetInnerHtml: neoLogoSvg builds it from fixed points and a colour normalised to #rrggbb.
                      dangerouslySetInnerHTML={{ __html: svg }}
                    />
                  </div>
                ))}
              </div>
              <p className="font-semibold">{v.label}</p>
              <a
                href={href}
                download={neoLogoFile(v.mode, ink)}
                data-download={v.mode}
                className={downloadLink}
              >
                {strings.svg}
                <span data-visually-hidden="" className="sr-only">{`, ${v.label}, ${ink}`}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
