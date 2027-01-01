---
title: Add OpenRPC Service Discovery To JSON-RPC Services
summary: Adds an rpc.discover method to JSON-RPC servers that returns an OpenRPC description of the API. Still a Draft, but core-geth implements it.
aliases: [ECIP-1053]
status: stub
number: 1053
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Interface
created: 2019-02-25
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1053
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1053, https://github.com/open-rpc/spec, https://etclabscore.github.io/core-geth/JSON-RPC-API/openrpc/]
seeAlso: [core-geth]
---

Shane Jonas and [[zachary-belford]] of ETC Labs wrote ECIP-1053 in February 2019. A node answers `rpc.discover` with an [OpenRPC](https://github.com/open-rpc/spec) document listing its methods, parameters and results, which tools can use to generate documentation and client libraries.

The ECIP is still a Draft. [[core-geth]] supports the discovery method over HTTP, WebSocket and IPC, as its [documentation](https://etclabscore.github.io/core-geth/JSON-RPC-API/openrpc/) describes.
