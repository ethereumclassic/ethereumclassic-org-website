---
title: Het Proof-of-Work-algoritme van ETC wijzigen naar Keccak256
summary: Voorstel om Etchash, de Proof of Work van ETC, te vervangen door Keccak-256 zonder DAG. Sinds 2019 besproken en op 2022-05-20 zonder consensus ingetrokken.
translation: machine
---

Alexander Tsankov opende ECIP-1049 in januari 2019, na de 51%-aanvallen van die maand. Bob Summerwill staat vermeld als medeauteur. Het voorstel zou Ethash, later Etchash, vervangen door Keccak-256 zonder DAG. De tekst betoogt dat een eigen algoritme een toegewijde miningbasis voor ETC zou opbouwen, dat gehuurde hashkracht van Ethereum moeilijker in te zetten zou zijn, en dat contracten blokheaders zouden kunnen verifiëren met de `keccak256` die ze al hebben.

Het voorstel leidde tot jaren van debat, waaronder een [Core Devs Call op 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill trok het in met [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), gemerged op 2022-05-20, met als redenen dat er niet actief aan werd gewerkt, dat er geen duidelijke consensus was en dat het venster vóór de overstap van Ethereum naar Proof of Stake was gemist. [[ecip-1095]], een variant uit 2020 met gewone SHA3-256, vermeldt dat het door ECIP-1049 wordt vervangen.
