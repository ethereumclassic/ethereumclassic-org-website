---
title: Resistencia a ataques del 51% basada en puntos de control
summary: Propuesta de IOHK de 2020, retirada, para que una federación de nodos firme puntos de control de modo que una mayoría de hashrate no pueda revertir la historia de ETC anterior a ellos.
translation: machine
---

Investigadores e ingenieros de IOHK presentaron ECIP-1097 el 2020-08-26, citando los dos ataques de agosto de 2020. Un conjunto de nodos de puntos de control que ejecutaban Ouroboros BFT firmaría un bloque cuando una cadena se hubiera extendido `k` bloques más allá del último punto de control. Los clientes solo aceptarían cadenas que contuvieran el punto de control más reciente y, a partir de él, aplicarían la regla de la cadena más larga.

El texto describía la federación como temporal, que se desactivaría cuando el hashrate hiciera que los ataques no fueran rentables. IOHK publicó especificaciones detalladas y una implementación de referencia en GitHub. En la llamada de desarrolladores principales del 2020-09-25 se señaló que el esquema requiere un fork y la elección de miembros de un comité de confianza. Se retiró, y ETC adoptó en su lugar [[ecip-1100]] (MESS).
