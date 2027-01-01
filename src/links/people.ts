// Keep this free of imports, since the route list, the site tree and the page's data all read it.

export const peopleViews = ["all", "roles", "contributors", "authors", "organizations"] as const;
export type PeopleView = (typeof peopleViews)[number];

export const peopleFilters = peopleViews.filter(
  (view): view is Exclude<PeopleView, "all"> => view !== "all",
);

export const peopleRoute = "/people";

export const peopleViewRoute = (view: PeopleView): string =>
  view === "all" ? peopleRoute : `${peopleRoute}/${view}`;

export const peopleRoutes: readonly string[] = peopleViews.map(peopleViewRoute);
