// No imports, so the route list in src/legacy/routes.ts and the query selection can share the
// rule.

const unlistedStatuses = new Set(["pending", "unlisted", "hidden", "scheduled", "gone"]);

export const isListedStatus = (status: string): boolean => !unlistedStatuses.has(status);

export const buildsStatus = (status: string): boolean =>
  status !== "hidden" && status !== "scheduled" && status !== "gone";
