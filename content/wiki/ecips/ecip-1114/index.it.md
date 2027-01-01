---
title: Processo per le proposte di finanziamento di Ethereum Classic
summary: Definisce le Ethereum Classic Funding Proposal (ECFP), il processo senza permessi per richiedere, votare ed erogare fondi dalla Olympia Treasury.
translation: machine
---

[[cody-burns]] e [[chris-mercer]] hanno creato ECIP-1114 il 2025-07-04. Chiunque può presentare un ECFP, che contiene un identificativo, un destinatario, un importo e dei metadati. Una proposta passa dalla presentazione, attraverso un voto di Olympia DAO secondo [[ecip-1113]], all'esecuzione soggetta a timelock.

Ogni pagamento è legato a un hash dei suoi metadati off-chain, e la tesoreria vede soltanto dati opachi di destinazione, valore e calldata. Contro lo spam l'ECIP stabilisce soglie di partecipazione, tempi di attesa tra le presentazioni e periodi di revisione delle bozze. Descrive anche una facoltativa Ethereum Classic DAO LLC, registrata nel Wyoming, per gestire i pagamenti in valuta fiat senza avere alcuna autorità sulla tesoreria.

ECIP-1114 non aggiunge logica di consenso ed è una bozza (Draft).
