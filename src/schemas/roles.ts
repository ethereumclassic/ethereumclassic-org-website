import { z } from "astro/zod";
import { entityId, isoDate, url } from "./fields";

export type RoleScope = "github-org" | "github-team" | "github-repo" | "other";

export const roleKindScopes = {
  "ecip-editor": "github-repo",
  "github-org-owner": "github-org",
  "github-org-member": "github-org",
  "github-team-member": "github-team",
  "github-repo-admin": "github-repo",
  "github-repo-maintainer": "github-repo",
  "code-owner": "github-repo",
  "client-maintainer": "github-repo",
  "release-signer": "other",
  "multisig-signer": "other",
  "domain-holder": "other",
  "account-holder": "other",
} as const satisfies Record<string, RoleScope>;

export type RoleKind = keyof typeof roleKindScopes;

export const roleKinds = Object.keys(roleKindScopes) as [RoleKind, ...RoleKind[]];

const githubLogin = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/;
const githubPair = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\/[A-Za-z0-9._-]+$/;

const scopePatterns: Record<RoleScope, RegExp> = {
  "github-org": githubLogin,
  "github-team": githubPair,
  "github-repo": githubPair,
  other: /\S/,
};

const scopeHints: Record<RoleScope, string> = {
  "github-org": "an org login, ethereumclassic",
  "github-team": "org/team, ethereumclassic/core-developers",
  "github-repo": "org/repo, ethereumclassic/ECIPs",
  other: "the thing the role is over, as the source names it",
};

export const roleObject = z
  .object({
    kind: z.enum(roleKinds),
    scope: z.string().min(1),
    entity: entityId.optional(),
    source: url,
    checked: isoDate,
    since: isoDate.optional(),
    until: isoDate.optional(),
  })
  .strict();

export const roleSchema = roleObject.superRefine((role, ctx) => {
  const shape = roleKindScopes[role.kind];
  if (!scopePatterns[shape].test(role.scope)) {
    ctx.addIssue({
      code: "custom",
      path: ["scope"],
      message: `a ${role.kind} scope is ${scopeHints[shape]}`,
    });
  }
  if (role.since && role.until && role.since > role.until) {
    ctx.addIssue({ code: "custom", path: ["until"], message: "until comes before since" });
  }
  if (role.since && role.since > role.checked) {
    ctx.addIssue({ code: "custom", path: ["since"], message: "since is after the checked day" });
  }
});

export type Role = z.output<typeof roleObject>;

export const isCurrent = (role: Pick<Role, "until">): boolean => role.until === undefined;

export function scopeUrl(role: Pick<Role, "kind" | "scope">): string | undefined {
  const shape: RoleScope = roleKindScopes[role.kind];
  if (shape === "github-org" || shape === "github-repo") return `https://github.com/${role.scope}`;
  if (shape === "github-team") {
    const [org, team] = role.scope.split("/");
    return `https://github.com/orgs/${org}/teams/${team}`;
  }
  return undefined;
}
