---
title: Verificação da biblioteca
description: Descubra o que falta à sua biblioteca, os seus duplicados e os nomes a corrigir, e corrija-os de uma vez.
order: 6.5
---

A **Biblioteca** olha para as suas pastas de destino, a biblioteca que o S.O.K construiu, e lista o que merece um olhar: episódios em falta, duplicados, nomes que não seguem o seu formato. Lê os nomes e os tamanhos dos ficheiros, e o som ou a qualidade de alguns: nenhum ficheiro é alterado. Nada se move antes de clicar em **Corrigir**, e cada correção pode ser anulada.

## Verificar a sua biblioteca

Clique nas prateleiras no canto superior direito da janela e depois em **Verificar agora**. A verificação lê as suas pastas, pergunta depois aos serviços online o que falta às suas séries e álbuns, e lê por fim o som dos seus ficheiros FLAC. Pode ir para outra página entretanto, ou clicar em **Parar**.

O S.O.K verifica a biblioteca uma vez sozinho, quando escolhe a sua primeira pasta de destino. Depois disso, verifica quando o pede, ou ao abrir quando a última verificação tem mais de uma semana, se **Verificar a biblioteca ao abrir** estiver ativado em [Definições → Biblioteca](/pt/guide/settings#biblioteca).

A página inicial mostra o que a sua biblioteca contém em **A tua biblioteca**, e quantos pontos a última verificação deixou por ver.

## O que encontra

| Ponto | O que significa |
| --- | --- |
| **Episódios em falta** | Só os episódios já emitidos, nas temporadas que tem, sem os especiais. |
| **Faixas em falta** | De um álbum conhecido com certeza. Com edições diferentes, o S.O.K não diz nada. |
| **Volumes em falta** | De uma série de livros ou de banda desenhada, só entre o seu primeiro e o seu último volume: o S.O.K não sabe onde uma série termina. |
| **Duplicados** | O mesmo filme, episódio, faixa ou livro duas vezes. O S.O.K mantém a melhor qualidade (resolução, codec e HDR, origem; um FLAC antes de um MP3), ou deixa-o escolher. Duas edições ou duas partes de um filme não são duplicados. |
| **Nomes a corrigir** | Um ficheiro cujo nome não segue o seu [formato](/pt/guide/settings#nomes-de-ficheiros), com o novo nome a dar-lhe. Um episódio sem número recebe o nome encontrado no TMDB, quando não há qualquer dúvida. |
| **Pastas de temporada erradas** | Um episódio na pasta de outra temporada. |
| **Pastas vazias** | Uma pasta que ficou vazia, ou só com ficheiros auxiliares e sem média. |
| **FLAC suspeitos** | Faixas provavelmente feitas a partir de um ficheiro comprimido (MP3, AAC…). Apenas a título informativo: nada se move. |
| **Por identificar** | Uma série ou um álbum de que o S.O.K não tem a certeza. Escolha-o uma vez: o S.O.K lembra-se e compara-o de imediato. Não está na lista? Procure-o à mão: o artista e o álbum, ou o título da série. |

O S.O.K não transfere nada: um episódio ou uma faixa em falta é um lembrete. Quando uma pasta de destino não está lá (um disco desligado), a verificação diz-o e deixa de fora os seus ficheiros, em vez de os achar todos em falta.

## Corrigir

Os pontos são ordenados pelo que precisam: **Prontos** (o S.O.K sabe o que fazer), **Por escolher**, **Por identificar**, **Para info** e **Deixados**. Clique num ponto para o ver na cena, e depois:

- **Corrigir** arruma de uma vez todos os pontos Prontos;
- **Deixar assim** mantém um ponto fora das próximas verificações; **Mostrar de novo** devolve-o.

Cada correção vai para o [Histórico](/pt/guide/history) e pode ser anulada a partir de lá. Um duplicado, um ficheiro substituído ou uma pasta de ficheiros auxiliares nunca desaparece de vez: vai para o **lixo do S.O.K**, uma pasta oculta `.sok-trash` no mesmo disco, que é esvaziada ao fim de 30 dias por predefinição (7, 30 ou 90 dias em [Definições → Biblioteca](/pt/guide/settings#biblioteca)). Até lá, anular a correção repõe-no.

## No S.O.K Server

O servidor tem a mesma verificação, a partir da tecla **Biblioteca** do seu cabeçalho. Em [Definições → Biblioteca](/pt/guide/server#definições), **Verificar a biblioteca todas as semanas** executa-a de noite, uma semana após a última verificação, quando nada mais está a correr; está ativado por predefinição e só assinala. Consulte [S.O.K Server](/pt/guide/server#verificação-da-biblioteca). O servidor mostra também toda a sua biblioteca em cartazes, muda o nome de ficheiros à mão e adiciona legendas.
