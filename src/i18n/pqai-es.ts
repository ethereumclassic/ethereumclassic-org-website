import type { PqaiStrings } from "./pqai";

export const pqai: PqaiStrings = {
  title: "PQAI ETC",
  display: "Campaña de diversidad de clientes 2027",
  description:
    "Qué es PQAI, cuándo están previstos los forks Wasp y Stinger en Ethereum Classic y cómo instalar, actualizar y seguir cada uno de los cinco clientes.",
  dek: "Ethereum Classic pasará pronto por dos actualizaciones del protocolo, Wasp y Stinger, para protegerse frente a la computación cuántica y la IA.",
  goal: "Ahora mismo, la mayor parte de la red ejecuta Core-Geth, así que la red será más segura si la mayoría de los operadores cambia a un cliente alternativo. Esta página sigue el avance hacia un reparto equilibrado entre cinco clientes, con instrucciones para ejecutar cada uno.",
  newTab: "(se abre en una pestaña nueva)",
  timeline: {
    label: "El camino hasta los dos forks",
    today: { name: "Hoy", when: "Reglas de Spiral" },
    stages: { devnet: "Devnet", testnet: "Testnet", mainnet: "Mainnet" },
    when: {
      wasp: {
        devnet: "En marcha, abierta a todos",
        testnet: "Principios de febrero de 2027",
        mainnet: "Primer trimestre de 2027",
      },
      stinger: { fork: "Segundo trimestre de 2027" },
    },
  },
  choose: "Elige un cliente",
  what: {
    heading: "¿Qué es PQAI?",
    lead: "PQAI son las siglas en inglés de poscuántico e IA. Es el plan para pasar las cuentas de Ethereum Classic a firmas que un ordenador cuántico no pueda falsificar.",
    items: {
      risk: {
        title: "El riesgo",
        text: "Todas las cuentas firman con ECDSA. Un ordenador cuántico lo bastante grande podría romperlo, y se está usando la IA para buscar ataques más rápidos.",
      },
      operators: {
        title: "Operadores de nodos",
        text: "Si ejecutas un nodo, actualízalo antes de cada fork. Si solo tienes ETC, todavía no hay nada que hacer.",
      },
      wasp: {
        title: "Wasp llega primero",
        text: "[Wasp](/wasp/) permite que una dirección existente ejecute código de contrato, lo que prepara el terreno para Stinger, y fija la comisión base en cero. Todos los operadores de nodos tendrán que actualizar a una nueva versión antes del fork. Un nodo que no lo haga dejará de seguir la red.",
      },
      stinger: {
        title: "Stinger añade la nueva firma",
        text: "[Stinger](/stinger/) permite que cada cuenta pase a una firma diseñada para resistir a los ordenadores cuánticos y conserve su dirección.",
      },
    },
    learn: "Más información",
    more: {
      ecips: "ECIP",
      discussion: "Debate de las ECIP",
      calls: "Llamadas comunitarias",
      info: "Información de PQAI",
    },
  },
  figure: {
    label: "La cuota de cada cliente, desde comienzos de 2027 hasta la meta",
    nav: "Elige un cliente para ver sus instrucciones",
    today: "Hoy",
    acceptable: "Meta",
    acceptableWhy:
      "Menos de la mitad, para que un error en un cliente no pueda arrastrar consigo a la mayor parte de la red.",
    ideal: "Ideal",
    idealShare: "Cada cliente al 20%",
    idealWhy:
      "Cinco partes iguales. Si falla cualquier cliente, el 80% de los nodos sigue funcionando.",
    nodes: "{count} nodos",
    share: "{name} al {share}",
  },
  draw: {
    heading: "Encuentra tu cliente",
    plain:
      "Uno de los cuatro que no son Core-Geth si usas la red por tu cuenta. Tres cualesquiera de los cinco si gestionas un pool o un exchange con muchos usuarios.",
    roles: {
      solo: {
        name: "Participo por mi cuenta",
        about: "Se recomienda un cliente minoritario al azar.",
        why: "Cada nodo que deja Core-Geth acerca la red a un reparto equilibrado.",
      },
      pool: {
        name: "Gestiono un pool o exchange con muchos usuarios",
        about: "Se recomiendan tres clientes al azar.",
        why: "Si uno se desincroniza, puedes cambiar rápidamente a los dos que coinciden.",
      },
    },
  },
  why: {
    heading: "Prepárate antes del fork",
    items: {
      update: {
        title: "Todos deben actualizar",
        text: "El último hard fork fue [Spiral](/spiral/), en febrero de 2024. Las versiones antiguas no se sincronizarán cuando se active Wasp.",
      },
      practise: {
        title: "Practica ya",
        text: "Hoy, los 5 clientes admiten Spiral, así que puedes cambiar, sincronizar y actualizar con tiempo de sobra antes del próximo fork.",
      },
      follow: {
        title: "Sigue las versiones",
        text: "Wasp llega en una nueva versión que aún no ha salido. [Suscríbete](/feeds/pqai.xml) para enterarte y actualiza cuando esté lista.",
      },
    },
  },
  pick: {
    heading: "Elige un cliente",
    methods: { source: "Código", binary: "Binario", nix: "Nix", docker: "Docker" },
    missing: {
      source: "Aún no hay código fuente",
      binary: "Aún no hay binario",
      nix: "Aún no hay un paquete Nix que funcione",
      docker: "Aún no hay imagen de Docker",
    },
    docs: "Instrucciones de instalación de {name}",
    guide: "Guía paso a paso de Kevin Lord",
    options: { mordor: "Testnet Mordor", mine: "Minería", ports: "Junto a otro" },
    install: "Instalar",
    installStart: "Instalar e iniciar",
    start: "Iniciar",
    update: {
      binary:
        "Para actualizar, detén el nodo, vuelve a instalar e inícialo. Los datos de la cadena se conservan.",
      source: "Para actualizar, detén el nodo, ejecuta esto e inícialo",
      nix: "Para actualizar, pon la nueva versión y el hash, ambos ya rellenados aquí, y ejecuta",
      docker:
        "Para actualizar, ejecuta esto y vuelve a instalar. Los datos de la cadena se conservan.",
    },
    mining:
      "Pon la dirección que recibirá el pago. Los mineros piden trabajo al puerto RPC, al que solo puede acceder esta máquina.",
    release: "Versión",
    maintainedBy: "Mantenido por",
    noRelease: "Ninguna aún",
    follow: "Sigue las novedades",
    feed: "Versiones de {name}, por RSS",
    email: "Correo de GitHub",
    emailHow: "En el repositorio, elige Watch, Custom, Releases.",
    all: "Los cinco y las fechas de los forks, por RSS",
    more: "Más",
    page: "Acerca de",
    docsSite: "Docs",
    repo: "GitHub",
    copy: "Copiar",
    copied: "Copiado",
    manual: "Aquí no hay ningún comando para {tag}. Descárgalo desde la página de la versión.",
    clients: {
      "core-geth": {
        about:
          "Una versión de go-ethereum para Ethereum Classic y otras cadenas de prueba de trabajo, escrita en Go.",
        wasp: "En una rama",
        notes: {
          source: "Requiere Git, Go y un compilador de C.",
        },
      },
      fukuii: {
        about:
          "Un cliente independiente escrito en Scala, continuación de Mantis, de Input Output.",
        wasp: "En la versión, desactivado",
        feedNote: "También incluye compilaciones nocturnas.",
        notes: {
          binary:
            "Requiere Java 25 o posterior. Los datos anteriores a la 1.0 no se abren, así que esos nodos se sincronizan de nuevo.",
          source: "Requiere Git, Java 25 y sbt.",
          docker: "El RPC solo responde dentro del contenedor.",
        },
        mining:
          "Pon la dirección que recibirá el pago. Los mineros usan RPC en el puerto 8546, o Stratum en el 8008, donde cada minero inicia sesión con una dirección propia.",
      },
      "geth-classic": {
        about:
          "Abreviatura de Go Ethereum Classic. El go-ethereum actual, escrito en Go, con las reglas de Ethereum Classic.",
        wasp: "En una rama",
        notes: {
          source:
            "Requiere Git, Go 1.25 o posterior y un compilador de C. En una máquina que ejecutaba Core-Geth, se hace cargo de esos datos, así que detén Core-Geth y guarda antes una copia.",
          binary:
            "En una máquina que ejecutaba Core-Geth, se hace cargo de esos datos, así que detén Core-Geth y guarda antes una copia.",
          nix: "En una máquina que ejecutaba Core-Geth, se hace cargo de esos datos, así que detén Core-Geth y guarda antes una copia.",
        },
      },
      "nethermind-etc-plugin": {
        about:
          "El cliente Nethermind, escrito en C#, con un plugin que añade las reglas de Ethereum Classic.",
        wasp: "En una rama",
        notes: {
          source:
            "Esto compila solo el plugin, para un Nethermind que instalaste desde el binario. Requiere Git y el SDK de .NET.",
        },
      },
      retc: {
        about:
          "El cliente Reth, escrito en Rust, al que se han añadido la prueba de trabajo y las reglas de Ethereum Classic.",
        wasp: "En una rama",
        notes: {
          binary:
            "El proyecto lo considera experimental. Requiere un procesador x86-64 con AVX2, glibc 2.34 o posterior y, para comprobar la descarga, GitHub CLI. La primera sincronización vuelve a ejecutar toda la cadena o parte de una instantánea con `retc download`.",
          source:
            "El proyecto lo considera experimental. Requiere Git y Rust 1.100 o posterior. La primera sincronización vuelve a ejecutar toda la cadena o parte de una instantánea con `retc download`.",
        },
      },
    },
  },
};
