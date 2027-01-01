---
title: Quadro di governance di Olympia DAO
summary: Una bozza di quadro di governance per Olympia DAO, con Governor, modulo di voto e timelock che sarebbero l'unica via per spendere dalla Olympia Treasury.
translation: machine
---

[[cody-burns]] e [[chris-mercer]] hanno creato ECIP-1113 il 2025-07-04. Specifica un Governor modulare, un modulo di voto, un timelock e un esecutore, modellati sui contratti Governor e Timelock di OpenZeppelin. Insieme formano l'unico chiamante autorizzato a usare l'interfaccia di prelievo della tesoreria di [[ecip-1112]].

Olympia DAO parte senza un token di governance. Le modifiche al modello di voto, ai parametri o ai moduli passano per le Olympia Improvement Proposal (OIP), un processo definito da questo ECIP. Descrive inoltre moduli facoltativi di pausa di emergenza e di protezione dell'esecuzione, e percorsi di DAO figlie per aree di spesa delegate.

Le richieste di finanziamento seguono [[ecip-1114]]. L'ECIP si colloca al livello applicativo, non richiede di per sé modifiche al consenso ed è una bozza (Draft).
