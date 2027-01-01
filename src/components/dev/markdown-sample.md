## A Second-Level Heading

This sample goes through everything Markdown on this site can produce. It is imported by the knobs playground under `astro dev` only, and it runs through the same processor and plugins as the posts and the wiki, so the heading ids, the heading anchors, the figures, the footnotes and the directives are the real ones.

A paragraph carries a link to [another page on the site](/core-geth/), a link to [a page that is still a stub](/ecip-1046/), a link to [another site](https://ethereumclassic.org/) and one written as raw HTML with the mark of a link that leaves, <a href="https://github.com/ethereumclassic" rel="noopener">the organisation on GitHub</a>. A bare address becomes a link too, https://ecips.ethereumclassic.org/ for one. Text can be **bold**, *italic*, ***both***, ~~struck through~~ or `inline code`, and a key reads as a key, press <kbd>/</kbd> to search or <kbd>Ctrl</kbd> + <kbd>K</kbd> for the same. Quotes "curl" and three dots become an ellipsis... as smart punctuation has it.

A second paragraph follows the first so the space between two of them shows. It is long enough to wrap at the measure on a wide screen, which is where the line height, the colour of body copy and the width of the column can be judged against the headings above and below it. H<sub>2</sub>O and E = mc<sup>2</sup> set a subscript and a superscript.

### A Third-Level Heading

Lists nest, and each level takes its own marker.

- Proof of work secures the chain
  - Etchash since the Thanos fork
    - Epochs of 60,000 blocks, twice as long as before
  - A fixed monetary policy
- The EVM runs the contracts
- A list item can run long enough to wrap onto a second line, so the hanging indent under the marker shows as well as the gap to the next item

1. Download a client
2. Start it with the Classic flag
   1. Wait for the first peers
   2. Watch the sync catch up
3. Check the head block against an explorer

A task list ticks what is done.

- [x] Install Core-Geth
- [x] Sync the chain
- [ ] Open the RPC port
- [ ] Point a wallet at the node

#### A Fourth-Level Heading

A quotation keeps its source's own words, with the citation under it.

> Blockchains are going to rule the world, providing a mechanism for scaling social and economic cooperation to an unprecedented level — a truly global scale.
>
> <cite>A Crypto-Decentralist Manifesto, 2016-07-11</cite>

A quotation can hold more than a paragraph.

> Not all blockchains are created equal. There are three key characteristics that make scalable blockchain-enabled cooperation possible: openness, neutrality and immutability.
>
> - Openness is necessary
> - Neutrality is necessary
> - Immutability is necessary

<blockquote class="pull">
<p>Code is law.</p>
</blockquote>

##### A Fifth-Level Heading

Code blocks name their language and scroll sideways where a line runs long.

```bash
# Run a node on Ethereum Classic
docker run -d --name core-geth -v "$HOME/.ethereum-classic:/root/.ethereum" -p 30303:30303 -p 8545:8545 etclabscore/core-geth:latest --classic --http --http.addr 0.0.0.0 --http.api eth,net,web3 --syncmode snap
```

```ts
interface Block {
  number: bigint;
  hash: `0x${string}`;
  timestamp: number;
}

export async function headBlock(rpc: string): Promise<Block> {
  const response = await fetch(rpc, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getBlockByNumber", params: ["latest", false] }),
  });
  return (await response.json()).result;
}
```

```json
{ "chainId": 61, "networkId": 1, "name": "Ethereum Classic", "symbol": "ETC", "decimals": 18 }
```

```
A block with no language is plain text.
```

###### A Sixth-Level Heading

A table lines its figures up at the end of their columns.

| Fork | Block | Date | DAG Size | Era Reward |
| :-- | --: | :-: | --: | --: |
| Atlantis | 8,772,000 | 2019-09-12 | 3.1 GB | 4.096 ETC |
| Agharta | 9,573,000 | 2020-01-11 | 3.4 GB | 4.096 ETC |
| Phoenix | 10,500,839 | 2020-05-31 | 3.7 GB | 3.2768 ETC |
| Thanos | 11,700,000 | 2020-11-28 | 2.5 GB | 3.2768 ETC |
| Magneto | 13,189,133 | 2021-07-23 | 2.9 GB | 3.2768 ETC |

A cell can hold `code`, a [link](/thanos/) and **bold**.

| Flag | What It Does |
| --- | --- |
| `--classic` | Joins [Ethereum Classic](/core-geth/) and not Ethereum |
| `--mordor` | Joins the **test network** |

## Figures

An image alone in its paragraph becomes a figure, and its title is the caption.

![The statue of the landing page](../../assets/landing/statue/hero-light.webp "A figure with its caption, drawn from an image alone in its paragraph.")

An image with only an alt text takes the alt as its caption.

![An image from the public folder, kept as written.](/etc-social-card.png)

A video is a still with a play button, and nothing loads from the provider before a click.

::video{provider=youtube id=7QVY5-arvPQ}

## Directives

A list of pages, drawn from the content graph.

::list{type=fork sort=block order=desc limit=4}

A see-also line, the way the FAQ pages close an answer.

::see-also{ids="ecip-1099 core-geth"}

The fork timeline, between two dates.

::fork-timeline{chain=etc from=2019-01-01 to=2021-12-31}

## Notes and Folds

A sentence can carry a footnote[^policy], and a second one[^etchash] shows how two of them number. The notes gather in their own section at the end of the article.

[^policy]: The fixed monetary policy is ECIP-1017, which cuts the block reward by a fifth every five million blocks.
[^etchash]: Etchash is Ethash with the epoch doubled to 60,000 blocks, which is what [ECIP-1099](/ecip-1099/) changed.

<details>
<summary>A fold, shut until it is pressed</summary>

The text inside a fold is Markdown too, with **bold**, a [link](/core-geth/) and a list.

- One
- Two

| Client | Language |
| --- | --- |
| Core-Geth | Go |
| Besu | Java |

</details>

A rule separates two parts of an article.

---

A definition list is not Markdown here, so it is written as HTML.

<dl>
<dt>Finality</dt>
<dd>The point after which a transaction cannot be undone.</dd>
<dt>Etchash</dt>
<dd>The proof of work algorithm of Ethereum Classic since the Thanos fork.</dd>
<dd>A term can take a second definition.</dd>
</dl>

Guides number their steps in a list of their own.

<ol class="steps">
<li>Install the client.</li>
<li>Start it and wait for peers.</li>
<li>Check the head block.</li>
</ol>

<div data-width="thin">

A block can be held to the reading measure where the page around it is wider.

</div>

An abbreviation such as <abbr title="Ethereum Classic Improvement Proposal">ECIP</abbr> carries its meaning, and <mark>marked text</mark> and <small>small print</small> have their own looks.
