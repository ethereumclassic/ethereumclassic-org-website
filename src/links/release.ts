export function isRelease(url: string | undefined): boolean {
  return !!url && /^https:\/\/github\.com\/[^/]+\/[^/]+\/releases\/tag\//.test(url);
}

/**
 * A second guard beside GitHub's prerelease flag, for projects that publish test builds as full
 * releases.
 */
export const isPrerelease = (tag: string) =>
  /(?:^|[-._])(?:rc|beta|alpha|snapshot|nightly|unstable|dev)(?:[-._]?\d*)?(?:$|[-._])/i.test(tag);
