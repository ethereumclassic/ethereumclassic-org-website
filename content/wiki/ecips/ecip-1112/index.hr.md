---
title: Trezor suvereniteta
summary: Definira Sovereignty Vault (trezor suvereniteta), trajnu adresu koja bi prema ECIP-1111 primala ETC-ove prihode od osnovne naknade, postavljenu kao standardni nadogradivi OpenZeppelin proxy.
aliases: [ECIP-1112]
translation: machine
---

[[cody-burns]] i [[chris-mercer]] izradili su ECIP-1112 2025-07-04. Najava od 2025-07-04 navela ga je kao „Olympia Treasury Contract”, a sadašnji tekst naziva ga Sovereignty Vault.

Adresa se fiksira u konfiguraciji lanca klijenata forkom koji aktivira [[ecip-1111]], dok logika iza nje ostaje nadogradiva. ECIP zahtijeva neizmijenjeni OpenZeppelin `TransparentUpgradeableProxy` čije se ovlaštenje za nadogradnju postavlja pri stvaranju i ne može se premjestiti. Svaka implementacija mora raspoloživu vrijednost uzimati iz vlastitog stanja računa, jer uplata na razini konsenzusa ne izvršava nikakav kod ugovora i nikada ne bi ažurirala interni brojač.

Ugovor mora biti postavljen i dostupan za provjeru, s objavljenom adresom, verificiranim izvornim kodom i tablicom uloga, prije nego što se zakaže aktivacijski blok. ECIP-1112 ne dodaje vlastita pravila konsenzusa. Upravljanje stanjem računa prepušteno je drugim ECIP-ovima, kao što su [[ecip-1113]] i [[ecip-1114]]. Ima status Draft.
