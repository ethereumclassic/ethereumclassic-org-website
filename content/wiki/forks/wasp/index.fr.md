---
title: Wasp
summary: "Le premier des deux forks PQAI prévus sur ETC. Il ajoute l’EIP-7702 et des frais de base fixés à zéro. L’activation est visée début février 2027 sur Mordor et au premier trimestre 2027 sur le mainnet."
aliases: [PQAI Fork 1]
caption: Les comptes peuvent exécuter du code, et les frais de base sont nuls.
translation: machine
---

Wasp est le premier des deux forks du plan PQAI, qui prépare les comptes d’Ethereum Classic au jour où un ordinateur quantique pourra casser les signatures actuelles. L’[[ecip-1132|ECIP-1132]], de [[cody-burns]], [[diego-ll]] et [[istora-mandiri]], le spécifie. Il s’agit d’un projet (Draft), et ses blocs sur Mordor et le mainnet sont à déterminer (TBD).

Le fork reprend cinq EIP des mises à niveau [[london]], [[cancun]] et [[prague]] d’Ethereum :

- L’EIP-7702 permet à une adresse existante d’exécuter du code de contrat. Un compte pourra ensuite l’utiliser pour passer aux signatures post-quantiques tout en conservant son adresse.
- L’EIP-1559 apporte le format de transaction plus récent. L’[[ecip-1131|ECIP-1131]] fixe les frais de base à zéro, de sorte que rien n’est brûlé et que les mineurs reçoivent la totalité des frais.
- L’EIP-1153 ajoute le stockage transitoire.
- L’EIP-5656 ajoute l’opcode `MCOPY`.
- L’EIP-6780 limite `SELFDESTRUCT` aux contrats créés dans la même transaction.

Un devnet public fait tourner Wasp depuis le 2026-12-20 avec [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] et [[retc]]. Lors du [[community-call-65|65e appel communautaire]], les mainteneurs des clients sont convenus de viser une activation sur Mordor début février 2027. La cible pour le mainnet est le premier trimestre 2027. Chaque nœud aura besoin d’une nouvelle version avant le fork, et la [page PQAI](/pqai/) suit l’avancement de chacun d’eux. [[stinger]] est le deuxième fork.
