---
title: Processus de proposition de financement d’Ethereum Classic
summary: Définit les Ethereum Classic Funding Proposals (ECFP), le processus sans permission pour demander des fonds de la trésorerie d’Olympia, voter sur ces demandes et les verser.
translation: machine
---

[[cody-burns]] et [[chris-mercer]] ont créé l’ECIP-1114 le 2025-07-04. N’importe qui peut soumettre une ECFP, qui comporte un identifiant, un destinataire, un montant et des métadonnées. Une proposition passe de la soumission à un vote d’Olympia DAO selon la proposition [[ecip-1113]], puis à une exécution soumise à un timelock.

Chaque versement est lié à un hash de ses métadonnées hors chaîne, et la trésorerie ne voit que des charges opaques composées d’une cible, d’une valeur et d’un calldata. Contre le spam, l’ECIP fixe des seuils de participation, des délais entre soumissions et des périodes d’examen des ébauches. Elle décrit aussi une Ethereum Classic DAO LLC facultative, immatriculée dans le Wyoming, chargée des paiements en monnaie fiduciaire sans détenir aucune autorité sur la trésorerie.

L’ECIP-1114 n’ajoute aucune logique de consensus et est un projet (Draft).
