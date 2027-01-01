---
title: Statusni kodovi
summary: FISSION statusni kodovi, zajednički skup jednobajtnih kodova rezultata pametnih ugovora po uzoru na HTTP statuse, sa statusom Final kao dobra praksa za ETC.
aliases: [ECIP-1050, ECBP-1050]
translation: machine
---

Brooklyn Zelenka i Boris Mann iz tvrtke FISSION napisali su ECIP-1050 u prosincu 2018. Ugovori vraćaju statusni bajt kao prvu povratnu vrijednost. Gornja polovica bajta označava kategoriju (općenito, dopuštenje, pronalaženje ili podudaranje, pregovaranje, dostupnost i druge), a donja polovica razlog, primjerice neuspjeh, uspjeh ili čekanje, pa drugi ugovori mogu reagirati bez čovjeka, a novčanici mogu prikazivati prevedene poruke.

Kodovi postoje uz `revert` s razlogom i ne zahtijevaju izmjenu protokola. ECIP-1050 je ECBP (dobra praksa) i ima status Final.
