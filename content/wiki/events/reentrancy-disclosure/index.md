---
title: Recursive Calls Disclosed in Ethereum Contracts
summary: Peter Vessenes described how a contract could be called again before it had finished updating its balance.
status: draft
kind: development
date: 2016-06-09
sources:
  - url: http://vessenes.com/more-ethereum-attacks-race-to-empty-is-the-real-deal/
    title: Recursive Call Bug Discovered
seeAlso:
  - dao-funds-assurance
  - dao-hack
---

A transfer of ether could hand control to the recipient’s code. If the sender recorded the withdrawal only after the transfer returned, the recipient could request another withdrawal against the same balance.
