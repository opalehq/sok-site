---
title: Música, livros e jogos
description: Renomeie e arrume álbuns, faixas, livros e jogos numa biblioteca limpa.
order: 4
---

Estas páginas funcionam como a página [Filmes](/pt/guide/movies): largue os seus ficheiros, verifique a lista, escolha o destino com **Mudar de pasta** e clique na tecla em baixo (**Arrumar as faixas**, **Arrumar os livros**, **Arrumar os jogos**). Os elementos de que o S.O.K não tem a certeza esperam pela sua resposta na cena; **Não é isto** e **Deixar este ficheiro** funcionam da mesma forma.

> **Importante:** por predefinição, os ficheiros são **movidos**, não copiados (consulte o modo de ficheiro em [Definições → Comportamento](/pt/guide/settings#comportamento)). Pode anular uma arrumação no fim da página ou a partir da página [Histórico](/pt/guide/history).

## Música

**Formatos suportados:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

A página **Música** mostra capas. Largue álbuns e faixas soltas em conjunto: as faixas de uma pasta de álbum formam um álbum, procurado como álbum, e uma faixa sozinha é procurada como faixa. A frase por baixo do título indica quantos álbuns foram encontrados (*Em 2 álbuns.*).

Clique numa capa para ver o álbum na cena, com as suas faixas e a duração. Quando o S.O.K não tem a certeza, a cena pergunta **O que é?**: procure o álbum ou o título, com o artista se quiser, e clique no resultado certo.

O S.O.K usa o artista, o álbum e o ano do álbum encontrado online, e o título e o número de cada faixa a partir das etiquetas (ou do nome, como `01 - Título.mp3` ou `Artista - Álbum - 01 - Título.mp3`). Uma faixa solta é reconhecida quando um resultado tem o seu título e, se o ficheiro os indicar, o artista e o álbum. Uma faixa encontrada apenas em coletâneas espera sempre pela sua resposta: escolha a edição certa.

As faixas seguem o [formato da música](/pt/guide/settings#nomes-de-ficheiros), `{artist} - {album}/{track} - {title}` por predefinição. A `/` cria uma pasta:

```text
Música/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```

### Etiquetas e capa

Com **Escrever as informações nas faixas** ativado (em [Definições → Música](/pt/guide/settings#música)), o S.O.K escreve o artista, o artista do álbum, o álbum, o título, os números da faixa e do disco, o ano, o género, a capa e os identificadores MusicBrainz do álbum encontrado em cada faixa MP3, FLAC, M4A, OGG e Opus. Por predefinição, só preenche os campos vazios; **Substituir as informações que já existem** reescreve-os todos. Um campo que o serviço não tem nunca é apagado, e uma capa que a faixa já tem é sempre mantida. Está desativado por predefinição, e não é possível com ligações físicas: a faixa é a do torrent, não pode mudar.

### Um álbum que já tem

Quando a sua biblioteca já tem um álbum, o S.O.K compara-o faixa a faixa. Com **Substituir por uma versão melhor** ativado, um álbum em FLAC substitui as mesmas faixas em MP3, ou em FLAC de resolução real inferior (o que o som contém, não o que o ficheiro diz), depois de clicar em **Substituir**; as faixas antigas vão para o lixo do S.O.K. Desativado (predefinição), ficam ambos.

### FLAC suspeitos

Com **Detetar FLAC suspeitos** ativado (predefinição), o S.O.K lê o som de cada ficheiro FLAC, WAV e AIFF, cerca de um segundo por faixa, e assinala os que provavelmente foram feitos a partir de um ficheiro comprimido (MP3, AAC…): os agudos estão cortados, ou conservam os vestígios de um codificador. Uma faixa assim diz-se *FLAC suspeito*: é arrumada na mesma, mas nunca substitui nada por si só. A [verificação da biblioteca](/pt/guide/library) assinala também os FLAC suspeitos que já estão na sua biblioteca.

**Bases de dados:** Deezer e MusicBrainz (gratuitas), Spotify (com uma ligação) e Last.fm (com uma chave pessoal).

## Livros

**Formatos suportados:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

A página **Livros** recebe livros, banda desenhada e manga em conjunto. O S.O.K lê o autor e o título em nomes de ficheiros como:

- `Autor - Título.epub`
- `Autor - Título (2023).epub`
- `Autor - [Série 01] - Título.epub`

Um livro é reconhecido quando um resultado tem o seu título e o seu autor. O ano não é comparado: é muitas vezes o da primeira edição.

### Séries

O S.O.K lê a série de um livro e o seu número no nome do ficheiro, depois no próprio ficheiro (a série de um EPUB, o `ComicInfo.xml` de uma banda desenhada), depois numa pasta da série onde já está numerado. Nunca adivinha: sem série, o livro é arrumado sozinho.

Em **Definições → Nomes de ficheiros**, **Organização** escolhe a disposição: **Por série** (a predefinição de uma nova instalação) ou **Por autor**:

```text
Livros/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```
**Por autor** mantém uma pasta por livro, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### Banda desenhada e manga

Os ficheiros CBZ, CBR e CB7 são banda desenhada; um PDF é um livro, a não ser que diga na cena **É banda desenhada**. Uma banda desenhada é arrumada por série e volume, com o [formato da banda desenhada](/pt/guide/settings#nomes-de-ficheiros):

```text
Comics/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```
A banda desenhada vai com os livros, ou para uma pasta própria: **Banda desenhada** em [Definições → Destinos](/pt/guide/settings#destinos). O Kavita e o Jellyfin leem-na melhor assim. Uma banda desenhada que nenhum serviço conhece pode ainda ser arrumada a partir do seu próprio ficheiro, depois de verificar o título.

Com **Escrever a série nos ficheiros** ativado (em [Definições → Livros](/pt/guide/settings#livros)), o S.O.K escreve a série e o seu número nas bandas desenhadas CBZ e nos livros EPUB, para aplicações de leitura como o Komga e o Kavita. Não com ligações físicas.

**Bases de dados:** Google Books e Open Library (gratuitas) para os livros; AniList (gratuita) para a manga e Comic Vine (com uma chave gratuita) para a banda desenhada. Sem uma chave Comic Vine, a banda desenhada é arrumada com o seu `ComicInfo.xml` e o nome do ficheiro.

## Jogos

**Formatos suportados:** imagens de disco (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) e ROMs de cartuchos (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Os ficheiros de um mesmo jogo, como um `.cue` e os seus `.bin` ou vários discos, formam uma só linha. A pesquisa deixa de fora as etiquetas do nome (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Os jogos são arrumados por plataforma, encontrada graças a uma etiqueta `[SNES]` no nome, à extensão ou a um nome de pasta como `PS1`. Um jogo de um só ficheiro mantém as etiquetas do nome, em que as coleções de ROMs se baseiam, e segue o [formato dos jogos](/pt/guide/settings#nomes-de-ficheiros). Um jogo de vários ficheiros tem a sua própria pasta e mantém os nomes dos ficheiros, já que um `.cue` cita os seus `.bin` pelo nome:

```text
Jogos/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Bases de dados:** RAWG (com uma chave gratuita) e IGDB (com uma ligação). Consulte [Definições → Fontes](/pt/guide/settings#fontes).
