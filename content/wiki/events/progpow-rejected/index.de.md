---
title: ETC lehnt ProgPoW ab
summary: Ein Call der Core-Entwickler am 2019-11-21 erzielte einen groben Konsens, ECIP-1070 ProgPoW abzulehnen, während der Keccak-256-Vorschlag ECIP-1049 ohne Ergebnis blieb.
caption: Core-Entwickler lehnen ProgPoW ab und lassen Keccak offen.
translation: machine
---

Der Call fand am 2019-11-21 um 13:00 UTC auf dem ETC-Discord statt, um drei Optionen abzuwägen, [[ecip-1049]] (SHA-3), [[ecip-1070]] (ProgPoW) und die Beibehaltung von Ethash. Laut den Notizen sagte [[yaz-khoury]]: „Wir sollten ein klares Signal an ETH senden und es ablehnen.“ Greg sagte: „Upstream-Clients haben es, also sollten wir es zumindest in Betracht ziehen“, Alex sagte, ProgPoW „muss ständig nachjustiert werden, eine enorme Sicherheitslücke“, und [[wei-tang|Wei]] bat um „einen offenen Prozess, um es künftig zu ermöglichen“. Das Ergebnis war ein „grober Konsens, es abzulehnen, aber offen dafür, es wieder in den Entwurfsstatus zu setzen, wenn sich jemand dafür einsetzt“. Zu Keccak-256 halten die Notizen „noch kein Ergebnis“ fest ([Issue 174](https://github.com/ethereumclassic/ECIPs/issues/174)).

Khourys Pull Request, der ECIP-1070 als Rejected kennzeichnete, wurde noch am selben Tag um 17:13 UTC zusammengeführt ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)). AMBCrypto zitierte einen früheren Blogbeitrag, in dem [[bob-summerwill]] „mögliche künftige Klagen“ ansprach, da die anonymen Entwickler hinter IfDefElse keine Contributor License Agreements unterzeichnen wollten. Terry Culver, CEO von [[etc-labs]], teilte AMBCrypto per E-Mail mit, dass „ETC nicht erwägt, den Mining-Algorithmus zu ändern“ ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)).
