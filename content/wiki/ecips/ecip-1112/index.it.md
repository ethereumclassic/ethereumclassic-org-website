---
title: Sovereignty Vault
summary: Definisce il Sovereignty Vault, l'indirizzo permanente che riceverebbe le entrate della base fee di ETC secondo ECIP-1111, pubblicato come proxy aggiornabile standard di OpenZeppelin.
translation: machine
---

[[cody-burns]] e [[chris-mercer]] hanno creato ECIP-1112 il 2025-07-04. L'annuncio del 2025-07-04 lo elencava come “Olympia Treasury Contract”, e il testo attuale lo chiama Sovereignty Vault.

L'indirizzo è fissato nella configurazione della catena dei client dal fork che attiva [[ecip-1111]], mentre la logica che vi sta dietro resta aggiornabile. L'ECIP richiede un `TransparentUpgradeableProxy` di OpenZeppelin non modificato, la cui autorità di aggiornamento è impostata alla creazione e non può essere spostata. Ogni implementazione deve ricavare il valore spendibile dal saldo dell'account stesso, perché l'accredito a livello di consenso non esegue codice di contratto e non aggiornerebbe mai un contatore interno.

Il contratto deve essere pubblicato e ispezionabile, con indirizzo, sorgente verificato e tabella dei ruoli resi pubblici, prima che venga programmato un blocco di attivazione. ECIP-1112 non aggiunge regole di consenso proprie. La governance del saldo è lasciata ad altri ECIP, come [[ecip-1113]] ed [[ecip-1114]]. È una bozza (Draft).
