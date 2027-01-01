---
title: MESS wird eingeschaltet
summary: Core-Geth-Nodes im ETC-Mainnet beginnen bei Block 11,380,000, MESS (ECBP-1100) anzuwenden, eine Client-Regel, die nach den Angriffen vom August 2020 tiefen Reorgs widersteht.
caption: Clients wehren sich nach 2020 gegen tiefe Reorgs.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) ist in [[ecip-1100]] spezifiziert, erstellt am 2020-09-09. Es ist eine Regel auf Client-Seite, keine Hard Fork. Ein Node verlangt von einem konkurrierenden Chain-Abschnitt mehr Gesamtschwierigkeit als von seinem eigenen, und zwar in einem Verhältnis, das mit der Zeit seit dem gemeinsamen Vorfahren wächst, von etwa 1 bei kurzen Mini-Forks bis zum 31-Fachen bei Abschnitten, die etwa sieben Stunden alt sind. Abgelehnte Blöcke werden als Sidechain aufbewahrt, sodass sich eine schwerere Chain später noch durchsetzen kann.

[[core-geth]] schaltete die Regel bei Block 11,380,000 ein, gemint am 2020-10-11 um 06:42 UTC, nach Tests auf Mordor ab Block 2,380,000. Die Regel folgte auf die drei 51-%-Angriffe vom August 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] schaltete MESS bei Block 19,250,000 standardmäßig ab, demselben Block wie das Upgrade [[spiral]] im Jahr 2024.
