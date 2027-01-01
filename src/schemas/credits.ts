import { z } from "astro/zod";
import { entityId, isoDate } from "./fields";

export const creditRoles = [
  "author",
  "editor",
  "translator",
  "reviewer",
  "illustrator",
  "speaker",
  "source",
] as const;

export const creditOrigins = ["git", "pr", "manual"] as const;

export const creditEntryObject = z
  .object({
    person: entityId.optional(),
    github: z.string().min(1).optional(),
    name: z.string().min(1).optional(),
    role: z.enum(creditRoles),
    from: isoDate.optional(),
    to: isoDate.optional(),
    edits: z.number().int().nonnegative().optional(),
    origin: z.enum(creditOrigins).default("manual"),
    hash: z
      .string()
      .regex(/^[0-9a-f]{4,40}$/)
      .optional(),
    locale: z.string().optional(),
  })
  .strict();

export const creditEntry = creditEntryObject.superRefine((entry, ctx) => {
  const named = [entry.person, entry.github, entry.name].filter(Boolean).length;
  if (named !== 1) {
    ctx.addIssue({
      code: "custom",
      message: "a credit names exactly one of person, github or name",
    });
  }
});

export const creditsFile = z.array(creditEntry);

export type CreditEntry = z.output<typeof creditEntry>;
