---
title: Calibrer la durée des époques
summary: Etchash. Double la durée d’une époque Ethash, portée à 60,000 blocs, pour ralentir la croissance du DAG, avec une activation lors du fork Thanos au bloc 11,700,000.
translation: machine
---

Luke Williams (iquidus) a rédigé l’ECIP-1099 le 2020-09-10 pour remplacer la proposition [[ecip-1043]]. Ethash fait grossir son DAG tous les 30,000 blocs, et fin 2020 le DAG approchait les 4 GB, ce qui allait bientôt exclure du réseau les GPU de 4 GB. L’ECIP-1099 double la durée d’une époque, portée à 60,000 blocs, tout en conservant l’ancien calendrier des graines, ce qui réduit la taille du DAG et divise par deux son rythme de croissance. L’algorithme modifié s’appelle Etchash.

Il a été activé avec le hard fork [[thanos]] au bloc 11,700,000 (époque 390) le 2020-11-28, et au bloc 2,520,000 sur Mordor. Kotti, un testnet à preuve d’autorité, n’a nécessité aucun changement. Core-Geth et Hyperledger Besu l’ont implémenté, et la bibliothèque go-etchash d’ETC Labs ainsi qu’open-etc-pool le prenaient en charge pour le minage. Le statut de l’ECIP est Final.
