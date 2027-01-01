---
title: Weerstand tegen 51%-aanvallen op basis van checkpoints
summary: Ingetrokken voorstel van IOHK uit 2020 voor een federatie van nodes die checkpoints ondertekent, zodat een meerderheid van de hashrate de ETC-geschiedenis erachter niet kan terugdraaien.
translation: machine
---

Onderzoekers en engineers van IOHK dienden ECIP-1097 in op 2020-08-26, met verwijzing naar de twee aanvallen van augustus 2020. Een set checkpointing-nodes die Ouroboros BFT draait, zou een blok ondertekenen zodra een keten het laatste checkpoint met `k` blokken had verlengd. Clients zouden alleen ketens accepteren die het nieuwste checkpoint bevatten en daarna de regel van de langste keten toepassen.

De tekst omschreef de federatie als tijdelijk, om uit te schakelen zodra de hashrate aanvallen onrendabel maakte. IOHK publiceerde gedetailleerde specificaties en een referentie-implementatie op GitHub. Op de core devs call van 2020-09-25 werd opgemerkt dat het schema een fork en een keuze van vertrouwde comitéleden vereist. Het voorstel is ingetrokken, en ETC nam in plaats daarvan [[ecip-1100]] (MESS) aan.
