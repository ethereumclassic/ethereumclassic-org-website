import { describe, expect, it } from "vitest";
import { isListed, providerFor, rpcProviderRefs } from "../../src/components/data/rpc-providers";

const project = (title: string, endpoint: string, status?: string) => ({
  title,
  url: `/${title.toLowerCase()}/`,
  data: {
    categories: ["rpc"],
    rpc: { endpoints: [{ url: endpoint }] },
    ...(status ? { lifecycle: { status } } : {}),
  },
});

const providers = rpcProviderRefs([
  project("Gone", "https://etc.gone.example/", "retired"),
  project("Here", "https://etc.here.example"),
]);

describe("isListed", () => {
  it("leaves out a retired project's endpoint while it is down", () => {
    expect(isListed({ url: "https://etc.gone.example", up: false }, providers)).toBe(false);
    expect(isListed({ url: "wss://etc.gone.example", up: false }, providers)).toBe(false);
  });

  it("lists it again once a check finds it up", () => {
    expect(isListed({ url: "https://etc.gone.example", up: true }, providers)).toBe(true);
  });

  it("keeps a running project's endpoint while it is down", () => {
    expect(isListed({ url: "https://etc.here.example", up: false }, providers)).toBe(true);
  });

  it("goes by the exact address, so another host on the domain stays", () => {
    const url = "https://other.gone.example";
    expect(providerFor(url, providers)?.title).toBe("Gone");
    expect(isListed({ url, up: false }, providers)).toBe(true);
  });

  it("keeps an endpoint with no project page, as Chainlist adds it", () => {
    expect(isListed({ url: "https://rpc.new.example", up: false }, providers)).toBe(true);
  });
});
