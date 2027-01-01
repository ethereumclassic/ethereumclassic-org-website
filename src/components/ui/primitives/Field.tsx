import type { InputHTMLAttributes, ReactNode } from "react";
import { cx, type Hooks } from "./cx";
import { focusWithinRing } from "./focus";

export const fieldSizes = ["md", "lg"] as const;

export type FieldSize = (typeof fieldSizes)[number];

const box: Record<FieldSize, string> = {
  md: "h-control-md gap-1 rounded-md py-0 ps-2 pe-control-inset",
  lg: "h-control-lg gap-1 rounded-lg py-v-1.5 ps-4 pe-1.5 text-dek",
};

const input: Record<FieldSize, string> = {
  md: "h-full py-0",
  lg: "h-full py-0",
};

export interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: FieldSize;
  leading?: ReactNode;
  trailing?: ReactNode;
  boxClassName?: string;
  hooks?: Hooks;
}

export function Field({
  size = "md",
  leading,
  trailing,
  boxClassName,
  hooks,
  className,
  ...rest
}: FieldProps) {
  return (
    <div
      className={cx(
        "flex items-center border border-line bg-field text-head",
        focusWithinRing,
        "has-disabled:cursor-not-allowed has-disabled:opacity-disabled",
        box[size],
        boxClassName,
      )}
      {...hooks}
    >
      {leading}
      <input
        className={cx(
          "min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 text-head placeholder:text-dim focus-visible:outline-none disabled:opacity-100",
          input[size],
          className,
        )}
        {...rest}
      />
      {trailing}
    </div>
  );
}
