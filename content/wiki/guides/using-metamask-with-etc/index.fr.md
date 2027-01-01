---
title: Utiliser MetaMask avec ETC
summary: Comment ajouter le réseau Ethereum Classic (chain ID 61) à MetaMask via Chainlist ou un réseau personnalisé, puis détenir de l’ETC et utiliser des applications ETC.
translation: machine
---

Dans MetaMask, ouvrez Réseaux et ajoutez un réseau personnalisé. Choisissez un RPC opérationnel du réseau principal dans la liste et vérifiez les données avant d’enregistrer. Les captures datent de 2021.

- Network Name : `Ethereum Classic`
- New RPC URL : [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID : `61`
- Currency Symbol (facultatif) : `ETC`
- Block Explorer URL (facultatif) : `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Cet article a été [écrit par Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Pour d’autres tutoriels, de la théorie et des notions de cryptomonnaie autour d’Ethereum Classic, rendez-vous sur [etherplan.com](https://etherplan.com).

## Étape 1, se connecter à MetaMask

La première étape consiste à vous connecter pour déverrouiller MetaMask.

![Étape 1](./01.png)

## Étape 2, l’écran d’accueil

Vous voyez votre écran d’accueil habituel. Ici, le réseau par défaut est Ethereum (ETH) et votre compte s’affiche comme d’habitude. Quand vous utilisez d’autres réseaux, le dernier utilisé s’affiche par défaut au déverrouillage de MetaMask.

Dans mon cas, Ethereum est le réseau affiché au départ, et mon compte ETH `0x48c1...EfF3` a un solde nul.

![Étape 2](./02.png)

## Étape 3, ouvrir le menu déroulant des réseaux

L’étape suivante consiste à ouvrir le menu déroulant des réseaux, en cliquant sur la barre où s’affiche le réseau par défaut.

Comme on le voit ci-dessus, la liste par défaut contient le mainnet d’Ethereum et ses testnets les plus populaires.

« Local Host 8545 » correspond à une connexion à un nœud Ethereum, si vous en faisiez tourner un sur votre machine.

« Custom RPC » est l’option qui permet d’ajouter des réseaux personnalisés, ici ETC.

« RPC » signifie « remote procedure call », le terme qui désigne le protocole qu’utilisent les machines pour que des programmes en appellent d’autres sur des machines distantes.

![Étape 3](./03.png)

## Étape 4, choisir Custom RPC

L’étape suivante consiste donc à cliquer sur « Custom RPC ».

![Étape 4](./04.png)

## Étape 5, le formulaire de nouveau réseau

Après avoir choisi « Custom RPC », vous voyez le formulaire d’ajout de réseau. Il affiche un message de sécurité en haut et cinq champs vides à remplir pour le nouveau réseau :

- Network Name : le nom du réseau à ajouter.
- New RPC URL : l’URL du RPC du réseau à ajouter.
- Chain ID : l’identifiant qui sert à envoyer et diriger les transactions vers le réseau à ajouter.
- Currency Symbol (facultatif) : le symbole de la monnaie du réseau à ajouter. Par exemple, « ETH » est le symbole d’Ethereum, et « ETC » celui d’Ethereum Classic.
- Block Explorer URL (facultatif) : MetaMask propose pour chaque réseau des liens vers des explorateurs de blocs pour consulter l’historique du compte, les nouvelles transactions envoyées et les soldes. Vous ajoutez donc ici un explorateur de blocs pour le réseau à ajouter.

![Étape 5](./05.png)

## Étape 6, saisir les informations du réseau Ethereum Classic

- Network Name : `Ethereum Classic`
- New RPC URL : [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID : `61`
- Currency Symbol (facultatif) : `ETC`
- Block Explorer URL (facultatif) : `https://etc.blockscout.com`

## Étape 7, Ethereum Classic dans le menu déroulant des réseaux

Une fois ETC ajouté, il apparaît dans la liste du menu déroulant des réseaux.

![Étape 7](./07.png)

## Étape 8, le même compte, mais sur ETC

Si vous ouvrez votre compte, vous remarquerez qu’il est identique à votre compte ETH. Dans mon cas, c’est le même compte `0x48c1...EfF3`.

C’est parce qu’ETH et ETC utilisent le même format de compte, si bien que les comptes Ethereum peuvent aussi servir sur Ethereum Classic.

D’ailleurs, vous vous souvenez peut-être que mon compte ETH avait un solde nul, alors qu’un solde de 1 ETC apparaît maintenant sur le même compte, mais sur Ethereum Classic. C’est parce que j’ai envoyé 1 ETC à ce compte sur le réseau Ethereum Classic pour cette démonstration.

Notez aussi que le réseau ETC s’affiche désormais dans la barre des réseaux, et que le symbole « ETC » sert maintenant à afficher le solde.

![Étape 8](./08.png)

## Étape 9, revenir sur Ethereum avec le même compte

Comme les deux réseaux utilisent le même format de compte, vous pouvez revenir sur le mainnet d’Ethereum et retrouver votre compte ETH avec le même numéro.

![Étape 9](./09.png)

## Étape 10, revenir sur Ethereum Classic avec le même compte

Pour utiliser le réseau ETC, choisissez de nouveau Ethereum Classic dans le menu déroulant des réseaux, et vous retrouverez vos soldes ETC.

![Étape 10](./10.png)

//

Je vous souhaite de réussir vos investissements et votre utilisation d’ETC !


**Code is Law**

## Informations actuelles sur le réseau

Les captures d’écran ci-dessus datent de mars 2021, et les menus de MetaMask ont changé depuis. Les pages d’aide de MetaMask décrivent aujourd’hui deux méthodes. La première est « Add a custom network » dans Networks. La seconde consiste à connecter le portefeuille sur Chainlist et à cliquer sur « Add Chain ». MetaMask précise qu’il ne gère pas les données de Chainlist, vérifiez donc les informations avant d’approuver. L’entrée Ethereum Classic de Chainlist utilise le chain ID 61 (0x3d) et le symbole ETC, et indique https://etc.blockscout.com comme explorateur Blockscout. L’ancienne adresse blockscout.com/etc/mainnet de l’étape 6 a été déplacée là. Les réseaux ajoutés dans l’extension ne se synchronisent pas avec MetaMask Mobile, ajoutez donc ETC sur chaque appareil.
