---
summary: La actualización de ETC del 2017-01-13, en el bloque 3,000,000. Congeló la bomba de dificultad, cambió el precio de EXP y añadió la protección contra repetición de EIP-155 con el chain ID 61.
caption: Detiene la bomba y añade el chain ID 61.
translation: machine
---

Die Hard se activó en el bloque 3,000,000 el 2017-01-13 y reunió tres cambios.

El primero es [[ecip-1010]], de Igor Artamonov, que pausó la bomba de dificultad. Desde el bloque 3,000,000 hasta el 5,000,000 el exponente de la bomba se mantuvo fijo en 28, y a partir del 5,000,000 debía volver a crecer con 20 pasos (2,000,000 de bloques) de retraso respecto al calendario original. El objetivo era ganar tiempo para decidir más adelante sobre la política monetaria y el consenso. La bomba se eliminó definitivamente con la [[defuse-difficulty-bomb]].

El segundo es EIP-155, que incluye un chain ID en las transacciones firmadas para que no puedan repetirse en otra cadena. Ethereum Classic usa el chain ID 61. El tercero es EIP-160, que subió el coste de gas del opcode `EXP`.

El anuncio: [ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/).
