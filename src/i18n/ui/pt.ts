import type { Dict } from './en';

// European Portuguese (pt-PT), with the formal address.
const pt: Dict = {
  meta: {
    title: 'S.O.K - Organizador de multimédia gratuito para Plex, Jellyfin e Kodi',
    description:
      'O S.O.K é uma app gratuita e de código aberto para Windows, macOS e Linux que muda o nome e arruma os seus filmes, séries, música, livros e jogos numa biblioteca limpa.',
    imageAlt: 'S.O.K - Storage Organisation Kit, o organizador de multimédia gratuito',
    schemaDescription:
      'App gratuita e de código aberto para Windows, macOS e Linux que identifica, muda o nome e arruma filmes, séries, música, livros e jogos numa biblioteca compatível com Plex, Jellyfin e Kodi.',
  },
  home: {
    title: 'S.O.K - Organizador de multimédia gratuito para Plex, Jellyfin e Kodi',
    description:
      'Mude o nome e arrume automaticamente os seus filmes, séries, música, livros e jogos. O S.O.K é uma app gratuita e de código aberto para Windows, macOS e Linux que cria uma biblioteca limpa para Plex, Jellyfin e Kodi.',
  },
  features: {
    title: 'Funcionalidades - S.O.K, organizador de multimédia',
    description:
      'Arrume os episódios em pastas de temporada, mude o nome de filmes em lote, personalize o formato dos nomes e obtenha metadados do TMDB, do TheTVDB e de outros. Descubra tudo o que o S.O.K faz.',
    heading: 'Funcionalidades',
    intro:
      'O S.O.K identifica os seus ficheiros multimédia, dá-lhes nomes limpos e arruma-os numa biblioteca que os servidores multimédia compreendem.',
    before: 'Antes',
    after: 'Depois',
    formatsAnchor: 'nomes-de-ficheiros',
    highlights: [
      {
        title: 'Séries, arrumadas por série e temporada',
        text: 'Largue uma pasta de episódios: o S.O.K reconhece a série, transfere os títulos dos episódios e move cada ficheiro para a pasta da sua temporada. Lê nomes como S01E02, 1x02 e «Season 1 Episode 2».',
        after: 'Breaking Bad/Temporada 1/Breaking Bad S01E02 O gato está no saco.mkv',
        link: 'Arrumar séries',
      },
      {
        title: 'Filmes, com o nome mudado de uma só vez',
        text: 'Adicione dezenas de filmes de uma vez. O S.O.K procura cada um, marca os ficheiros prontos e deixa-o escolher o resultado certo quando vários filmes têm o mesmo título.',
        after: 'A Origem (2010).mkv',
        link: 'Mudar o nome de filmes em lote',
      },
      {
        title: 'Os seus nomes, as suas regras',
        text: 'Altere o formato dos nomes com variáveis simples como {title}, {year}, {season}, {episode} ou {quality}. Com o formato {title} ({year}) [{quality}], um ficheiro 2160p fica assim:',
        after: 'Dune - Duna (2021) [4K].mkv',
        link: 'Personalizar os formatos',
      },
    ],
    providersText:
      'Os títulos, os anos, os nomes dos episódios e as imagens vêm das bases de referência de cada tipo de multimédia. Escolha a sua fonte preferida nas definições.',
    providers: { video: 'Filmes e séries', music: 'Música', books: 'Livros', games: 'Jogos' },
    providersNote:
      'A música, os livros e os jogos também são arrumados: os álbuns em pastas de artista e de álbum, os livros em pastas de autor, e cada jogo na sua própria pasta. Consulte o <a href="/guide/music-books-games">guia</a>.',
    extrasTitle: 'E ainda',
    extras: [
      {
        title: 'Pronto para os servidores multimédia',
        text: 'Os nomes das pastas e dos ficheiros seguem as convenções do Plex, do Jellyfin e do Kodi, para que a sua biblioteca seja reconhecida de imediato.',
      },
      {
        title: 'Sem configuração',
        text: 'O TMDB e o TheTVDB funcionam de imediato, com uma chave integrada. Não é preciso criar uma conta.',
      },
      {
        title: 'Os seus ficheiros ficam consigo',
        text: 'Os seus ficheiros nunca saem do seu computador. Para os identificar, o S.O.K envia apenas pesquisas, como um título, às bases de metadados.',
      },
      {
        title: 'Pré-visualização antes de confirmar',
        text: 'Veja o nome atual e o novo nome de cada ficheiro e depois confirme. Mudou de ideias? Anule a mudança de nome na página Histórico.',
      },
      {
        title: '8 idiomas',
        text: 'Inglês, francês, alemão, espanhol, italiano, português, russo e polaco, até nos nomes das pastas de temporada.',
      },
      {
        title: 'Também num NAS',
        text: 'O S.O.K Server é uma imagem Docker com interface web: arruma sozinho as novas transferências, com ligações físicas, para que os torrents continuem a ser partilhados.',
      },
      {
        title: 'Gratuito e de código aberto',
        text: 'Publicado sob a licença MIT. O código está no GitHub.',
      },
    ],
    ctaTitle: 'Pronto para arrumar a sua biblioteca?',
    ctaDownload: 'Transferir o S.O.K',
    ctaGuide: 'Ler o guia',
  },
  download: {
    titleAll: 'Transferir o S.O.K para Windows, macOS e Linux - Organizador de multimédia gratuito',
    titleNoLinux: 'Transferir o S.O.K para Windows e macOS - Organizador de multimédia gratuito',
    description:
      'Transfira o S.O.K para Windows 10 e 11 (64 bits), macOS (Apple Silicon){linux}. Gratuito e de código aberto: mude o nome e arrume os seus filmes, séries e a sua biblioteca multimédia em poucos cliques.',
    descriptionLinux: ' e Linux (AppImage)',
    heading: 'Transferir o S.O.K',
    intro1: 'Comece hoje a arrumar a sua biblioteca multimédia.',
    intro2: 'Escolha o seu sistema abaixo.',
    windowsVersions: 'Windows 10/11 (64 bits)',
    macVersions: 'Apple Silicon (M1 ou posterior)',
    linuxVersions: 'Ubuntu, Fedora, Debian, Arch…',
    dockerVersions: 'S.O.K Server, para o seu NAS',
    downloadExe: 'Transferir o .exe',
    downloadDmg: 'Transferir o .dmg',
    appImageIntel: 'AppImage (Intel/AMD)',
    appImageArm: 'AppImage (ARM)',
    clickToCopy: 'Clique para copiar',
    copied: 'Copiado',
    copyFailed: 'Selecione o comando para o copiar',
    installGuide: 'Guia de instalação',
    tryDemo: 'Experimentar a demo',
    macNote:
      'Primeira abertura num Mac: o macOS bloqueia apps de programadores não identificados. <a href="/guide/getting-started#macos">Veja como abrir o S.O.K</a>.',
    linuxNote:
      'No Linux, escolha a AppImage do seu processador e permita que seja executada como programa. <a href="/guide/getting-started#linux">Veja como iniciar o S.O.K</a>.',
    archiveNote: 'Procura uma versão anterior? <a href="/releases">Consulte o arquivo de versões</a>.',
    others: "As outras maneiras de instalar o S.O.K",
  },
  releases: {
    title: 'Arquivo de versões - S.O.K',
    description:
      'Todas as versões publicadas do S.O.K para Windows, macOS e Linux, com as notas de versão e as ligações de transferência.',
    heading: 'Arquivo de versões',
    intro: 'Todas as versões publicadas do S.O.K. Precisa da mais recente? <a href="/download">Vá à página de transferência</a>.',
    unavailable:
      'O histórico de versões não está disponível neste momento. Consulte todas as versões no <a href="https://github.com/opalehq/S.O.K/releases">GitHub</a>.',
    version: 'Versão {version}',
    latest: 'Mais recente',
    notes: 'Notas de versão',
    noInstaller: 'Sem instalador',
    cols: ["Versão", "Data", "Transferências"],
  },
  roadmap: {
    title: 'Roteiro - S.O.K',
    description:
      'O que já está disponível, em curso e previsto para o S.O.K, o organizador de multimédia gratuito para filmes, séries, música, livros e jogos.',
    heading: 'Roteiro de desenvolvimento',
    h1: ["Roteiro", "de desenvolvimento."],
    lead: "O que está disponível, em curso e previsto para o S.O.K.",
    available: 'Disponível',
    next: 'Em breve',
    later: 'Mais tarde',
    availableItems: [
      "Filmes, séries, música, livros e jogos, reconhecidos automaticamente",
      "Apps para Windows, macOS (Apple Silicon) e Linux, com atualizações integradas",
      "Um estado «Pronto» fiável e um histórico com anulação; mover, ligação física ou cópia, e as legendas seguem o seu vídeo",
      "S.O.K Server: uma imagem Docker com interface web que arruma sozinha os ficheiros novos e avisa o Discord, o Jellyfin, o Plex, um webhook ou um script",
      "Uma demo ao vivo do S.O.K Server no site",
      "Legendas: o seu idioma lido no texto, e as de uma pasta Subs renomeadas com o seu vídeo",
      "S.O.K Server: as novas temporadas juntam-se à série que já está na sua biblioteca; os vídeos, AVI incluídos, convertidos para MKV, com os idiomas das faixas e as informações escritas lá dentro",
      "Uma verificação da biblioteca: episódios, faixas e volumes em falta, duplicados, ficheiros que não seguem os seus nomes, pastas vazias, FLAC suspeitos; nada se move sem o seu acordo",
      "Banda desenhada e manga (CBZ, CBR, CB7) com os livros, e as séries de livros lidas nos ficheiros: uma pasta por série, volume a volume",
      "Arrumar tudo o que está pronto de uma vez a partir do ecrã inicial (⇧⌘R / Ctrl+Shift+R), e a sua biblioteca num relance",
      "Música: etiquetas e capa escritas nos ficheiros",
      "Um filme ou um episódio substituído por uma versão melhor",
      "S.O.K Server: ir buscar as transferências a uma seedbox por SFTP, FTPS ou FTP",
      "S.O.K Server: notificações para o ntfy, o Gotify, o Telegram, o e-mail e os serviços do Apprise, com resumos e horas de silêncio",
      "S.O.K Server: as legendas em falta transferidas, ou adicionadas a partir da biblioteca, ao lado do vídeo ou dentro do MKV",
      "S.O.K Server: toda a sua biblioteca em cartazes, e ficheiros com o nome mudado à mão",
      "S.O.K Server: uma transferência arrumada assim que o seu cliente de torrents diz que terminou",
      "Um FLAC substituído por outro de resolução real mais alta, e um FLAC suspeito assinalado na página Histórico",
      "Filmes: as edições e as partes de um filme mantidas no seu nome",
    ],
    nextItems: [
      "Uma app móvel para o S.O.K Server",
      "Vídeos convertidos para 10 bits ou AV1",
      "Música: um MP3 substituído pela mesma faixa com um débito mais alto",
      "S.O.K Server: uma entrega do Fret arrumada assim que chega",
    ],
    laterItems: [
      "S.O.K Server: várias seedboxes",
      "Várias pastas de destino para cada tipo na app, e para a banda desenhada no S.O.K Server",
      "Emby e Kodi atualizados depois de uma arrumação",
      "Audiolivros (M4B, MP3 por capítulo), arrumados para o Audiobookshelf",
      "Os extras dos filmes e das séries (bastidores, cenas cortadas, trailers) postos nas pastas que o Plex e o Jellyfin leem",
      "Letras das faixas, sincronizadas (.lrc)",
      "Uma linha de comandos: sok sort ~/Downloads",
    ],
  },
  guide: {
    title: 'Guia de utilização',
    description: 'Saiba como instalar e usar o S.O.K para arrumar a sua biblioteca multimédia.',
    titleSuffix: '{title} - Guia do S.O.K',
    heading: 'Guia de utilização',
    intro:
      'Tudo o que precisa para instalar o S.O.K e arrumar a sua biblioteca multimédia. É novo por aqui? Comece por <a href="/guide/getting-started">Primeiros passos</a>.',
    overview: 'Índice',
    label: 'Guia de utilização',
    previous: '← Anterior',
    next: 'Seguinte →',
    onThisPage: "Nesta página",
  },
  notFound: {
    title: 'Página não encontrada - S.O.K',
    description: 'Esta página não existe.',
    heading: 'Este ficheiro perdeu-se na confusão',
    text: 'A página que procura não existe ou foi movida. Nem o S.O.K consegue arrumar o que não está lá.',
    home: 'Voltar ao início',
    guide: 'Ler o guia',
  },
  chrome: {
    "home": "S.O.K, início",
    "media": "Multimédia",
    "features": "Funcionalidades",
    "guide": "Guia",
    "resources": "Recursos",
    "download": "Transferir",
    "language": "Idioma",
    "github": "Código no GitHub",
    "openMenu": "Abrir o menu",
    "closeMenu": "Fechar o menu",
    "menu": "Menu principal",
    "chapters": "Capítulos",
    "languages": "Idiomas",
    "mediaWords": [
      "Filmes",
      "Séries",
      "Música",
      "Livros",
      "Jogos"
    ],
    "dl": {
      "yours": "O seu sistema",
      "mac": "Para os Mac com Apple Silicon.",
      "win": "Um instalador para Windows 10 e 11.",
      "linux": "Uma AppImage, sem instalação.",
      "nasTitle": "Num NAS",
      "nas": "O S.O.K arruma sozinho e avisa o Jellyfin.",
      "demoTitle": "Sem instalar nada",
      "demo": "A demonstração funciona no seu navegador.",
      "tryDemo": "Experimentar a demonstração",
      "allVersions": "Todas as versões"
    },
    "res": {
      "learn": "Aprender",
      "develop": "Desenvolver",
      "follow": "Acompanhar",
      "guideSub": "Instalar, configurar, arrumar",
      "formats": "Nomes de ficheiros",
      "formatsSub": "Cada nome, à sua maneira",
      "featuresSub": "Tudo o que o S.O.K faz",
      "docs": "Docs",
      "docsSub": "Referência da API Python",
      "source": "Código-fonte",
      "sourceSub": "GitHub, licença MIT",
      "issues": "Comunicar um problema",
      "issuesSub": "Issues do GitHub",
      "roadmap": "Roteiro",
      "roadmapSub": "O que vem a seguir",
      "releases": "Versões",
      "releasesSub": "As notas de cada versão",
      "downloadAll": "Transferência",
      "downloadSub": "Todos os ficheiros, todos os sistemas",
      "team": "O S.O.K é um projeto Opale."
    },
    "sheet": {
      "featuresSmall": "5 tipos de multimédia",
      "guideSmall": "8 idiomas",
      "downloadSmall": "4 maneiras",
      "demo": "A demonstração",
      "releasesSmall": "histórico",
      "teamLine": "Um projeto Opale"
    },
    "foot": {
      "tagline": "Filmes, séries, música, livros e jogos, arrumados para Plex, Jellyfin e Kodi.",
      "team": "Um projeto Opale",
      "help": "Ajuda",
      "code": "Código",
      "nas": "Num NAS",
      "demo": "A demonstração",
      "license": "Licença MIT",
      "credits": "© {year} Opale. Os cartazes e as fichas vêm do TMDB, TVDB, MusicBrainz, Open Library, AniList, Comic Vine e IGDB. O S.O.K não é aprovado nem certificado por estes serviços."
    }
  },
  landing: {
    "label": "Gratuito e de código aberto",
    "h1": [
      "A sua biblioteca multimédia,",
      "arrumada."
    ],
    "lead": "Filmes, séries, música, livros e jogos, nomeados e arquivados para Plex, Jellyfin e Kodi.",
    "downloadMac": "Transferir para macOS",
    "tryDemo": "Experimentar a demonstração",
    "also": "Também para Windows, Linux e como imagem Docker.",
    "wallLabel": "Algumas obras de uma biblioteca arrumada pelo S.O.K",
    "was": "era",
    "chapters": [
      "Multimédia",
      "Arrumação",
      "A app",
      "Privacidade",
      "Perguntas"
    ],
    "libs": {
      "label": "A multimédia",
      "h2": [
        "Cinco bibliotecas.",
        "Uma só app."
      ],
      "p": "Cada tipo de multimédia arruma-se à sua maneira. O S.O.K conhece cada uma.",
      "tabs": "Tipos de multimédia",
      "recognized": "Reconhecido com {bases}",
      "notes": [
        "As legendas seguem o seu filme.",
        "Uma pasta por temporada, cada episódio com o seu título.",
        "Uma pasta por álbum, as faixas por ordem.",
        "Uma pasta por autor, os acentos no sítio.",
        "Uma pasta por consola."
      ]
    },
    "sorting": {
      "label": "A arrumação",
      "h2": [
        "O que chega desarrumado",
        "volta ao seu lugar."
      ],
      "steps": [
        "Ler",
        "Reconhecer",
        "Arrumar"
      ],
      "caps": [
        "Ficheiros tal como chegam, com nomes ilegíveis.",
        "Lê cada nome, guarda o título, o ano, o episódio, e deixa cair o resto: 1080p, BluRay, x264…",
        "Procura cada obra no TMDB, MusicBrainz, IGDB… e anota a sua certeza {gauge}.",
        "Cada ficheiro vai para a sua pasta, no formato que o Plex, o Jellyfin e o Kodi esperam.",
        "<b>{filed} arrumados, 1 deixado.</b> Um vídeo desconhecido fica onde está: na dúvida, não toca em nada."
      ],
      "files": "{n} ficheiros",
      "read": "lidos",
      "found": "reconhecidos",
      "filed": "arrumados",
      "left": "deixado",
      "leftGroup": "Deixado",
      "unknown": "Não encontrado: fica onde está.",
      "field": "Quinze ficheiros arrumados pelo S.O.K"
    },
    "doubt": {
      "label": "A confiança",
      "h2": [
        "Avisa-o",
        "quando tem dúvidas."
      ],
      "p": "Cada ficheiro recebe uma nota de cinco. Quando o nome não chega, o S.O.K mostra-lhe as obras possíveis e espera pela sua escolha.",
      "noYear": "Nenhum ano no nome. A verificar.",
      "picked": "escolhido",
      "pick": "escolher"
    },
    "preview": {
      "label": "A pré-visualização",
      "h2": [
        "Nada se mexe",
        "sem si."
      ],
      "p": "Vê cada nome antes e depois. Um só botão arruma o lote inteiro.",
      "cap": "9 filmes por arrumar.",
      "more": "+ 6 outros",
      "button": "Arrumar 9 filmes"
    },
    "history": {
      "label": "O histórico",
      "h3": [
        "Um erro?",
        "Anulado."
      ],
      "p": "As últimas 100 arrumações ficam no histórico. Um ficheiro ou um lote inteiro recupera o nome antigo, no sítio antigo.",
      "rows": [
        [
          "9 filmes arrumados",
          "Hoje, 14:02"
        ],
        [
          "3 episódios de Breaking Bad",
          "Hoje, 11:40"
        ],
        [
          "Random Access Memories, 13 faixas",
          "Ontem, 21:15"
        ]
      ],
      "undo": "Anular",
      "undone": "anulado"
    },
    "server": {
      "label": "S.O.K Server",
      "h2": [
        "No seu NAS,",
        "arruma sozinho."
      ],
      "p": "Vigia as suas pastas, arruma os ficheiros novos e avisa o Jellyfin ou o Discord. O mesmo S.O.K, numa imagem Docker, com a sua interface web.",
      "tbar": "Pastas vigiadas",
      "info": "/downloads · a cada 5 min · avisa o Jellyfin, o Discord",
      "verbs": [
        "passagem",
        "novo",
        "reconhecido",
        "arrumado",
        "arrumados",
        "avisado"
      ],
      "nothing": "nada de novo",
      "episode": "Severance, temporada 1, episódio 1",
      "others": "5 outros ficheiros · 0 erros",
      "told": "Jellyfin, biblioteca atualizada · Discord",
      "image": "imagem",
      "port": "porta",
      "data": "dados"
    },
    "privacy": {
      "label": "A privacidade",
      "h2": [
        "Os seus ficheiros",
        "ficam consigo."
      ],
      "intro": "Eis tudo o que sai do seu computador para arrumar um filme. Mais nada.",
      "aria": "O que o S.O.K envia",
      "toSort": "Para arrumar",
      "rows": [
        [
          "O título «Inception», no seu idioma.",
          "em cada pesquisa"
        ],
        [
          "O cartaz, para o pôr ao lado do filme.",
          "se o ativar"
        ],
        [
          "«Há uma nova versão?»",
          "ao iniciar · desativável"
        ]
      ],
      "sent": "enviado",
      "received": "recebido",
      "never": "Nunca",
      "neverText": "o ficheiro, o seu nome completo, o seu caminho, o conteúdo da sua biblioteca.",
      "pledges": [
        "Sem conta",
        "Sem telemetria",
        "Sem publicidade",
        "Código aberto, licença MIT"
      ]
    },
    "faq": {
      "label": "O essencial",
      "h2": [
        "Perguntas?",
        "Respostas."
      ],
      "items": [
        [
          "Quanto custa o S.O.K?",
          "Nada. O S.O.K é gratuito e de código aberto, sob a licença MIT. Sem assinatura, sem versão paga."
        ],
        [
          "As bases precisam de chaves?",
          "Quase nunca. Filmes, séries, música e livros funcionam logo: o TMDB e o TheTVDB têm uma chave integrada, e o MusicBrainz, o Deezer e a Open Library não pedem nenhuma. Só os jogos e a banda desenhada precisam de uma chave gratuita (IGDB ou RAWG, Comic Vine), e o guia explica onde a criar."
        ],
        [
          "E se não reconhecer um ficheiro?",
          "Deixa-o onde está, sem lhe mudar o nome. Pode procurá-lo na app e escolher a obra certa."
        ],
        [
          "Posso escolher a forma dos nomes?",
          "Sim. Cada tipo de multimédia tem o seu formato nas definições, por exemplo <code>{title} ({year})</code> para os filmes. Os formatos predefinidos seguem o que o Plex, o Jellyfin e o Kodi esperam."
        ],
        [
          "O servidor arruma sem me perguntar?",
          "Só se o ativar. A arrumação automática está desligada no início; depois de ligada, passa pelas suas pastas a cada 5 minutos, e tudo pode ser anulado no histórico."
        ],
        [
          "Em que idiomas?",
          "Oito: Deutsch, English, Español, Français, Italiano, Polski, Português, Русский."
        ]
      ]
    },
    "last": {
      "h2": [
        "A sua biblioteca multimédia,",
        "arrumada."
      ],
      "yours": "o seu sistema",
      "ways": "Todas as maneiras de instalar o S.O.K",
      "nas": "Num NAS",
      "plats": [
        [
          "Apple Silicon",
          ".dmg"
        ],
        [
          "Instalador",
          ".exe"
        ],
        [
          "AppImage",
          "x86_64 · aarch64"
        ],
        [
          "Docker",
          "interface web"
        ]
      ]
    }
  },
  featuresPage: {
    "h1": [
      "Cada coisa",
      "no seu lugar."
    ],
    "chapters": [
      "Séries",
      "Filmes",
      "Formatos",
      "Bases",
      "E ainda"
    ],
    "basesLabel": "As bases",
    "restLabel": "O resto",
    "h2": [
      [
        "As séries, arrumadas",
        "por série e temporada."
      ],
      [
        "Os filmes, renomeados",
        "num só lote."
      ],
      [
        "Os seus nomes,",
        "as suas regras."
      ],
      [
        "Metadados de",
        "bases de referência."
      ]
    ],
    "reads": "Também lê",
    "batch": {
      "count": "12 filmes",
      "status": "11 prontos · 1 por escolher",
      "ask": "Vários filmes têm este título: por escolher.",
      "more": "+ 9 outros",
      "button": "Renomear os 11 prontos"
    },
    "fmt": {
      "cap": "Formato dos filmes",
      "where": "Definições",
      "try": "Experimente: o nome muda enquanto escreve."
    }
  },
};

export default pt;
