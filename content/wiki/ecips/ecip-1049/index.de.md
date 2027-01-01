---
title: "Den Proof-of-Work-Algorithmus von ETC auf Keccak256 umstellen"
summary: "Schlug vor, den Proof of Work Etchash von ETC durch Keccak-256 ohne DAG zu ersetzen. Ab 2019 debattiert, am 2022-05-20 mangels Konsens zurückgezogen."
translation: machine
---

Alexander Tsankov eröffnete ECIP-1049 im Januar 2019, nach den 51-%-Angriffen jenes Monats. Bob Summerwill ist als Mitautor aufgeführt. Der Vorschlag würde Ethash, später Etchash, durch Keccak-256 ohne DAG ersetzen. Der Text argumentiert, dass ein eigener Algorithmus eine eigene Mining-Basis für ETC aufbauen würde, dass gemietete Hashleistung von Ethereum schwerer einzusetzen wäre und dass Contracts Block-Header mit dem bereits vorhandenen `keccak256` prüfen könnten.

Der Vorschlag wurde jahrelang debattiert, unter anderem in einem [Core Devs Call am 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill zog ihn in [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486) zurück, gemergt am 2022-05-20, mit Verweis auf fehlende aktive Arbeit, fehlenden klaren Konsens und das verpasste Zeitfenster vor Ethereums Wechsel zu Proof of Stake. [[ecip-1095]], eine reine SHA3-256-Variante von 2020, gibt an, ECIP-1049 abzulösen.
