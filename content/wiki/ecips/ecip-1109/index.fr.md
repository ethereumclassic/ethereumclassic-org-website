---
title: Mises à niveau Spiral de l’EVM et du protocole
summary: L’ECIP Meta du hard fork Spiral, qui a apporté à ETC des changements d’EVM de Shanghai tels que PUSH0 au bloc 19,250,000 le 2024-02-05.
translation: machine
---

Christos Ziogas, [[diego-ll]] et [[meowsbits]], de l’[[etc-cooperative]], ont créé l’ECIP-1109 le 2023-05-10. Elle adopte quatre EIP de la mise à niveau [[shanghai]] d’Ethereum. Il s’agit de l’EIP-3651 (COINBASE « chaude »), de l’EIP-3855 (l’opcode PUSH0), de l’EIP-3860 (une limite de taille et un décompte du gas pour l’initcode) et de l’EIP-6049 (un avis d’obsolescence pour SELFDESTRUCT).

Elle écarte l’EIP-4399 (PREVRANDAO) et l’EIP-4895 (retraits depuis la beacon chain), qui dépendent de la preuve d’enjeu. Sur ETC, l’opcode 0x44 continue de renvoyer la difficulté du bloc.

Mordor a activé les changements au bloc 9,957,000 en novembre 2023. Le mainnet a suivi au bloc 19,250,000 le 2024-02-05 à 01:37 UTC, [[core-geth]] v1.12.17 étant la version qui apportait leur prise en charge. MESS a été désactivé au même bloc en vertu de la proposition [[ecip-1110]]. Le statut de l’ECIP est Final.
