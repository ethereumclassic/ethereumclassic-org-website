---
title: Pubblicato Geth Classic
summary: Il 2026-07-04 è uscito Geth Classic v1.17.3-etc.1, la prima versione stabile di un nuovo client ETC costruito come fork Proof of Work minimale del go-ethereum upstream.
caption: Un nuovo client ETC nato da un fork del go-ethereum upstream.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 è stato pubblicato il 2026-07-04 alle 22:35 UTC, la prima versione del progetto non contrassegnata come pre-release. Una pre-release v1.16.8-etc.1 era uscita il 2026-03-31, e la v1.17.4-etc.1 è seguita il 2026-08-02 ([versioni](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] ha presentato il client alla [[community-call-55]] il 2026-06-26. Lo ha descritto come un fork nuovo del go-ethereum upstream con “circa nove” commit sopra una versione scelta, che reintroducono la Proof of Work e le specificità di ETC come la politica monetaria e i blocchi di attivazione degli hard fork, con [[core-geth]] come fonte di riferimento. Il codice della Proof of Work che go-ethereum aveva eliminato dopo The Merge è stato ripristinato perché compilasse con l'architettura moderna. Ha detto che con il tempo core-geth potrebbe essere dismesso a favore di Geth Classic, ma che avrebbe continuato a mantenere core-geth e non avrebbe costretto nessuno a migrare. Si stava testando una migrazione a senso unico del database da core-geth a Geth Classic ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
