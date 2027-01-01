---
title: Un ataque a los bootnodes obliga a un parche de emergencia de Core-Geth
summary: El 2026-03-18 se publicó Core-Geth v1.12.21 (Aegis) como parche de emergencia contra un ataque que hacía que los bootnodes de ETC se reiniciaran en bucle por handshakes ECIES malformados.
caption: Core-Geth v1.12.21 corrige un ataque de reinicios en bucle contra los bootnodes.
translation: machine
---

[[core-geth]] v1.12.21, llamada Aegis, se publicó el 2026-03-18 a las 23:26 UTC como «un parche de emergencia que responde a un ataque activo contra los bootnodes de Ethereum Classic». Tráfico P2P malicioso explotaba la falta de validación de entradas en la ruta del handshake ECIES, «haciendo que los nodos entraran en un bucle de fallos al reiniciarse». La versión incorporó tres correcciones del go-ethereum original: una longitud mínima de texto cifrado corregida, una comprobación de que la clave pública remota está en la curva esperada y un límite de 2 KB para los mensajes del handshake RLPx. No llevaba cambios de consenso ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

La versión anterior, v1.12.20, databa del 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum había publicado avisos sobre el fallo que provocaba la caída (CVE-2026-22862) el 2026-01-13 y sobre el defecto de la curva no válida (CVE-2026-26315) el 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

La página de auditorías de seguridad de ethereumclassic.com dice que esa línea «había pasado 21 meses sin mantenimiento de seguridad», que los mantenedores de etclabscore prepararon v1.12.21 unas cinco horas después de que se informara del ataque, a partir de correcciones que los core developers de ETC habían comunicado en privado, y que dejó cuatro CVE conocidos sin corregir. La v1.12.22 siguió el 2026-03-28 y la v1.13.0 de ethereumclassic/core-geth el 2026-09-14 ([Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
