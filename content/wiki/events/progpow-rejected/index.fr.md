---
title: ETC rejette ProgPoW
summary: Le 2019-11-21, un appel des core developers a abouti à un consensus approximatif pour rejeter l’ECIP-1070 ProgPoW, tandis que la proposition Keccak-256, l’ECIP-1049, est restée sans conclusion.
caption: Les core developers rejettent ProgPoW et laissent ouverte la question de Keccak.
translation: machine
---

L’appel s’est tenu sur le Discord ETC à 13:00 UTC le 2019-11-21 pour examiner trois options, [[ecip-1049]] (SHA-3), [[ecip-1070]] (ProgPoW) et le maintien d’Ethash. Dans le compte rendu, [[yaz-khoury]] déclare : « nous devrions envoyer un signal clair à ETH et le rejeter ». Greg a dit « les clients en amont l’ont, nous devrions donc au moins l’envisager », Alex a dit que ProgPoW « doit être continuellement ajusté, énorme faille de sécurité », et [[wei-tang|Wei]] a demandé « un processus ouvert pour l’autoriser à l’avenir ». Le résultat a été un « consensus approximatif pour le rejeter, mais avec la possibilité de le remettre en brouillon si quelqu’un le défend ». Sur Keccak-256, le compte rendu note « pas encore de conclusion » ([issue 174](https://github.com/ethereumclassic/ECIPs/issues/174)).

La pull request de Khoury marquant l’ECIP-1070 comme rejetée a été fusionnée le jour même à 17:13 UTC ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)). AMBCrypto a cité un article de blog antérieur dans lequel [[bob-summerwill]] évoquait « d’éventuelles poursuites judiciaires à l’avenir », puisque les développeurs anonymes à l’origine d’IfDefElse refusaient de signer des accords de licence de contributeur. Terry Culver, PDG d’[[etc-labs]], a déclaré par courriel à AMBCrypto qu’« ETC n’envisage pas de changer d’algorithme de minage » ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)).
