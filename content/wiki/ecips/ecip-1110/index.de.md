---
title: "MESS (Modified Exponential Subjective Scoring) deaktivieren"
summary: "Schaltete MESS (ECBP-1100) in Core-Geth bei Block 19,250,000, dem Block der Spiral-Fork, standardmäßig ab, nach Ethereums Wechsel zu Proof of Stake."
translation: machine
---

[[meowsbits]] schrieb ECIP-1110 am 2023-09-17. MESS ([[ecip-1100]]) wurde 2020 als vorübergehender Schutz vor tiefen Reorganisationen eingeführt, zu einer Zeit, als sich die weit größere Ethash-Hashrate von Ethereum gegen ETC richten ließ. Der ECIP argumentiert, dass ETC nach Ethereums Wechsel zu Proof of Stake im September 2022 rund 85 % der verbliebenen kompatiblen Hashrate hielt, sodass die Kosten einer subjektiven Regel zur Chain-Auswahl das abgedeckte Risiko überstiegen.

MESS wurde im Mainnet bei Block 19,250,000, zusammen mit [[spiral]], und auf Mordor bei Block 10,400,000 standardmäßig deaktiviert. [[core-geth]] v1.12.17 enthält die Änderung zusammen mit einem Flag zum Überschreiben, `--override.ecbp1100-deactivate`. Core-Geth war der einzige Client, der MESS implementiert hatte, daher brauchten andere Clients keine Änderungen. ECIP-1100 ist durch diesen ECIP, der den Status Active hat, als Replaced markiert.
