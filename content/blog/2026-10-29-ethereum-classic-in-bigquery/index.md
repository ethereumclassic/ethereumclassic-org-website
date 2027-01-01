---
title: "Ethereum Classic in BigQuery, From Genesis to the Head"
summary: "Classix runs a public BigQuery copy of the whole Ethereum Classic chain that keeps following the head. How to open it, what each table holds, five example queries with their output, and the limits we know about."
date: 2026-10-29
authors: [classix]
tags: [development, infrastructure, announcement]
---

The whole Ethereum Classic chain is in a public BigQuery dataset, `classix-etc-data.crypto_ethereum_classic`. [Classix](/classix/) loads it from our own archive nodes, starting at the genesis block, and it keeps following the head. Any Google account can read it. Queries run in the reader's own Google Cloud project and bill there.

The dataset has been readable by everyone since 2026-09-24. We [announced it on classix.dev](https://classix.dev/etc-in-bigquery) on 2026-10-08 and talked about it on [Community Call 62](/community-call-62/).

## Why a New Dataset

Google added Ethereum Classic to its public datasets in February 2019, with tables built by the [blockchain-etl](https://github.com/blockchain-etl) project. The [announcement](https://cloud.google.com/blog/products/data-analytics/introducing-six-new-cryptocurrencies-in-bigquery-public-datasets-and-how-to-analyze-them) from 2019-02-06 described how the tables stay current.

> All datasets update every 24 hours via a common codebase, the Blockchain ETL ingestion framework (built with Cloud Composer, previously described here), to accommodate a variety of Bitcoin-like cryptocurrencies.

For ETC those updates stopped in 2020. We queried Google's copy on 2026-10-29.

```sql
SELECT MAX(number) AS last_block, MAX(timestamp) AS last_time
FROM `bigquery-public-data.crypto_ethereum_classic.blocks`
```

| last_block | last_time |
| --- | --- |
| 11,661,234 | 2020-11-22 23:59:45 UTC |

Our own blocks table ended at block 25,630,001, from 2026-10-29 11:58:02 UTC, when we queried it the same day. Google's copy holds a little under half of the blocks the chain has today and nothing after 2020-11-22.

Our dataset uses the schema of Google's Ethereum dataset, `bigquery-public-data.crypto_ethereum`. A query written for Ethereum mainnet runs against ETC once you change the dataset name, and that includes the [awesome-bigquery-views](https://github.com/blockchain-etl/awesome-bigquery-views) collection.

## How to Open It

In the console, open the [dataset page](https://console.cloud.google.com/bigquery?p=classix-etc-data&d=crypto_ethereum_classic&page=dataset) while one of your own projects is selected. Pick a table and press Query. If you don't have a project yet, create one first. The [BigQuery sandbox](https://cloud.google.com/bigquery/docs/sandbox) runs queries without a billing account.

The fully qualified table names are these:

- `classix-etc-data.crypto_ethereum_classic.blocks`
- `classix-etc-data.crypto_ethereum_classic.transactions`
- `classix-etc-data.crypto_ethereum_classic.traces`
- `classix-etc-data.crypto_ethereum_classic.logs`
- `classix-etc-data.crypto_ethereum_classic.token_transfers`
- `classix-etc-data.crypto_ethereum_classic.contracts`
- `classix-etc-data.crypto_ethereum_classic.tokens`
- `classix-etc-data.crypto_ethereum_classic.balances`

From a terminal with the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install), name your own project and the full table.

```sh
gcloud auth login
bq query --project_id=YOUR_PROJECT --use_legacy_sql=false \
  'SELECT MAX(number) FROM `classix-etc-data.crypto_ethereum_classic.blocks`'
```

The dataset sits in the US multi-region, so set the query location to US if your project defaults somewhere else.

## Five Queries

We ran each query below on 2026-10-29 between 12:00 and 12:15 UTC, with a dry run first to see the bytes it would scan. The scan sizes are the dry-run figures.

### Transactions per Year

```sql
SELECT EXTRACT(YEAR FROM block_timestamp) AS year, COUNT(*) AS transactions
FROM `classix-etc-data.crypto_ethereum_classic.transactions`
GROUP BY year
ORDER BY year
```

This one reads a single column of the transactions table and scanned 1.16 GB.

| year | transactions |
| --- | --- |
| 2015 | 1,046,284 |
| 2016 | 8,873,776 |
| 2017 | 11,398,266 |
| 2018 | 16,571,437 |
| 2019 | 15,423,875 |
| 2020 | 11,088,545 |
| 2021 | 20,306,438 |
| 2022 | 20,966,880 |
| 2023 | 15,234,008 |
| 2024 | 12,260,073 |
| 2025 | 8,404,050 |
| 2026 | 3,108,696 |

The 2026 row runs to 2026-10-29. The busiest years were 2021 and 2022, each a little over 20 million.

### Daily Active Senders, Last 30 Days

```sql
SELECT DATE(block_timestamp) AS day,
  COUNT(DISTINCT from_address) AS senders,
  COUNT(*) AS transactions
FROM `classix-etc-data.crypto_ethereum_classic.transactions`
WHERE block_timestamp >= TIMESTAMP_SUB(TIMESTAMP_TRUNC(CURRENT_TIMESTAMP(), DAY), INTERVAL 30 DAY)
  AND block_timestamp < TIMESTAMP_TRUNC(CURRENT_TIMESTAMP(), DAY)
GROUP BY day
ORDER BY day
```

The filter on `block_timestamp` limits the scan to the October and September partitions, and the query scanned 17 MB. Here are the first and last days of the 30, plus the one that stands out.

| day | senders | transactions |
| --- | --- | --- |
| 2026-09-29 | 2,028 | 12,119 |
| 2026-09-30 | 1,972 | 11,365 |
| 2026-10-01 | 2,009 | 11,213 |
| 2026-10-19 | 5,034 | 13,198 |
| 2026-10-26 | 1,745 | 10,281 |
| 2026-10-27 | 1,531 | 9,819 |
| 2026-10-28 | 1,830 | 11,107 |

On the other 29 days the number of distinct senders stayed between 1,357 (2026-10-04) and 2,109 (2026-10-15). On 2026-10-19 it jumped to 5,034, and that day's 13,198 transactions were the most of the 30. We don't know what caused that yet.

### Who Mined the Last 30 Days

The dataset has the coinbase address of every block. It has no pool names, so the addresses are what you get.

```sql
SELECT miner, COUNT(*) AS blocks,
  ROUND(100 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS share_pct
FROM `classix-etc-data.crypto_ethereum_classic.blocks`
WHERE timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
GROUP BY miner
ORDER BY blocks DESC
LIMIT 10
```

It scanned 11 MB.

| miner | blocks | share_pct |
| --- | --- | --- |
| `0x406177b983c28eb720827985ef5953e8430d4e95` | 121,378 | 63.3 |
| `0x3ed06473cb75744b4196af5e0b631f1a58bf6ed8` | 31,729 | 16.5 |
| `0x5253b33c1313a4449bc5304a9c55b4cc2bdf2872` | 22,458 | 11.7 |
| `0xfad4a236c87880035497043f24ea58d73c3e50de` | 6,156 | 3.2 |
| `0x66b64504341874105e989d9a9402d8e2350d48fa` | 3,522 | 1.8 |
| `0x79ef7a976cc5711d651af1d16f469b485be4c188` | 1,763 | 0.9 |
| `0x8b167bee2a5135b23c52550098ef39a47a0e3de9` | 1,584 | 0.8 |
| `0x981217f3fcc2cd5128e01bcffaa14f0c7e729bdc` | 999 | 0.5 |
| `0x6364c971f636b14fc7fdb5e3ccd0d8c396870328` | 798 | 0.4 |
| `0x5ae3d4b684e7359cb75f144c195a61520d998379` | 515 | 0.3 |

One coinbase address found almost two in three blocks over the month. The top three together found 91.5 percent. A coinbase is a payout address, and one pool can use several, so this table measures addresses and not pools.

### Busiest Tokens in 2026

```sql
SELECT k.symbol, k.name, tt.token_address,
  COUNT(*) AS transfers,
  COUNT(DISTINCT tt.from_address) AS senders
FROM `classix-etc-data.crypto_ethereum_classic.token_transfers` AS tt
LEFT JOIN `classix-etc-data.crypto_ethereum_classic.tokens` AS k
  ON k.address = tt.token_address
WHERE tt.block_timestamp >= TIMESTAMP("2026-01-01")
GROUP BY k.symbol, k.name, tt.token_address
ORDER BY transfers DESC
LIMIT 5
```

It scanned 6 MB. We added the last column by hand from [Blockscout](https://etc.blockscout.com/), because the `tokens` table had a name for only one of the five.

| symbol | token_address | transfers | senders | Blockscout name |
| --- | --- | --- | --- | --- |
| null | `0x1b8054cfa620ac2817f152542668e6c22d67d3a3` | 20,296 | 12,116 | none, the code says ETC |
| null | `0x6c3b413c461c42a88160ed1b1b31d6f7b02a1c83` | 5,778 | 320 | ETCPOW |
| null | `0x1953cab0e5bfa6d4a9bad6e05fd46c1cc6527a5a` | 5,144 | 67 | Wrapped ETC (WETC) |
| WETC | `0x82a618305706b14e7bcf2592d4b9324a366b6dad` | 3,799 | 98 | Wrapped ETC |
| null | `0xde093684c796204224bc081f937aa059d903c52a` | 3,502 | 73 | Classic USD (USC) |

The busiest of them is not a real token. Blockscout has no name for [`0x1b80…d3a3`](https://etc.blockscout.com/address/0x1b8054cfa620ac2817f152542668e6c22d67d3a3) because its `name()` and `symbol()` fail on ETC with `invalid opcode: MCOPY`, an opcode from Ethereum's Cancun upgrade that is not active on ETC. The string in its bytecode for both is `ETC`. All 2,015 of its transactions this year came from the address that deployed it, [`0x43b2…04bd`](https://etc.blockscout.com/address/0x43B2F01186fdA9814C5f40770554aC68fd8304bD), and each one emits about ten Transfer events between addresses that took no part in it. Many of those come in lookalike pairs such as `0xa6e4e5…8b3e` and `0xa6e43e…8b3e`. That is address poisoning. Fake transfers plant addresses that resemble ones a wallet has used, in the hope its owner copies the wrong one from their history. It started on 2026-09-16, and the 12,116 senders in the table never sent it anything.

The transfers themselves are complete, since `token_transfers` is decoded from Transfer events in the logs. The missing names come from how `contracts` and `tokens` are built, which we cover under limits below.

### The 2016 Spam Attack in Traces

The [ETC announcement of the Gas Reprice hard fork](/blog/2016-10-17-gas-reprice-hard-fork/), posted on 2016-10-17, described the attack.

> During the last week, both Ethereum and Ethereum Classic were hit by a series of attacks that took advantage of inadequately low gas cost for certain computational operations.

Self-destructs and other internal calls appear in `traces` and nowhere else in the dataset.

```sql
SELECT DATE_TRUNC(DATE(block_timestamp), WEEK) AS week,
  COUNT(*) AS traces,
  COUNTIF(trace_type = "suicide") AS selfdestructs
FROM `classix-etc-data.crypto_ethereum_classic.traces`
WHERE block_timestamp >= TIMESTAMP("2016-09-01")
  AND block_timestamp < TIMESTAMP("2016-12-01")
GROUP BY week
ORDER BY week
```

It scanned 784 MB, three monthly partitions of the 150 GB traces table. Weeks start on Sunday.

| week | traces | selfdestructs |
| --- | --- | --- |
| 2016-09-25 | 186,325 | 3 |
| 2016-10-02 | 225,743 | 0 |
| 2016-10-09 | 26,754,750 | 13,251,441 |
| 2016-10-16 | 4,592,011 | 2,163,048 |
| 2016-10-23 | 217,577 | 0 |
| 2016-10-30 | 182,686 | 1 |

Every other week from September to November had between 85,000 and 230,000 traces and at most four self-destructs. The week of 2016-10-09 had more than a hundred times that, half of it SELFDESTRUCT calls (ethereum-etl still labels them `suicide`, the opcode's old name). Traces were back to their usual level in the week of 2016-10-23. Block 2,500,000, where the Gas Reprice fork activated, came two days later at 2016-10-25 04:06:32 UTC.

## What Each Table Holds

Row counts and sizes are from the dataset's table metadata at 2026-10-29 12:06 UTC.

| table | rows | size | what it holds |
| --- | --- | --- | --- |
| `blocks` | 25,630,002 | 28.4 GB | one row per block, from block 0, with miner, difficulty, gas and the header fields |
| `transactions` | 144,682,328 | 55.9 GB | every transaction with its receipt fields, including `receipt_status` and gas used |
| `traces` | 340,410,418 | 150.3 GB | every call, create, self-destruct and reward inside each block, with the genesis allocations at block 0 |
| `logs` | 20,640,269 | 9.3 GB | raw event logs, address, topics and data |
| `token_transfers` | 5,709,321 | 1.8 GB | token Transfer events decoded from the logs |
| `contracts` | 76,841,394 | 15.1 GB | every deployed contract with its bytecode, function selectors and ERC-20 or ERC-721 flags |
| `tokens` | 14,109 | 2.4 MB | name, symbol, decimals and supply for contracts flagged as tokens |
| `balances` | 102,855,229 | 6.2 GB | the ETC balance of every address, summed from all traces |

The whole dataset comes to about 267 GB. Every table except `balances` is partitioned by month on `block_timestamp` (on `timestamp` for `blocks`). Google uses daily partitions for Ethereum, but ETC is small enough that most daily partitions would be close to empty.

The `contracts` count looks high for a chain of ETC's size. Grouping it by year shows 49,523,431 contracts created in 2019 and 21,214,488 in 2020, against 16,856 so far in 2026. Grouping the `create` traces of those two years by the address that made them shows where they came from.

```sql
SELECT from_address, COUNT(*) AS created,
  MIN(block_timestamp) AS first, MAX(block_timestamp) AS last
FROM `classix-etc-data.crypto_ethereum_classic.traces`
WHERE trace_type = "create"
  AND block_timestamp >= TIMESTAMP("2019-01-01")
  AND block_timestamp < TIMESTAMP("2021-01-01")
GROUP BY from_address
ORDER BY created DESC
LIMIT 3
```

It scanned 7.4 GB.

| from_address | created | first | last |
| --- | --- | --- | --- |
| `0x0000000000b3f879cb30fe243b4dfee438691c04` | 70,480,769 | 2019-01-01 | 2020-12-19 |
| `0x000000000097f1f995665be2191193a57c68992c` | 471,540 | 2020-05-26 | 2020-10-31 |
| `0x11d3ee8d6bad556ef9b1d16da5a1eb5975eee8ab` | 36,140 | 2019-01-01 | 2020-01-06 |

Asked for its `name()`, [the first](https://etc.blockscout.com/address/0x0000000000b3f879cb30fe243b4dfee438691c04) answers "Gastoken.io" with the symbol GST2, and [the second](https://etc.blockscout.com/address/0x000000000097f1f995665be2191193a57c68992c) answers "Chi Gastoken by 1inch" with the symbol CHI. These are [GasToken](https://gastoken.io/) and 1inch's CHI. Each contract they create is 22 bytes of code, `0x6eb3f879cb30fe243b4dfee438691c043318585733ff` for GasToken, that destroys itself when its parent calls it. Destroying a contract paid back part of a transaction's gas, so bots created these children while gas was cheap and destroyed them later to pay for transactions when it was dear. Two gas tokens made nearly every contract in the table.

## Freshness

Two jobs follow the chain. One fills `blocks`, `transactions`, `logs` and `token_transfers` from a Besu archive node. The other fills `traces`, `contracts` and `tokens` from a [Nethermind](/nethermind/) archive node. A run works through batches until it is 30 blocks behind the head, and the next run starts ten minutes after it exits. At 2026-10-29 12:12 UTC the newest block in `blocks` was 25,630,001 from 11:58:02 UTC, and the newest trace was from block 25,630,013 at 12:00:45 UTC.

`balances` is rebuilt once a week, on Sunday at 03:00 UTC. The table was last written at 2026-10-25 03:00 UTC, so balances run up to a week behind the other tables.

## Known Limits

The token flags come from ethereum-etl reading contract bytecode, and they miss live tokens. Its [contract service](https://github.com/blockchain-etl/ethereum-etl/blob/v2.4.2/ethereumetl/service/eth_contract_service.py) collects the `PUSH4` operands from the first basic block only and calls a contract ERC-20 when all six standard functions appear there.

```python
init_block = basic_blocks[0]
instructions = init_block.instructions
push4_instructions = [inst for inst in instructions if inst.name == 'PUSH4']
```

We checked the tokens from the query above. ETCPOW, the WETC at `0x1953…7a5a` and Classic USD all have `is_erc20` false in `contracts` and no row in `tokens`. For token activity, start from `token_transfers` and group by `token_address`, which does not depend on the flag.

Traces come from Nethermind, and they differ from the Parity traces in Google's 2020 dataset in two places. Nethermind leaves out calls to precompiles that fail at once with 3 gas, which Parity lists, so the trace addresses after such a call shift by one. For CALLCODE, Nethermind reports the address whose code runs as `to_address`, where Parity reports the calling contract. Neither affects `balances`, since the upstream balances query skips `callcode`.

Traces were first loaded from Besu, and comparing them with Google's Parity traces turned up two tracer bugs, wrong gas on contract creates before block 2,500,000 and successful calls reported as out of gas. Besu also stalled on the 2016 spam blocks. We switched traces to Nethermind on 2026-09-26 and reloaded from block 1. All 27,000 blocks from 2,463,000 to 2,489,999, the stretch Besu could not trace, now have traces.

Nethermind cannot trace block 0. The genesis rows in `traces` come from the genesis allocations bundled with ethereum-etl, the ones ETC shares with Ethereum. The DAO fork's irregular state change, which ETC never made, is not in the data, because traces export with ethereum-etl's `-c classic` setting.

A reorg deeper than 30 blocks would leave stale rows until someone reloads that range. Each batch deletes its block range and inserts it again in one transaction, so a reload never duplicates rows.

## What It Costs You

Readers pay for their own queries. On-demand [BigQuery pricing](https://cloud.google.com/bigquery/pricing) is $6.25 per TiB scanned, the first TiB each month is free, and every table a query touches bills at least 10 MB. The five queries above scanned under 2 GB between them.

BigQuery bills by the columns and partitions a query reads. A filter on `block_timestamp` (or `timestamp` on `blocks`) skips whole months, and naming columns instead of `SELECT *` skips the rest. The worst case is an unfiltered `SELECT *` on `traces`, about 0.14 TiB, which comes to roughly $0.85 once the free TiB is gone. Do a dry run first (`bq query --dry_run`, or the estimate the console shows above the editor) and you see the bytes before you pay for them.

Classix pays for storage and loading.

## How It's Built

The exporter is [ethereum-etl](https://github.com/blockchain-etl/ethereum-etl) 2.4.2, the same open source tool Google's datasets were built with. The SQL that turns a batch into final rows uses the column lists from [ethereum-etl-airflow](https://github.com/blockchain-etl/ethereum-etl-airflow) at commit 27d0fb0. Each export reads from the local archive node over 127.0.0.1 and loads into staging tables. A transaction then swaps the batch's range into the final tables, and the cursor only moves after that commit, so a killed run redoes its batch on the next start.

The NixOS module that schedules these jobs lives in our deployment repository, which is private. The exporter it runs and the column lists its SQL follows are the upstream ones linked above.

The monthly chain figures on this site's [stats page](/stats/) are computed from the same tables.

If you build something on the dataset or find a row that disagrees with the chain, reach us through [Classix on GitHub](https://github.com/classix-dev).
