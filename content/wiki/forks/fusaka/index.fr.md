---
title: Fusaka
summary: "La mise à niveau d’Ethereum du 2025-12-03, qui a ajouté PeerDAS, un plafond de gas par transaction et l’opcode CLZ. Le projet ECIP-1121 retient ses EIP d’exécution pour ETC, sans les blobs."
caption: Les nœuds échantillonnent les données des blobs au lieu de tout télécharger.
translation: machine
---

Fusaka (Fulu sur la couche de consensus, Osaka sur la couche d’exécution) s’est activée sur Ethereum au bloc 23,935,694 le 2025-12-03 à 21:49 UTC. L’EIP-7607 dresse la liste de ses changements. Le principal est PeerDAS (EIP-7594), avec lequel les nœuds échantillonnent les données des blobs au lieu de tout télécharger. Parmi les autres figurent un plafond de gas par transaction de 2^24 (EIP-7825), des bornes et un coût en gas plus élevé pour `MODEXP` (EIP-7823, EIP-7883), une taille de bloc limitée à 10 Mio (EIP-7934), l’opcode `CLZ` (EIP-7939) et un précompilé secp256r1 (EIP-7951).

Ethereum Classic n’a pas activé Fusaka. La proposition [[ecip-1121]], un projet (Draft) pour la mise à niveau [[olympia]] proposée, retient les EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 et EIP-7951 pour les clients d’ETC. Il reporte les EIP liées aux blobs, exclut l’EIP-7917 parce qu’elle relève de la beacon chain et exclut eth/69 (EIP-7642) parce qu’elle supprime la difficulté totale. Il ne fixe aucun bloc d’activation.
