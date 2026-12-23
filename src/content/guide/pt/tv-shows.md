---
title: Séries
description: Renomeie os seus episódios e arrume-os em pastas de série e de temporada.
order: 2
---

A página **Séries** pega em episódios, de uma série ou de várias, e transforma-os numa biblioteca arrumada por série e temporada.

## Antes de começar

O S.O.K encontra o número de temporada e de episódio em cada nome de ficheiro. As formas mais comuns são:

| Forma | Exemplo |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

Um ficheiro cujo nome o S.O.K não sabe ler pode ser descrito em [Definições → Formatos de entrada](/pt/guide/settings#formatos-de-entrada).

Para um episódio sem número que já está na sua biblioteca, como `Temporada 2/05 - O título.mkv`, a [verificação da biblioteca](/pt/guide/library) procura-o no TMDB e propõe o seu nome.

**Formatos suportados:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Passo a passo

### 1. Adicione os seus episódios

Largue uma ou mais pastas na janela, ou clique em **Escolher uma pasta**. O S.O.K também procura nas subpastas. Agrupa os episódios por série, por isso uma pasta de transferências com várias séries não é problema: a frase por baixo do título diz então *Distribuídos por 2 séries.*

### 2. Verifique cada série

Cada série é uma linha: o cartaz, o título, as temporadas e o número de episódios (*Temporada 1 · 3 episódios*). Por baixo da série escolhida aparecem os seus episódios com o novo nome (*S01E01 Piloto*) e o que era cada ficheiro.

A cena mostra o cartaz da série e, para cada temporada, um quadrado por episódio: os que tem estão acesos, por exemplo *3 episódios encontrados de 7*.

Se o S.O.K não tem a certeza da série, ou não encontrou nada, a cena pergunta **Que série é?** Escreva o título e clique no resultado certo (o ano ajuda a distinguir remakes). **Não é isto** volta a procurar uma série errada, e **Deixar este ficheiro** retira-a da lista: os seus ficheiros ficam onde estão.

### 3. Escolha o destino

O destino das séries é o de [Definições → Destinos](/pt/guide/settings#destinos), normalmente a raiz da sua biblioteca de séries (por exemplo `D:\Multimédia\Séries`). Para o mudar, clique em **Mudar de pasta** em baixo.

### 4. Arrume

Clique em **Arrumar os episódios** (<kbd>Cmd</kbd>+<kbd>R</kbd> no Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> no Windows e no Linux). Não há confirmação: a lista mostra cada ficheiro enquanto se move, e **Parar** para depois do ficheiro em curso. No fim, **Anular a arrumação** repõe cada ficheiro onde estava.

## Resultado

Com as definições predefinidas, obtém:

```text
Séries/
└── Breaking Bad/
    ├── Temporada 1/
    │   ├── Breaking Bad S01E01 Piloto.mkv
    │   └── Breaking Bad S01E02 O gato está no saco.mkv
    └── Temporada 2/
        └── ...
```
A palavra *Temporada* segue o idioma da app (*Season*, *Saison*…). Quando a série já tem pastas de temporada na sua pasta, uma temporada nova recebe o mesmo estilo: `Temporada 05` ao lado de `Temporada 01`.

Pode mudar o formato dos nomes em [Definições → Nomes de ficheiros](/pt/guide/settings#nomes-de-ficheiros). Cada arrumação aparece na página [Histórico](/pt/guide/history).

## Episódios já na sua biblioteca

Tal como nos filmes, o S.O.K compara um episódio que a sua biblioteca já tem com o novo e só o substitui por uma melhor versão, depois de clicar em **Substituir** (consulte [Filmes → Já na sua biblioteca](/pt/guide/movies#já-na-sua-biblioteca)). Um pacote de temporada é avaliado episódio a episódio: a linha diz, por exemplo, *2 novos · 1 já existe*, e **Substituir** arruma os episódios novos e melhores e deixa os outros.
