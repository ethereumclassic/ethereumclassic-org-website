---
title: Códigos de estado
summary: Los códigos de estado FISSION, un conjunto común de códigos de resultado de un byte para contratos inteligentes, al estilo de los estados HTTP, con estado Final como buena práctica de ETC.
translation: machine
---

Brooklyn Zelenka y Boris Mann, de FISSION, escribieron ECIP-1050 en diciembre de 2018. Los contratos devuelven un byte de estado como primer valor de retorno. El nibble alto indica una categoría (genérica, permisos, búsqueda o coincidencia, negociación, disponibilidad y otras) y el nibble bajo un motivo, como fallo, éxito o en espera, de modo que otros contratos pueden reaccionar sin intervención humana y las billeteras pueden mostrar mensajes traducidos.

Los códigos conviven con `revert` con motivo y no requieren cambios en el protocolo. ECIP-1050 es una ECBP (buena práctica) y su estado es Final.
