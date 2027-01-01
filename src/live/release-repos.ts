// Each client here also needs a feed source in content/feeds/sources/, which writes its News
// items.

export interface FollowedClient {
  id: string;
  name: string;
  repo: string;
  /**
   * Linux x86-64 archive and checksum file names. {tag} is the release tag, {version} the tag
   * without v, {file} the archive, * a hex commit. Without sums, the release has no checksum file.
   */
  files?: { archive: string; sums?: string };
}

export const followedClients: readonly FollowedClient[] = [
  { id: "besu", name: "Besu", repo: "besu-eth/besu" },
  {
    id: "besu-etc-plugin",
    name: "Betc",
    repo: "besu-etc/besu-etc-plugin",
    files: { archive: "besu-etc-{tag}.tar.gz", sums: "{file}.sha256" },
  },
  {
    id: "core-geth",
    name: "Core-Geth",
    repo: "etclabscore/core-geth",
    files: { archive: "core-geth-linux-{tag}.zip", sums: "{file}.sha256" },
  },
  {
    id: "fukuii",
    name: "Fukuii",
    repo: "chippr-robotics/fukuii",
    files: { archive: "fukuii-{version}.tgz", sums: "SHA256SUMS.txt" },
  },
  {
    id: "geth-classic",
    name: "Getc",
    repo: "go-ethereum-classic/go-ethereum-classic",
    files: { archive: "geth-linux-amd64-{version}-*.tar.gz", sums: "checksums.txt" },
  },
  {
    id: "nethermind-etc-plugin",
    name: "Netc",
    repo: "nethermindEtc/nethermind-etc-plugin",
    files: { archive: "nethermind-etc-{tag}-linux-x64.zip", sums: "SHA256SUMS" },
  },
  {
    id: "retc",
    name: "Retc",
    repo: "reth-etc/retc",
    files: { archive: "retc-{tag}-x86_64-unknown-linux-gnu.tar.gz" },
  },
];
