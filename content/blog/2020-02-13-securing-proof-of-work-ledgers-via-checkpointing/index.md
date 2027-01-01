---
title: Securing Proof-of-Work Ledgers via Checkpointing
summary: A paper by Dimitris Karakostas and Aggelos Kiayias on checkpointing and timestamping as protection for proof-of-work ledgers against 51% attacks, evaluated on Ethereum Classic.
date: 2020-02-13
byline: Dimitris Karakostas and Aggelos Kiayias
tags: [development, mining]
attachments:
  - {file: /media/Securing_Proof-of-Work_Ledgers_via_Checkpointing.pdf, title: Securing Proof-of-Work Ledgers via Checkpointing}
---

Dimitris Karakostas and Aggelos Kiayias, both of the University of Edinburgh and IOHK, wrote this paper. It prints no date. The copy kept here was produced on 2020-02-13, and this page takes that date. The abstract and the section headings follow as the paper prints them. The 34 pages, with their proofs, algorithms and figures, are in the file attached below and in [IOHK's research library](https://iohk.io/en/research/library/papers/securing-proof-of-work-ledgers-via-checkpointing/).

The paper was on the reading list of the [core developers call of 2020-08-13](/blog/2020-08-13-core-devs-call-treasury-discussions-initial/).

## Abstract

> Distributed ledgers based on the Proof-of-Work (PoW) paradigm are typically most vulnerable when mining participation is low. During these periods an attacker can mount devastating attacks, such as double spending or censorship of transactions. Checkpointing has been proposed as a mechanism to mitigate such 51% attacks. The core idea is to employ an external set of parties that securely run an assisting service which guarantees the ledger’s properties and can be relied upon at times when the invested hashing power is low. We realize the assisting service in two ways, via checkpointing and timestamping, and show that a ledger, which employs either, is secure with high probability, even in the presence of an adversarial mining majority. We put forth the first rigorous study of checkpointing as a mechanism to protect PoW ledgers from 51% attacks. Notably, our design is the first to offer both consistency and liveness guarantees, even under adversarial mining majorities. Our liveness analysis also identifies a previously undocumented attack, namely front-running, which enables Denial-of-Service against existing checkpointed ledger systems. We showcase the liveness guarantees of our mechanism by evaluating the checkpointed version of Ethereum Classic, a blockchain which recently suffered a 51% attack, and build a federated distributed checkpointing service, which provides high assurance with low performance requirements. Finally, we prove the security of our timestamping mechanism, build a fully decentralized timestamping solution, by utilizing a secure distributed ledger, and evaluate its performance on the existing Bitcoin and Ethereum systems.

## Contents

- 1 Introduction
- 2 Preliminaries
  - 2.1 The Protocol’s Execution Model
  - 2.2 Eligibility Mechanisms for Block Production
  - 2.3 The Ledger’s Properties
  - 2.4 Threat Model
- 3 The Checkpointed Ledger
  - 3.1 The Checkpointing Functionality
  - 3.2 Security of the Checkpointed Ledger
    - 3.2.1 Persistence
    - 3.2.2 Liveness
  - 3.3 The Checkpointed Chain Resolution Protocol
  - 3.4 Prototype Implementation
- 4 The Timestamped Ledger
  - 4.1 The Timestamping Functionality
  - 4.2 The Timestamped Chain Resolution Protocol
  - 4.3 Security of the Timestamped Ledger
  - 4.4 Decentralized Implementation
- 5 Related work
- 6 Conclusion
- References
- A Mathematical Background
- B A Checkpointed Protocol That Tolerates Byzantine Faults
- C Liveness for Epochs of Random Length
- D Liveness for Non-Rushing Adversaries
- E Centralized and Non-Interactive Timestamping
