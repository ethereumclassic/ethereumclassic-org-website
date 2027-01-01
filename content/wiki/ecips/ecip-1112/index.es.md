---
title: Bóveda de soberanía
summary: Define la bóveda de soberanía, la dirección permanente que recibiría los ingresos por comisión base de ETC según ECIP-1111, desplegada como un proxy actualizable estándar de OpenZeppelin.
translation: machine
---

[[cody-burns]] y [[chris-mercer]] crearon ECIP-1112 el 2025-07-04. El anuncio del 2025-07-04 la presentaba como «Olympia Treasury Contract», y el texto actual la llama Sovereignty Vault.

La dirección queda fijada en la configuración de cadena de los clientes por el fork que active [[ecip-1111]], mientras que la lógica que hay detrás sigue siendo actualizable. La ECIP exige un `TransparentUpgradeableProxy` de OpenZeppelin sin modificar, cuya autoridad de actualización se fija al construirlo y no se puede trasladar. Toda implementación tiene que tomar el valor disponible para gastar del saldo de la propia cuenta, porque el abono en la capa de consenso no ejecuta código de contrato y nunca actualizaría un contador interno.

El contrato tiene que estar desplegado y poder inspeccionarse, con su dirección, su código fuente verificado y su tabla de roles publicados, antes de que se programe un bloque de activación. ECIP-1112 no añade reglas de consenso propias. La gobernanza del saldo se deja a otras ECIP, como [[ecip-1113]] y [[ecip-1114]]. Es un borrador.
