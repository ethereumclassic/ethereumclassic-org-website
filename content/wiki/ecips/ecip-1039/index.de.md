---
title: "Spezifikation zur Rundung in der Geldpolitik"
summary: "Legt fest, wie Clients die Block- und Uncle-Belohnungen nach ECIP-1017 ab Ära 2 runden, damit jeder Client denselben Betrag auszahlt und sich die Chain nicht spaltet."
translation: machine
---

meowsbits von ETCDEV schrieb ECIP-1039 im November 2017, nachdem Client-Teams festgestellt hatten, dass sich der Text zur Geldpolitik in [[ecip-1017]] auf mehr als eine Weise lesen ließ ([go-ethereum Issue 352](https://github.com/ethereumproject/go-ethereum/issues/352), [Parity Issue 6523](https://github.com/paritytech/parity/issues/6523)).

Die Regeln runden die Blockbelohnung der Ära nur einmal ab, als `eraBlockReward * 4^era / 5^era`, anstatt nach jeder Ära zu runden. Die Belohnungen für das Einbinden von Uncles betragen 1/32 der bereits gerundeten Belohnung des Gewinners, je Uncle gerundet. Der Text zeigt, dass eine iterative Rundung erstmals in Ära 22 abweichen würde.

Sie gilt ab Ära 2, die am 2017-12-11 bei Block 5,000,000 mit dem Upgrade [[gotham]] begann. Der Status ist Final.
