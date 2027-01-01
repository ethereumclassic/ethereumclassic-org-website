---
title: Fork 2 (Stinger), transactions à frames et mises à niveau du protocole
summary: Projet d’ECIP Meta pour le hard fork Stinger, ajoutant les transactions à frames et les EIP qu’elles nécessitent, pour que les comptes ETC puissent passer aux signatures post-quantiques.
translation: machine
---

[[cody-burns]], [[diego-ll]] et [[istora-mandiri]] ont créé l’ECIP-1133 le 2026-12-05. Elle définit le hard fork [[stinger]], qui apporte à ETC l’EIP-8141, les transactions à frames, sous la forme qu’Ethereum active dans [[hegota]].

Dans une transaction à frames, c’est le code du compte lui-même ou un vérificateur intégré au protocole qui approuve la transaction. L’EIP-8141 définit deux vérificateurs, secp256k1 et le schéma post-quantique leanSPHINCS. L’EIP-7851 permet à un compte de désactiver sa clé ECDSA, et ce changement est irréversible.

Les dix autres EIP sont les EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 et EIP-8246. Huit d’entre elles viennent de la mise à niveau Amsterdam d’Ethereum, qui fait partie de [[glamsterdam]].

Le fork requiert l’[[ecip-1132|ECIP-1132]] et l’[[ecip-1131|ECIP-1131]]. Ses auteurs s’attendent à ce qu’elle change avant de quitter le statut Draft, car les ébauches d’Ethereum qu’elle suit évoluent encore. Les blocs d’activation sur Mordor et le mainnet sont à déterminer (TBD).
