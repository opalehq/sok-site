---
title: Primeiros passos
description: Instale o S.O.K, conheça a interface e arrume a sua primeira pasta.
order: 1
---

O S.O.K (Storage Organisation Kit) identifica os seus ficheiros multimédia através de bases de dados online e depois renomeia-os e move-os para uma biblioteca limpa, compatível com Plex, Jellyfin e Kodi.

## Instalação

O S.O.K está disponível para **Windows 10 e 11 (64 bits)**, **macOS em Apple Silicon** (M1 ou posterior) e **Linux** (64 bits, Intel/AMD ou ARM).

### Windows

1. Vá à página [Transferir](/pt/download) e transfira o instalador (`SOK_Setup_vX.Y.Z.exe`).
2. Execute o instalador. Está em inglês; marque **Create a desktop shortcut** se quiser um atalho no ambiente de trabalho.
3. Inicie o **S.O.K** a partir do menu Iniciar ou do ambiente de trabalho.

> O Windows SmartScreen pode mostrar um aviso na primeira vez que executa o instalador. Clique em **Mais informações** e depois em **Executar mesmo assim**.

### macOS

1. Vá à página [Transferir](/pt/download) e transfira a imagem de disco (`SOK_macOS_vX.Y.Z.dmg`).
2. Abra a imagem de disco e arraste o **S.O.K** para a pasta **Aplicações**.
3. Inicie o **S.O.K** a partir da pasta Aplicações ou do Launchpad.

> Da primeira vez que abre o S.O.K, o macOS indica que não consegue verificar o programador. Feche a mensagem, abra **Definições do Sistema → Privacidade e segurança**, desça até ao fim e clique em **Abrir mesmo assim** junto à mensagem sobre o S.O.K. Confirme com a sua palavra-passe. Só precisa de o fazer uma vez.

### Linux

O S.O.K é distribuído como AppImage: um único ficheiro que funciona na maioria das distribuições, sem nada para instalar.

1. Vá à página [Transferir](/pt/download) e transfira a AppImage do seu processador:
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) para a maioria dos PC.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) para os PC ARM.

   Não tem a certeza? Execute `uname -m` num terminal: mostra `x86_64` ou `aarch64`.
2. Permita que o ficheiro seja executado: clique nele com o botão direito no gestor de ficheiros, abra **Propriedades** e ative **Permitir executar o ficheiro como programa** (o texto depende do seu ambiente de trabalho). Num terminal: `chmod +x SOK_Linux_*.AppImage`.
3. Faça duplo clique no ficheiro para iniciar o **S.O.K**. Ele adiciona-se ao menu de aplicações, para que da próxima vez o possa iniciar a partir daí.

> A versão Intel/AMD precisa do Ubuntu 22.04, Debian 12, Fedora 35 ou de uma distribuição mais recente. A versão ARM precisa do Ubuntu 24.04, Debian 13, Fedora 40 ou mais recente.

O S.O.K funciona sem configuração: as principais bases de dados (TMDB, TVDB) incluem uma chave integrada. Só precisa de uma ligação à internet.

## A interface

No topo da janela fica a navegação:

- o cubo **S.O.K** volta à página inicial;
- **Filmes**, **Séries**, **Música**, **Livros** e **Jogos** abrem a página de cada tipo. Um pequeno número ao lado de uma página indica quantos ficheiros tem por arrumar;
- à direita, as prateleiras abrem a [Biblioteca](/pt/guide/library), o relógio o [Histórico](/pt/guide/history) e a roda dentada as [Definições](/pt/guide/settings).

No Mac, o menu **Ver** também abre as páginas: <kbd>Cmd</kbd>+<kbd>1</kbd> para a página inicial, de <kbd>Cmd</kbd>+<kbd>2</kbd> a <kbd>Cmd</kbd>+<kbd>6</kbd> para os cinco tipos, <kbd>Cmd</kbd>+<kbd>Y</kbd> para o Histórico.

Todas as páginas têm a mesma disposição: à esquerda o que há por arrumar, e à direita a **cena**, que mostra o elemento escolhido (o cartaz ou a capa, o que o S.O.K encontrou e para onde vai).

### Página inicial

A página inicial diz **Larga tudo aqui.** Largue ficheiros ou pastas em qualquer ponto da janela, ou clique em **Escolher uma pasta** (<kbd>Cmd</kbd>+<kbd>O</kbd> no Mac, <kbd>Ctrl</kbd>+<kbd>O</kbd> no Windows e no Linux).

O S.O.K ordena os ficheiros por tipo e envia cada um para a sua página, que os procura de imediato. A página inicial mostra então uma linha por tipo, com quantos ficheiros foram reconhecidos e quantos esperam pela sua resposta; **Ver** abre a página.

De alguns ficheiros o S.O.K só pode supor o tipo, como uma imagem de disco (um jogo ou um vídeo?) ou um vídeo no meio de episódios (um extra?). Aparecem por baixo dos tipos, com o motivo: escolha o tipo e clique em **Adicionar**.

À direita, **A tua biblioteca** conta o que as suas pastas de destino contêm e diz como correu a última verificação; **Ver** abre a [Biblioteca](/pt/guide/library). **Os teus discos** mostra o espaço usado e livre em cada disco do seu computador. Uma faixa recorda a sua última arrumação, com **Anular esta arrumação**.

### Arrumar tudo

Quando os seus ficheiros estão reconhecidos, **Arrumar tudo** arruma de uma vez tudo o que está **Pronto**, em todas as páginas. O atalho funciona a partir de qualquer página: <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> no Mac, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> no Windows e no Linux.

A página inicial começa por listar o que vai ser arrumado, tipo a tipo: cada um vai para a pasta de destino do seu tipo, e **Os teus discos** mostra o espaço que cada disco terá depois. Nada se move antes de **Arrumar**. Só os ficheiros Prontos são arrumados: os que esperam pela sua resposta ficam onde estão, e um tipo sem pasta de destino também fica.

A arrumação faz-se tipo a tipo, e pode ir para outra página entretanto. No fim, cada tipo é uma renomeação própria no [Histórico](/pt/guide/history), que se pode anular por si; **Ver o que espera** abre o que ainda precisa de si.

## A sua primeira arrumação

A forma mais rápida de ver o S.O.K em ação é uma série:

1. Abra **Séries**.
2. Largue a pasta dos seus episódios na janela, ou clique em **Escolher uma pasta**. O S.O.K agrupa os episódios por série e procura cada série.
3. Clique em **Mudar de pasta** em baixo e escolha para onde vão as suas séries. É aí que a sua biblioteca será criada. Também a pode definir de uma vez por todas em [Definições → Destinos](/pt/guide/settings#destinos).
4. Verifique os novos nomes na lista e clique em **Arrumar os episódios** (<kbd>Cmd</kbd>+<kbd>R</kbd> no Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> no Windows e no Linux).

Não há confirmação: pode parar a arrumação com **Parar**, e anulá-la. No fim, a página indica quantos ficheiros foram arrumados, com **Abrir a pasta** e **Anular a arrumação**: os ficheiros voltam exatamente para onde estavam.

> **Importante:** por predefinição, os ficheiros são **movidos**: saem da pasta de origem e vão para o destino. Escolha **Ligação física** ou **Copiar** em [Definições → Comportamento](/pt/guide/settings#comportamento) para manter os originais. Pode anular uma arrumação a partir da página [Histórico](/pt/guide/history), desde que os ficheiros não tenham sido movidos entretanto.

## Próximos passos

- [Séries](/pt/guide/tv-shows): séries, temporadas e episódios
- [Filmes](/pt/guide/movies): renomear de uma vez uma pasta inteira de filmes
- [Música, livros e jogos](/pt/guide/music-books-games)
- [Verificação da biblioteca](/pt/guide/library): episódios em falta, duplicados, nomes a corrigir
- [Histórico e anulação](/pt/guide/history): repor ficheiros renomeados
- [Definições](/pt/guide/settings): destinos, nomes de ficheiros, fontes, tema e idioma
- [Perguntas frequentes e resolução de problemas](/pt/guide/faq)
