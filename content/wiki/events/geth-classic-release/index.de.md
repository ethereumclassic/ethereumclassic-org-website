---
title: Geth Classic erscheint
summary: Am 2026-07-04 erschien Geth Classic v1.17.3-etc.1 als erstes stabiles Release eines neuen ETC-Clients, der als minimale Proof-of-Work-Fork des Upstream-go-ethereum aufgebaut ist.
aliases: [Geth Classic v1.17.3-etc.1]
caption: Ein neuer ETC-Client, als Fork aus dem Upstream-go-ethereum.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 wurde am 2026-07-04 um 22:35 UTC veröffentlicht, das erste Release des Projekts, das nicht als Vorabversion gekennzeichnet war. Eine Vorabversion v1.16.8-etc.1 war am 2026-03-31 erschienen, und v1.17.4-etc.1 folgte am 2026-08-02 ([Releases](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] stellte den Client am 2026-06-26 bei [[community-call-55]] vor. Er beschrieb ihn als neue Fork des Upstream-go-ethereum mit „rund neun“ Commits auf einem gewählten Release, die Proof of Work und ETC-Besonderheiten wie die Geldpolitik und die Aktivierungsblöcke der Hard Forks wieder ergänzen, mit [[core-geth]] als maßgeblicher Referenz. Der Proof-of-Work-Code, den go-ethereum nach „The Merge“ gelöscht hatte, musste wiederbelebt werden, damit er sich mit der modernen Architektur kompilieren ließ. Er sagte, core-geth könne mit der Zeit zugunsten von Geth Classic auslaufen, er werde core-geth aber weiter pflegen und niemanden zur Migration zwingen. Eine Datenbankmigration von core-geth zu Geth Classic, die nur in eine Richtung funktioniert, wurde getestet ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
