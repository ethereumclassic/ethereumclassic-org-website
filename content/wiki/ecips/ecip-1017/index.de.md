---
title: Geldpolitik und endgültige Änderung des Emissionsplans von Ethereum Classic
summary: Die Geldpolitik von ETC, bekannt als 5M20. Die Blockbelohnung sinkt alle 5.000.000 Blöcke um 20 %, sodass das Angebot bei rund 210,7 Millionen ETC endet. Aktiv seit Block 5,000,000.
translation: machine
---

ECIP-1017 wurde von [[matthew-mazur]] verfasst und am 2016-11-20 angelegt. Es teilt die Chain in Ären von je 5.000.000 Blöcken. Ära 1 behielt die Grundbelohnung von 5 ETC pro Block. Jede spätere Ära kürzt alle Belohnungen um 20 %, Ära 2 zahlte also 4 ETC. Ab Ära 2 erhält ein Miner, dessen Uncle-Block aufgenommen wird, dieselbe Belohnung wie der Miner, der ihn aufnimmt, nämlich 1/32 der Blockbelohnung, für bis zu zwei Uncles pro Block.

Der Text schätzt, dass das Gesamtangebot 210,7 Millionen ETC nicht übersteigen und nicht unter 198,5 Millionen ETC liegen wird, wenn die Uncle-Rate etwa auf dem Niveau von Ära 1 bleibt. Die Politik wurde mit dem Fork [[gotham]] bei Block 5,000,000 am 2017-12-11 aktiviert, zusammen mit [[ecip-1039]], das die Rundungsregeln festlegte. Die konkurrierenden Entwürfe mit epochenweisem Abklingen, [[ecip-1018]] und [[ecip-1019]], wurden nicht übernommen.
