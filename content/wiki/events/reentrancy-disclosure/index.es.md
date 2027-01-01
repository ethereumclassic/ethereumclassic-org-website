---
title: Se revelan las llamadas recursivas en contratos de Ethereum
summary: Peter Vessenes describió cómo se podía volver a llamar a un contrato antes de que terminara de actualizar su saldo.
translation: machine
---

Una transferencia de ether podía entregar el control al código del destinatario. Si el remitente registraba la retirada solo después de que la transferencia retornara, el destinatario podía solicitar otra retirada contra el mismo saldo.
