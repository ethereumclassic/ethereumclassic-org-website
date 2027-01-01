---
title: Protocole de consensus Clique par preuve d’autorité
summary: Le consensus Clique par preuve d’autorité, repris de l’EIP-225 d’Ethereum en 2019 pour Kotti, le testnet ETC commun à plusieurs clients.
translation: machine
---

Clique a été écrit par Péter Szilágyi pour go-ethereum sous la forme de l’[EIP-225](https://github.com/ethereum/EIPs/issues/225), après les attaques par spam contre Ropsten, le testnet à preuve de travail d’Ethereum, en 2017. Des signataires autorisés scellent les blocs à tour de rôle et votent pour admettre ou exclure d’autres signataires, en utilisant des champs d’en-tête existants pour que les clients puissent l’ajouter avec peu de code.

[[talha-cross]] a ouvert la [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) le 2019-01-07 pour l’adopter en tant qu’ECIP-1048 « en préparation du testnet Kotti à preuve d’autorité commun à plusieurs clients ». Elle a été fusionnée le 2019-01-14 et son statut est Final. Le testnet [[kotti|Kotti]] fonctionne avec ce protocole.
