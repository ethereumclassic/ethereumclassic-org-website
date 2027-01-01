---
title: Preguntas frecuentes de desarrolladores
summary: Preguntas frecuentes para quienes quieren contribuir a Ethereum Classic o construir aplicaciones sobre él.
translation: machine
---

> ¿No encuentras aquí la respuesta a tu pregunta? Prueba a preguntar en el servidor de [Discord](/channels/) de la comunidad de ETC. En concreto, te puede interesar el canal `#dev-general` del Discord de ETC.

¿Quieres aprender a construir una aplicación o un protocolo sobre Ethereum Classic? Esta página es para ti.

## ¿Qué tipo de aplicaciones puedo construir en ETC? {#what-can-i-build-on-etc}

Como ETC usa la EVM, que es Turing completa, en ETC se puede desplegar cualquier tipo de sistema de contratos inteligentes, desde multifirmas hasta DeFi, NFT o lo que te dicte la imaginación. Cualquier aplicación que se pueda desplegar en Ethereum también se puede desplegar en Ethereum Classic.

Algunas otras cadenas tienen un historial de censura de ciertas aplicaciones y transacciones. Si quieres asegurarte de que tu aplicación se ejecuta exactamente como se programó, sin caídas, censura ni interferencias de terceros, ¡plantéate desplegarla en Ethereum Classic!

Para ver algunos ejemplos de aplicaciones desplegadas en Ethereum Classic, consulta la sección de [aplicaciones](/apps/).

## ¿Qué diferencia hay entre ETH y ETC al escribir aplicaciones? {#eth-vs-etc-for-app-developers}

No hay ninguna diferencia al escribir contratos. Puedes usar las mismas herramientas de desarrollo y el mismo lenguaje de programación (sobre todo Solidity) que usarías con Ethereum.

La principal diferencia con Ethereum es que ETC tiene otro ecosistema de aplicaciones, así que los contratos ya desplegados con los que puedes interactuar directamente son distintos. Si necesitas conectarte a un activo que ya existe en Ethereum, puedes usar un activo envuelto (wrapped), [puentes entre cadenas](/apps/), o incluso plantearte desplegar tu propia versión de esos activos.

## ¿Cómo puedo desarrollar aplicaciones para Ethereum Classic? {#how-to-develop-apps}

Consulta la sección de [guías de desarrollo](/development-guides/) y también la sección de [desarrollo](/development/), con tutoriales y herramientas para desplegar en Classic.

## ¿Cómo despliego en la blockchain de Ethereum Classic? {#how-to-deploy-to-etc}

Primero consigue algo de ETC para pagar el gas del despliegue de tu contrato. Después asegúrate de desplegar en la red de Ethereum Classic (Chain ID 61) y no en la red de Ethereum (Chain ID 1).

::see-also{ids="mainnet"}

## ¿Hay endpoints RPC públicos que pueda usar para desplegar en ETC? {#are-there-public-rpc-endpoints}

Sí. Si no quieres ejecutar, sincronizar y mantener tu propio nodo de Ethereum Classic, hay varios endpoints públicos de uso gratuito.

Consulta la sección de [endpoints RPC](/rpc-endpoints/) y también [ChainList.org](https://chainlist.org/chain/61).

## ¿Puedo conseguir financiación para desarrollar en Ethereum Classic? {#can-i-get-funding}

Ha habido varios programas para fomentar el desarrollo en ETC. Uno de ellos es [ETC Grants DAO](/etc-grants-dao/), para el que BITMAIN y ANTPOOL prometieron 10 millones de dólares en julio de 2022. La ETC Cooperative lo dejó a finales de 2024 y desde entonces lo gestiona BITMAIN. Pregunta si un programa acepta solicitudes antes de contar con él.

Como Ethereum Classic no tiene una tesorería centralizada, todas las contribuciones al proyecto se financian desde fuera. Eso incluye a los colaboradores que donan su tiempo y los incentivos económicos que aportan terceros.

## ¿Cómo puedo ayudar a desarrollar el protocolo de Ethereum Classic? {#how-to-help-protocol-development}

Puedes presentar propuestas de mejora del protocolo mediante el proceso [ECIP](/ecips/). También puedes ayudar a mantener el código de los clientes visitando los repositorios de GitHub de los [clientes](/clients/) con los que quieras colaborar.

::see-also{ids="ecip-1000"}
