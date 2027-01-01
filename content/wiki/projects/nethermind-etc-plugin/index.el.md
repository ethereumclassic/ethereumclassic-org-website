---
summary: Plugin που προσθέτει στον client Nethermind υποστήριξη για το mainnet του ETC (chain 61) και το Mordor, και εκτελείται με --config classic.
translation: machine
---

Το Netc είναι το Nethermind ETC Plugin. Μαθαίνει στο [Nethermind](https://github.com/NethermindEth/nethermind), έναν client του Ethereum γραμμένο σε C#, τους κανόνες του Ethereum Classic και του Mordor. Κάθε έκδοση διατίθεται ως μεμονωμένο plugin και ως πακέτο με το Nethermind για Linux, macOS και Windows.

Η έκδοση v2.3.0.2 κυκλοφόρησε στις 2026-12-09, χτισμένη πάνω στο Nethermind 2.3.0. Διορθώνει δύο σφάλματα συναίνεσης στο mainnet του ETC, και οι σημειώσεις της συνιστούν την αναβάθμιση σε κάθε κόμβο του mainnet. Οι ρυθμίσεις `classic` και `mordor` χρησιμοποιούν snap sync και εξυπηρετούν JSON-RPC στο 127.0.0.1:8545.

Οι εξορύκτες συνδέονται μέσω των `eth_getWork` και `eth_submitWork`. Οι κανόνες του Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) βρίσκονται στον κλάδο `forks/wasp` και δεν περιλαμβάνονται ακόμη σε καμία έκδοση. Η [σελίδα PQAI](/pqai/#nethermind-etc-plugin) έχει τις εντολές.
