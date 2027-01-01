---
title: Change the ETC Proof of Work Algorithm to Keccak256
summary: Proposed replacing ETC's Etchash proof of work with Keccak-256 and no DAG. Debated from 2019, withdrawn on 2022-05-20 without consensus.
aliases: [ECIP-1049]
status: draft
number: 1049
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2019-01-08
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1049
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1049, https://github.com/ethereumclassic/ECIPs/issues/394, https://github.com/ethereumclassic/ECIPs/pull/486, https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results]
seeAlso: [ecip-1095, proof-of-work]
relations:
  supersedes: [ecip-1095]
---

Alexander Tsankov opened ECIP-1049 in January 2019, after the 51% attacks of that month. Bob Summerwill is listed as co-author. It would swap Ethash, later Etchash, for Keccak-256 with no DAG. The text argues that a separate algorithm would build a dedicated ETC mining base, that rented hash power from Ethereum would be harder to bring, and that contracts could verify block headers with the `keccak256` they already have.

The proposal drew years of debate, including a [Core Devs Call on 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill withdrew it in [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), merged on 2022-05-20, citing no active work, no clear consensus, and the missed window before Ethereum's move to proof of stake. [[ecip-1095]], a vanilla SHA3-256 variant from 2020, names ECIP-1049 as superseding it.
