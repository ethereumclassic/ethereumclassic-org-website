---
title: The DAO est vidée
summary: Un bug de réentrance permet à un attaquant de déplacer environ 3.6 millions d’ETH de The DAO vers une DAO fille.
aliases: [The DAO Hack]
caption: Un bug de réentrance fait sortir environ 3.6 millions d’ETH (et d’ETC) de The DAO.
location: En ligne
translation: machine
---

Le 2016-06-17, à partir du bloc 1718497, un attaquant a appelé de façon récursive, depuis l’intérieur d’elle-même, la fonction de scission de The DAO et a ainsi collecté de l’ether de nombreuses fois à chaque transaction. Environ 3.6 millions d’ETH, soit à peu près un tiers de l’ether de The DAO, ont été transférés vers une DAO fille à l’adresse `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipédia](https://en.wikipedia.org/wiki/The_DAO)).

Les règles de la DAO fille bloquaient les fonds pendant environ 27 jours. L’article publié le jour même par l’Ethereum Foundation proposait un soft fork pour bloquer les retraits, « SANS AUCUN ROLLBACK » ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Une faille de déni de service a fait échouer le soft fork, et la Fondation a livré à la place un hard fork, le [[dao-fork|DAO Fork]], au bloc 1,920,000 le 2016-07-20. La chaîne qui ne l’a pas adopté a continué sous le nom d’Ethereum Classic.
