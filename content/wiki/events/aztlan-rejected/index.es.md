---
title: Se abandona la actualización Aztlán
summary: El 2020-02-26 una llamada de core developers acordó rechazar Aztlán, su corrección Phoenix y un parche para testnets después de que los problemas con EIP-2200 dejaran rotas ambas testnets, y redactar Phoenix desde cero.
caption: Los fallos de EIP-2200 hunden Aztlán y Phoenix empieza de nuevo.
translation: machine
---

Aztlán ([[ecip-1061]]) llevó a ETC el EIP-2200 sin el EIP-1884 y se activó en las testnets [[mordor|Mordor]] y [[kotti|Kotti]]. Luego se acumularon las correcciones. El 2020-02-20 [[meowsbits]] expuso la cadena de acontecimientos. [[ecip-1078]] sustituyó EIP-2200 por EIP-1283 y EIP-1706, Greg pensaba que EIP-2200 estaba mal implementado en go-ethereum, Multi-Geth y Parity, se parchearon los clientes, y la corrección «rompería Kotti y Mordor», así que [[ecip-1086]] propuso una excepción para las testnets ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Así que ahora nadie sabe con certeza qué se suponía que debía hacer realmente EIP2200

El 2020-02-21 [[talha-cross]] abrió una pull request para rechazar las tres «por preocupaciones de seguridad y estabilidad y pasar a redactar una propuesta phoenix desde cero» ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). La llamada se celebró en Discord a las 13:00 UTC del 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Sus notas recogen un «acuerdo general sobre rechazar aztlan (1061), la corrección phoenix (1078) y la corrección de testnet (1086)», un consenso aproximado para pasar [[ecip-1088]] a last call, y que las testnets «volvieran a la cadena agharta» ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] integró el rechazo a las 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). El nuevo fork [[phoenix]] se fijó después para el bloque 10,500,839 de la mainnet ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
