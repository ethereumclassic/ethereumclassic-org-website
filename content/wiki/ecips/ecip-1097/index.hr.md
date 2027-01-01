---
title: Otpornost na napade od 51% temeljena na kontrolnim točkama
summary: Povučeni IOHK-ov prijedlog iz 2020. za federaciju čvorova koja potpisuje kontrolne točke, tako da većina hashratea ne može poništiti povijest ETC-a iza njih.
aliases: [ECIP-1097]
translation: machine
---

IOHK-ovi istraživači i inženjeri podnijeli su ECIP-1097 2020-08-26, pozivajući se na dva napada iz kolovoza 2020. Skup čvorova za kontrolne točke koji izvršavaju Ouroboros BFT potpisao bi blok kada bi lanac produljio posljednju kontrolnu točku za `k` blokova. Klijenti bi prihvaćali samo lance koji sadrže najnoviju kontrolnu točku, a nakon nje primjenjivali bi pravilo najduljeg lanca.

Tekst je federaciju opisao kao privremenu, koja bi se ugasila kada hashrate napade učini neisplativima. IOHK je na GitHubu objavio detaljne specifikacije i referentnu implementaciju. Na pozivu core developera 2020-09-25 primijećeno je da shema zahtijeva fork i izbor pouzdanih članova odbora. Prijedlog je povučen, a ETC je umjesto njega usvojio [[ecip-1100]] (MESS).
