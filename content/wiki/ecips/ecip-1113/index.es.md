---
title: Marco de gobernanza de Olympia DAO
summary: Borrador de un marco de gobernanza para Olympia DAO, con un Governor, un módulo de votación y un timelock que serían la única vía para gastar de la tesorería de Olympia.
translation: machine
---

[[cody-burns]] y [[chris-mercer]] crearon ECIP-1113 el 2025-07-04. Especifica un Governor modular, un módulo de votación, un timelock y un ejecutor, inspirados en los contratos Governor y Timelock de OpenZeppelin. Juntos forman el único invocador autorizado a usar la interfaz de retirada de la tesorería de [[ecip-1112]].

Olympia DAO se lanza sin token de gobernanza. Los cambios en el modelo de votación, los parámetros o los módulos pasan por las Olympia Improvement Proposals (OIP), un proceso que esta ECIP define. También describe módulos opcionales de pausa de emergencia y de protección de la ejecución, y canales de DAO filiales para áreas de gasto delegadas.

Las solicitudes de financiación siguen [[ecip-1114]]. La ECIP se sitúa en la capa de aplicación, no necesita cambios de consenso propios y es un borrador.
