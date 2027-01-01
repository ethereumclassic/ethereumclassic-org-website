---
title: Mercado de la comisión base con recompensas para los mineros
summary: Un mercado de comisiones EIP-1559 para ETC que paga la comisión base a los mineros a lo largo de los bloques siguientes, sin quema, sin tesorería y sin contratos inteligentes.
translation: machine
---

[[istora-mandiri]] y [[diego-ll]] crearon ECIP-1120 el 2025-12-04, y se fusionó en el repositorio de ECIPs como borrador el 2026-01-12 mediante la [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547). Adopta el mercado de la comisión base de EIP-1559 de [[london]], con transacciones de tipo 2 opcionales y el opcode BASEFEE, mientras las transacciones antiguas siguen funcionando.

En lugar de quemar la comisión base, cada bloque paga a su minero una parte de las comisiones base recaudadas en una ventana de bloques anteriores. Es una forma del suavizado que Tim Roughgarden describe en su análisis de EIP-1559. Los mineros siguen recibiendo el subsidio por bloque de [[ecip-1017]] y las comisiones de prioridad.

Los parámetros provisionales son un objetivo de gas de 8,000,000, una comisión base inicial de 1 gwei, un multiplicador de elasticidad de 4 (un techo de gas de 32,000,000) y una ventana retrospectiva de 64 bloques con distribución uniforme. La ECIP indica que estos valores necesitan implementación en los clientes y pruebas antes de ser definitivos, y la investigación se sigue en [ecip1120.dev](https://ecip1120.dev). Se presenta como alternativa al modelo de tesorería de [[ecip-1111]].
