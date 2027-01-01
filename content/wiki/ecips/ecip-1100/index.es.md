---
title: MESS (Modified Exponential Subjective Scoring)
summary: MESS, una regla de Core-Geth de 2020 que hacía que los nodos resistieran las reorganizaciones profundas tras los ataques de agosto de 2020. ECIP-1110 la desactivó en el bloque de Spiral en 2024.
translation: machine
---

meowsbits propuso MESS el 2020-09-09, tras los ataques del 51% de agosto de 2020. Se basa en un principio, que la ECIP cita.

> Las reorganizaciones pequeñas son normales y saludables; las grandes son sospechosas.

Un nodo que ejecuta MESS compara un segmento de cadena propuesto con el suyo según la dificultad total y el tiempo transcurrido desde su ancestro común. Cuanto más tiempo haya permanecido oculto el segmento rival, más dificultad adicional necesita para que el nodo cambie a él. Las reorganizaciones de menos de unos diez minutos no se ven afectadas. Es una forma modificada del Exponential Subjective Scoring de Vitalik Buterin y deja intactas las reglas de consenso, así que se presentó como ECBP y no necesitó ningún hard fork.

MESS se demostró en una red de pruebas llamada messnet y después en Mordor. [[core-geth]] lo activó en la mainnet en el bloque 11,380,000, alcanzado el 2020-10-11 ([[mess-on]]). Core-Geth fue el único cliente que lo implementó. [[ecip-1110]] desactivó MESS en el bloque 19,250,000, el fork [[spiral]], en febrero de 2024, y el estado de ECIP-1100 pasó a Replaced.
