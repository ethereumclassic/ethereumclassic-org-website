---
title: Atlantis
summary: "La mise à niveau d’ETC du 2019-09-12, au bloc 8,772,000, qui a ajouté les changements de Spurious Dragon et de Byzantium, dont REVERT, STATICCALL et les codes de statut dans les reçus."
caption: Intègre les changements de l’EVM de Byzantium.
translation: machine
---

Atlantis a apporté à Ethereum Classic les changements de Spurious Dragon et de Byzantium d’Ethereum qui manquaient encore. Elle s’est activée au bloc 8,772,000 le 2019-09-12, comme le prévoit la proposition [[ecip-1054]] de meowsbits.

Elle a activé dix EIP. De Spurious Dragon viennent le nettoyage de l’arbre d’état (EIP-161) et la limite de taille du code des contrats (EIP-170). De Byzantium viennent les opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` et `STATICCALL`, les précompilés `alt_bn128` et d’exponentiation modulaire, les codes de statut des transactions dans les reçus (EIP-658) et un ajustement de difficulté qui tient compte des oncles (EIP-100).

Les fonctionnalités de Constantinople ont été volontairement laissées de côté afin que ces changements puissent être testés seuls. Elles ont suivi dans [[agharta]]. Avant le mainnet, Atlantis a tourné sur [[kensington|Kensington]] au bloc 100, sur [[kotti]] au bloc 716,617 et sur [[morden|Morden Classic]] au bloc 4,729,274, en juin et juillet 2019.

L’annonce : [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
