---
title: Definições
description: Destinos, nomes de ficheiros, fontes e chaves API, tema, idioma, comportamento e formatos de entrada.
order: 5
---

Clique na roda dentada no canto superior direito da janela. As definições cabem numa só página de secções: **Destinos**, **Nomes de ficheiros**, **Fontes**, **Aparência**, **Comportamento**, **Ferramentas**, **Biblioteca**, **Música**, **Livros**, **Formatos de entrada** e **Sobre**. Cada alteração é guardada de imediato: não há botão *Guardar*.

À direita, a **pré-visualização em direto** mostra um ficheiro de exemplo antes e depois, com o modelo de nome que está a editar.

## Destinos

A pasta de cada uma das suas bibliotecas: **Filmes**, **Séries**, **Música**, **Livros**, **Banda desenhada** e **Jogos**. Clique em **Alterar** para escolher uma.

Cada página começa com o seu destino; pode ainda escolher outro na página, com **Mudar de pasta**. As séries vão com os filmes enquanto não tiverem pasta própria, e a banda desenhada e a manga vão com os livros enquanto **Banda desenhada** estiver vazio.

## Nomes de ficheiros

Define como os ficheiros são renomeados. Clique numa linha para editar o seu modelo: as palavras entre chavetas são substituídas pelas informações do conteúdo, e as variáveis do tipo aparecem por baixo do campo. A pré-visualização à direita acompanha o que escreve. Um modelo é guardado quando o campo perde o foco, e só se puder ser usado (chavetas fechadas, só as variáveis do seu tipo).

| Conteúdo | Formato predefinido | Variáveis disponíveis |
| --- | --- | --- |
| **Filmes** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **Séries** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Música** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Livros** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **Banda desenhada** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Jogos** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Exemplos:**

- `{title} - S{season}E{episode} - {episode_title}` dá `Breaking Bad - S01E01 - Piloto.mkv`
- `{title} ({year}) [{quality}]` dá `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` dá `Daft Punk/2001 - Discovery/01. One More Time.mp3`

Nos formatos da música, dos livros e da banda desenhada, cada `/` cria uma pasta. Um valor que um ficheiro não tem é retirado com o que o rodeia: sem ano, `{title} ({year})` dá `Título`. `{season_num}` e `{episode_num}` não são completados com zeros (`1` em vez de `01`). `{series}` e `{series_number}` vêm do nome do livro ou do próprio ficheiro (consulte [Livros → Séries](/pt/guide/music-books-games#séries)). **Organização** escolhe entre **Por série**, o formato acima (a predefinição de uma nova instalação), e **Por autor**, `{author} - {title} ({year})` numa pasta própria. `{tags}` são as etiquetas do nome original do jogo, como `(USA) (Rev 1)`.

Os caracteres que o Windows proíbe nos nomes de ficheiros (`< > : " / \ | ? *`) são removidos.

## Fontes

As bases de dados online onde o S.O.K procura, por tipo de conteúdo (filmes e séries, música, livros, banda desenhada e manga, jogos, cartazes e capas).

Para um tipo com vários serviços, a primeira linha, **Procurado primeiro**, lista-os: clique num para o procurar primeiro. Depois, cada serviço tem uma linha com o seu estado:

| Estado | Serviços | O que tem de fazer |
| --- | --- | --- |
| **Chave incluída** | TMDB, TVDB, Fanart.tv | Nada. Uma chave está incluída; pode ainda introduzir a sua. |
| **Gratuito** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Nada. |
| **Por configurar** | OMDb, Last.fm, Comic Vine, RAWG | Acrescente uma chave pessoal gratuita (veja abaixo). O estado passa então a **A tua chave**. |
| **Não ligado** | Spotify, IGDB | Ligue uma conta (veja abaixo). O estado passa então a **Ligado**. |

O estado aparece na cor de aviso quando o serviço procurado primeiro ainda precisa da sua chave.

### Adicionar uma chave pessoal

1. Clique na linha do serviço e depois em **Obter**: o S.O.K abre a página onde criar uma chave gratuita.
2. Copie a chave e cole-a no campo. É guardada quando prime <kbd>Enter</kbd> ou sai do campo; esvazie o campo para a remover.

### Ligar uma conta

1. Clique na linha do Spotify ou do IGDB e depois em **Ligar**.
2. O S.O.K pede a chave de API (e o segredo, se o serviço precisar) e pode abrir a página do serviço para a criar.
3. Quando funciona, o estado passa a *Ligado*. **Desligar** remove a ligação.

> As suas chaves são guardadas cifradas no seu computador.

## Aparência

- **Tema**: **Escuro**, **Claro** ou **Sistema** (predefinido), que segue o modo claro ou escuro do seu computador.
- **Idioma**: English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. O idioma define também as palavras dos nomes das pastas (*Temporada*, *Season*, *Saison*...).

## Comportamento

| Opção | Efeito |
| --- | --- |
| **Modo de ficheiro** | **Mover** (predefinido): os ficheiros saem da pasta de origem. **Ligação física**: o original fica onde está, para que os torrents continuem a ser partilhados, sem ocupar mais espaço; o destino tem de estar no mesmo disco. **Copiar**: o original fica, e a cópia ocupa o dobro do espaço. |
| **Criar pastas em falta** | Cria as pastas de série e de temporada no destino quando não existem. |
| **Transferir cartazes** | Depois de uma arrumação, guarda o cartaz ou a capa de cada elemento onde o Plex, o Jellyfin e o Kodi o procuram: `Filme (Ano)-poster.jpg` ao lado de um filme, `poster.jpg` numa pasta de série, `cover.jpg` numa pasta de álbum ou de livro. Uma imagem já existente é mantida. Os jogos não recebem nenhuma. Desativado por predefinição. |
| **Cópia de segurança antes de renomear** | Se já existir no destino um ficheiro com o mesmo nome, guarda uma cópia com a extensão `.backup` antes de o substituir. |
| **Ignorar duplicados** | Se já existir no destino um ficheiro com o mesmo nome, deixa o ficheiro de origem onde está em vez de o substituir. |
| **Mover as legendas com os vídeos** | As legendas de um vídeo são renomeadas e movidas com ele. Ativado por predefinição. Veja abaixo. |
| **Registar operações** | Escreve cada movimento no ficheiro de registo. |

### Legendas

Com **Mover as legendas com os vídeos** ativado, um ficheiro de legendas (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`) com o nome do seu vídeo segue-o, com o idioma que indica: `Filme.pt.srt` passa a `Dune (2021).pt.srt`, `Filme.en.forced.srt` passa a `Dune (2021).en.forced.srt`.

Quando o nome não indica o idioma, o S.O.K lê o texto das legendas e acrescenta o seu idioma, só quando tem a certeza: `Filme.srt` escrito em português passa a `Dune (2021).pt.srt`.

As legendas de uma pasta **`Subs`** (ou `Subtitles`) ao lado do vídeo também o seguem: as de `Subs/<nome do episódio>/` para um episódio, as que estão diretamente em `Subs/` para um filme sozinho na sua pasta. São nomeadas pelo seu idioma, `2_English.srt` passa a `Dune (2021).en.srt`, e numeradas quando duas têm o mesmo (`Dune (2021).en.2.srt`).

## Ferramentas

O **MKVToolNix** lê a resolução e o codec de um vídeo cujo nome não diz nada, para comparar duas versões de um filme ou de um episódio (consulte [Filmes → Já na sua biblioteca](/pt/guide/movies#já-na-sua-biblioteca)). O S.O.K procura-o sozinho; se não o encontrar, clique em **Escolher mkvmerge**. Sem ele, a qualidade é lida apenas no nome do ficheiro. É gratuito em [mkvtoolnix.download](https://mkvtoolnix.download).

## Biblioteca

- **Dias no lixo**: 7, 30 (predefinição) ou 90. Quanto tempo um ficheiro enviado para o lixo do S.O.K por uma correção da [verificação da biblioteca](/pt/guide/library) ou por uma melhor versão fica lá, para poder ser reposto.
- **Verificar a biblioteca ao abrir**: quando a última verificação tem mais de uma semana. Desativado por predefinição: o S.O.K só verifica quando o pede, a partir da [Biblioteca](/pt/guide/library).

## Música

- **Substituir por uma versão melhor**: um álbum em FLAC substitui o mesmo álbum em MP3, ou em FLAC de qualidade real inferior, depois de clicar em **Substituir**. Desativado por predefinição: ficam ambos.
- **Detetar FLAC suspeitos**: lê o som das faixas sem perdas e assinala as que provavelmente foram feitas a partir de um ficheiro comprimido. Ativado por predefinição.
- **Escrever as informações nas faixas**, e **Substituir as informações que já existem**: consulte [Música → Etiquetas e capa](/pt/guide/music-books-games#etiquetas-e-capa). Desativado por predefinição, e não com ligações físicas.

## Livros

- **Escrever a série nos ficheiros**, e **Substituir as informações que já existem**: consulte [Livros → Banda desenhada e manga](/pt/guide/music-books-games#banda-desenhada-e-manga). Desativado por predefinição, e não com ligações físicas.

## Formatos de entrada

Descreve como se chamam os **seus** ficheiros, para que o S.O.K leia nomes que não conhece. Use as variáveis dos nomes de ficheiros:

1. Escolha o **Tipo** (Série de TV, Filme, Música, Livro, Jogo).
2. Escreva um padrão, por exemplo `{artist} - {year} - {album} - {track} - {title}`, e clique em **Adicionar**.
3. Verifique-o: cole um nome de ficheiro, com a extensão, no campo por baixo. O S.O.K mostra o que lê e que padrão usou.

Os seus padrões são experimentados antes das formas que o S.O.K já conhece, listadas por baixo do campo (*Reconhecidos por predefinição*).

- Os espaços, os pontos e os sublinhados são o mesmo separador: `{title} {year}` também lê `The.Matrix.1999`.
- `{ignore}` salta uma parte do nome, como a qualidade ou o grupo de lançamento: `{title} {year} {ignore}` lê `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` aceita quatro algarismos, e os números de temporada, episódio, faixa e disco aceitam algarismos.
- Um padrão de série de TV precisa de `{episode}`, os outros de `{title}`.

Um vídeo lido por um padrão de série de TV conta como episódio na página inicial, e um lido por um padrão de filme como filme.

## Sobre

- **Versão**: a versão que está a usar.
- **Verificar atualizações**: ao arrancar, o S.O.K avisa quando há uma nova versão disponível. No Linux, pode substituir a AppImage pela nova versão e reiniciar.
- **Discord Rich Presence**: mostra no seu perfil do Discord o que está a fazer no S.O.K.
- **Repor definições**: repõe cada definição no valor predefinido, depois de uma confirmação.
