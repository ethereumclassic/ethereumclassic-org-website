---
title: Besu отказывается от Ethereum Classic
summary: В Besu 26.2.0, вышедшем 2026-03-05, убрана поддержка Ethereum Classic и Mordor, а ещё раньше, 2025-12-12, версия 25.12.0 объявила её устаревшей вместе с Proof of Work.
caption: Besu 26.2.0 убирает поддержку Classic и Mordor.
translation: machine
---

Мейнтейнеры Besu объявили 2024-09-24, что консенсус Proof of Work «намечен к упрощению и выводу из употребления», и рекомендовали плагин всем, кто захочет его сохранить, при этом «не беря на себя обязательство создавать такие плагины» ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). 2025-11-18 в issue изложили план удаления Mainnet ETC (идентификатор сети 61) и Mordor (идентификатор сети 7), исходя из того, что «никто из пользователей не полагается на Besu для сетей Ethereum Classic» ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). Релиз 25.12.0 от 2025-12-12 пометил поддержку Classic и Mordor как устаревшую ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

Удаление влили 2026-02-09 в pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Оно вышло в Besu 26.2.0 2026-03-05, где среди несовместимых изменений значилось: «Поддержка ETC Classic в Besu удалена. Это касается всех связанных с ETC хардфорков, включая Mordor и Spiral» ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu поддерживал ETC с 2019 года ([[besu-adds-etc]]).

Поддержка ETC для Besu продолжилась в [[besu-etc-plugin]], плагине, первый стабильный релиз которого, 26.6.1-etc, вышел 2026-07-03 на базе Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
