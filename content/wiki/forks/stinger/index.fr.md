---
title: Stinger
summary: "Le deuxième des deux forks PQAI prévus sur ETC. Il ajoute les transactions à frames, qui permettent à un compte d’utiliser des signatures post-quantiques. La cible est le deuxième trimestre 2027."
aliases: [PQAI Fork 2]
caption: Les comptes peuvent passer aux signatures post-quantiques.
translation: machine
---

Stinger est le deuxième fork du plan PQAI et fait suite à [[wasp]]. L’[[ecip-1133|ECIP-1133]], de [[cody-burns]], [[diego-ll]] et [[istora-mandiri]], le spécifie. Il s’agit d’un projet (Draft) que ses auteurs comptent modifier, et ses blocs sur Mordor et le mainnet sont à déterminer (TBD).

Son élément principal est l’EIP-8141, les transactions à frames, qu’Ethereum prévoit pour sa mise à niveau [[hegota]]. Une transaction à frames est approuvée par le code du compte lui-même ou par un vérificateur intégré au protocole, et l’un des deux vérificateurs est leanSPHINCS, un schéma de signature post-quantique. L’EIP-7851 permet à un compte de désactiver définitivement son ancienne clé ECDSA. La migration est le choix de chaque compte, et un compte existant peut conserver son adresse.

Les dix autres EIP sont celles dont dépendent les transactions à frames, issues pour la plupart de la mise à niveau Amsterdam d’Ethereum (voir [[glamsterdam]]). Le coût en gas de la création d’état reste à trancher, car les chiffres d’Ethereum ne sont pas adaptés à la limite de gas par bloc d’ETC, d’environ 8 millions.

La cible pour Stinger est le deuxième trimestre 2027, et il ne peut pas s’activer avant Wasp. L’ECIP-1133 le tient également à l’écart de Mordor tant qu’Ethereum n’a pas arrêté la version de l’EIP-8141 qu’il activera.
