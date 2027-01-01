---
title: Ethereum Classic Treasury System Proposal
summary: IOHK's research report of March 2017 proposing a decentralized funding mechanism for the development and maintenance of Ethereum Classic.
date: 2017-03-07
byline: The Veritas Team
about: [iohk-mantis]
tags: [development, teams]
attachments:
  - {file: /media/A-proposal-for-an-Ethereum-Classic-treasury-system.pdf, title: Ethereum Classic Treasury System Proposal}
---

This research report is dated March 7th 2017. Its cover names The Veritas Team of IOHK as the authors, Dmytro Kaidalov, Lyudmila Kovalchuk, Andrii Nastenko, Mariia Rodinko, Oleksiy Shevtsov and Roman Oliynykov. The abstract and the table of contents follow as the report prints them. The 53 pages, with their formulas and figures, are in the file attached below and in [IOHK's research library](https://iohk.io/en/research/library/papers/a-proposal-for-an-ethereum-classic-treasury-system/).

The report was on the reading list of the [core developers call of 2020-08-13](/blog/2020-08-13-core-devs-call-treasury-discussions-initial/), which discussed a treasury for Ethereum Classic.

## Abstract

> We propose the Ethereum Classic Treasury System (ECTS) whose main purpose is to establish a decentralized funding mechanism for development and maintenance of the Ethereum Classic platform. Anyone can submit a project proposal and the stakeholders will decide on its necessity through a transparent voting procedure. The system is fully verifiable, having no significant influence on ETC performance. The report also takes into account ECIP 1017 that changes Ethereum Classic monetary policy and emission schedule. We expect that the ECTS implementation will increase stability and the outlook of the system, providing additional benefits both for stakeholders and miners from a more stable and predictable system.

## Contents

- 1 Introduction
  - 1.1 Objective and desired properties of the treasury system
  - 1.2 Overview of the proposed treasury system
- 2 Ethereum Classic Treasury System
  - 2.1 Ethereum Classic Blockchain
  - 2.2 Basic Treasury Model
    - 2.2.1 Funding epochs
    - 2.2.2 Epoch stages
  - 2.3 Proposal submission
    - 2.3.1 Proposal ballot formation
    - 2.3.2 Submission rules and cost
    - 2.3.3 Miscellaneous: revocation and money reducing
  - 2.4 Voters
    - 2.4.1 Deposit submission and redemption
    - 2.4.2 Incentives
  - 2.5 Treasury source
    - 2.5.1 Funding within the ECIP-1017 monetary policy
    - 2.5.2 Legacy monetary policy
  - 2.6 Election method
    - 2.6.1 Tie vote
  - 2.7 Delegation
    - 2.7.1 Full Delegation
    - 2.7.2 Disposable Delegation
    - 2.7.3 Rewards distribution
- 3 Technical implementation approaches
  - 3.1 Core consensus implementation
  - 3.2 Smart contract implementation
- 4 Design rationale
  - 4.1 Funding epoch and its size
  - 4.2 Blockchain based voting
  - 4.3 Treasury amount
  - 4.4 Voting process
    - 4.4.1 Fixed proposals and voters
    - 4.4.2 Secret ballots
  - 4.5 Incentives structure
    - 4.5.1 Expected number of voters
    - 4.5.2 55% attack
    - 4.5.3 Self-balanced set of voters
    - 4.5.4 Freezing period
  - 4.6 Election rule
    - 4.6.1 Types of voting systems
    - 4.6.2 A voting scheme for the treasury system
  - 4.7 Computational and storage burden
  - 4.8 Directions for further development
- 5 Attacks overview
  - 5.1 Taking control over treasury coins
    - 5.1.1 Direct attacks on the voting procedure
    - 5.1.2 Influence on the voting process
    - 5.1.3 Taking control over a ”treasury account”
    - 5.1.4 Bribing influential part of voters
    - 5.1.5 Attack of 55%
  - 5.2 Blocking the treasury operation
    - 5.2.1 Issuing large amount of proposals
    - 5.2.2 Creation of excessive number of voting accounts
    - 5.2.3 Generation of many commitments and openings from each voting account
- 6 Conclusions
- 7 References
- A Appendix. Voting Model - Fuzzy Threshold Voting
  - A.1 Introduction
  - A.2 Definition of FTV model
  - A.3 Some properties of FTV model
  - A.4 The necessity of secret ballots
  - A.5 Conclusions
  - A.6 References
