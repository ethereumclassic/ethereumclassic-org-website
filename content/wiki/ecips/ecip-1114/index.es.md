---
title: Proceso de propuestas de financiación de Ethereum Classic
summary: Define las Ethereum Classic Funding Proposals (ECFP), el proceso sin permisos para solicitar, votar y pagar fondos de la tesorería de Olympia.
translation: machine
---

[[cody-burns]] y [[chris-mercer]] crearon ECIP-1114 el 2025-07-04. Cualquiera puede presentar una ECFP, que incluye un identificador, un destinatario, un importe y metadatos. Una propuesta pasa de la presentación a una votación de Olympia DAO conforme a [[ecip-1113]] y de ahí a una ejecución con timelock.

Cada pago va ligado a un hash de sus metadatos fuera de la cadena, y la tesorería solo ve datos opacos de destino, valor y calldata. Contra el spam, la ECIP establece umbrales de participación, plazos de espera entre propuestas y periodos de revisión de los borradores. También describe una Ethereum Classic DAO LLC opcional, registrada en Wyoming, para gestionar los pagos en moneda fiduciaria sin tener autoridad alguna sobre la tesorería.

ECIP-1114 no añade lógica de consenso y es un borrador.
