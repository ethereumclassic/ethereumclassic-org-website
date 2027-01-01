---
title: Se publica Geth Classic
summary: El 2026-07-04 salió Geth Classic v1.17.3-etc.1 como la primera versión estable de un nuevo cliente de ETC construido como un fork mínimo de prueba de trabajo del go-ethereum original.
caption: Un nuevo cliente de ETC bifurcado del go-ethereum original.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 se publicó el 2026-07-04 a las 22:35 UTC y fue la primera versión del proyecto no marcada como versión preliminar. El 2026-03-31 había salido una versión preliminar v1.16.8-etc.1, y la v1.17.4-etc.1 llegó el 2026-08-02 ([versiones](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] presentó el cliente en la [[community-call-55]] el 2026-06-26. Lo describió como un fork nuevo del go-ethereum original con «unos nueve» commits sobre una versión elegida, que vuelven a añadir la prueba de trabajo y las particularidades de ETC, como la política monetaria y los bloques de activación de los hard forks, con [[core-geth]] como fuente de referencia. El código de prueba de trabajo que go-ethereum eliminó después de The Merge tuvo que recuperarse para que compilara con la arquitectura moderna. Dijo que core-geth podría retirarse con el tiempo en favor de Geth Classic, pero que él seguiría manteniendo core-geth y no obligaría a nadie a migrar. Se estaba probando una migración de base de datos en un solo sentido de core-geth a Geth Classic ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
