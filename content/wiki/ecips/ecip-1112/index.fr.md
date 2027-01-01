---
title: Coffre de souveraineté
summary: Définit le coffre de souveraineté, l’adresse permanente qui recevrait les revenus des frais de base d’ETC au titre de l’ECIP-1111, déployé sous la forme d’un proxy évolutif OpenZeppelin standard.
translation: machine
---

[[cody-burns]] et [[chris-mercer]] ont créé l’ECIP-1112 le 2025-07-04. L’annonce du 2025-07-04 la désignait comme « Olympia Treasury Contract » (contrat de trésorerie d’Olympia), et le texte actuel l’appelle le coffre de souveraineté.

L’adresse est fixée dans la configuration de chaîne des clients par le fork qui active la proposition [[ecip-1111]], tandis que la logique qui se trouve derrière reste évolutive. L’ECIP exige un `TransparentUpgradeableProxy` OpenZeppelin non modifié, dont l’autorité de mise à niveau est définie à la construction et ne peut pas être déplacée. Chaque implémentation doit tirer la valeur dépensable du solde du compte lui-même, car le crédit au niveau du consensus n’exécute aucun code de contrat et ne mettrait jamais à jour un compteur interne.

Le contrat doit être déployé et inspectable, avec son adresse, son code source vérifié et son tableau des rôles publiés, avant qu’un bloc d’activation soit programmé. L’ECIP-1112 n’ajoute aucune règle de consensus propre. La gouvernance du solde relève d’autres ECIP, comme la proposition [[ecip-1113]] et la proposition [[ecip-1114]]. C’est un projet (Draft).
