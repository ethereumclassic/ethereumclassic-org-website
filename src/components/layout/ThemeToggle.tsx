import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "../ui/Icons";
import { IconButton } from "../ui/primitives";

export const THEME_KEY = "etc-theme";

export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

type Theme = "light" | "dark";

const resolved = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

const paintBar = () => {
  const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta && ink) meta.content = ink;
};

export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [theme, setTheme] = useState<Theme | undefined>(undefined);
  useEffect(() => {
    setTheme(resolved());
    if (resolved() === "light") paintBar();
  }, []);
  const flip = () => {
    const next: Theme = resolved() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private mode, the choice lasts for this page only.
    }
    paintBar();
    setTheme(next);
  };
  return (
    <IconButton
      variant="bare"
      size="md"
      data-theme-toggle=""
      data-ready={theme === undefined ? undefined : ""}
      onClick={flip}
      label={theme === "light" ? toDark : toLight}
      title={theme === "light" ? toDark : toLight}
    >
      <MoonIcon weight="tool" size="glyph" className="light:hidden" />
      <SunIcon weight="tool" size="glyph" className="hidden light:block" />
    </IconButton>
  );
}
