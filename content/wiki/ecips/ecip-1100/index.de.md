---
title: "MESS (Modified Exponential Subjective Scoring)"
summary: "MESS, eine Regel von Core-Geth aus dem Jahr 2020, mit der Nodes nach den Angriffen vom August 2020 tiefen Reorgs widerstanden. ECIP-1110 schaltete sie 2024 am Spiral-Block ab."
translation: machine
---

meowsbits schlug MESS am 2020-09-09 vor, nach den 51-%-Angriffen vom August 2020. Es beruht auf einem Grundsatz, den der ECIP so formuliert.

> Kleine Reorgs sind normal und gesund, große Reorgs sind verdächtig.

Ein Node mit MESS vergleicht einen vorgeschlagenen Chain-Abschnitt mit dem eigenen anhand der Gesamtschwierigkeit und der Zeit seit dem gemeinsamen Vorgänger. Je länger der konkurrierende Abschnitt verborgen blieb, desto mehr zusätzliche Schwierigkeit braucht er, bevor der Node zu ihm wechselt. Reorgs unter etwa zehn Minuten sind nicht betroffen. Das Verfahren ist eine abgewandelte Form von Vitalik Buterins Exponential Subjective Scoring und lässt die Konsensregeln unverändert. Deshalb ist es als ECBP eingereicht und brauchte keine Hard Fork.

MESS wurde auf einem Testnetzwerk namens messnet und dann auf Mordor vorgeführt. [[core-geth]] schaltete es im Mainnet bei Block 11,380,000 ein, erreicht am 2020-10-11 ([[mess-on]]). Core-Geth war der einzige Client, der es implementierte. [[ecip-1110]] deaktivierte MESS im Februar 2024 bei Block 19,250,000 mit der [[spiral]]-Fork, und der Status von ECIP-1100 wechselte zu Replaced.
