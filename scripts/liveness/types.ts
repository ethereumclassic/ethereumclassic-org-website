// Where a run is kept, and what a check of one site records.

/** The last run's evidence. Only history.ts keeps anything in git. */
export const livenessDir = ".cache/liveness";

export interface PageProbe {
  url: string;
  dns?: string;
  status?: number;
  error?: string;
  finalUrl?: string;
  title?: string;
  parked?: string;
  /** The registrable domain the page ended on, when it is not the listed one. */
  offsite?: string;
  mentionsEtc?: boolean;
  bytes?: number;
}

export interface RepoProbe {
  repo: string;
  status?: number;
  error?: string;
  archived?: boolean;
  lastCommit?: string;
}

export interface Signal {
  strength: "strong" | "weak";
  text: string;
}

export interface Probe {
  checkedOn: string;
  page?: PageProbe;
  /** The site's front page, when the listed link is deeper. */
  root?: PageProbe;
  repos: RepoProbe[];
  social?: { url: string; result: string; gone?: boolean };
  archive?: { status: string; snapshot?: string; snapshotAt?: string };
  /** The newest Wayback capture that answered 200, YYYY-MM-DD. */
  waybackLastOk?: string;
  waybackError?: string;
  signals: Signal[];
  suggestion: "active" | "retired" | "review";
}
