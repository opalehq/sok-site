---
title: Histórico e anulação
description: Veja as renomeações que fez e reponha os ficheiros onde estavam.
order: 6
---

O S.O.K guarda as suas últimas 100 arrumações. Cada uma pode ser anulada, por inteiro ou ficheiro a ficheiro.

## Logo após uma arrumação

No fim de uma arrumação, a página tem a tecla **Anular a arrumação**. Clique nela e os ficheiros voltam para a sua pasta, com o nome antigo. Voltam também à lista: pode escolher outro resultado e arrumá-los de novo.

A página inicial também recorda a sua última arrumação numa faixa, com **Anular esta arrumação**.

## A página Histórico

Clique no relógio no canto superior direito da janela (no Mac, também **Ver → Histórico** ou <kbd>Cmd</kbd>+<kbd>Y</kbd>). As arrumações estão agrupadas por dia (hoje, ontem, mais cedo este mês); os meses mais antigos estão recolhidos numa linha cada. Cada linha indica a hora, as capas, o que foi arrumado (*5 ficheiros arrumados*), de onde e para onde, e o tamanho.

Clique numa arrumação para a ver na cena: de onde veio e para onde foi, a transferência (movidos, ligações físicas ou copiados), o tamanho e os seus ficheiros, cada um com o que **era**. Aponte para um caminho para o ler por inteiro.

- **Anular** repõe todos os ficheiros da arrumação, depois de uma confirmação.
- A tecla ao lado de um ficheiro (**Repor este ficheiro**) repõe apenas esse ficheiro. Quando uma arrumação tem muitos ficheiros, clique em *e mais N ficheiros* para os listar todos.
- **Abrir a pasta** mostra para onde foram os ficheiros.
- Uma arrumação com um **FLAC suspeito** indica-o na sua linha, e mostra essas faixas primeiro.
- Uma arrumação anulada fica marcada como *Anulado*, ou *Anulado em parte* quando só alguns dos seus ficheiros voltaram. Quando houve ficheiros movidos entretanto, a linha indica-o.
- **Limpar o histórico**, em baixo, esquece todas as arrumações, depois de uma confirmação. Os ficheiros ficam onde estão, mas as arrumações deixam de poder ser anuladas.

## O que faz a anulação

- Cada ficheiro volta para a pasta antiga, com o nome antigo. As suas legendas voltam com ele.
- Um ficheiro arrumado com uma **ligação física** ou uma **cópia** é eliminado, se o original ainda estiver lá: o original nunca se moveu.
- Se uma arrumação substituiu um ficheiro e *Cópia de segurança antes de renomear* estava ativa, o ficheiro substituído é reposto.
- Os cartazes e capas guardados pela arrumação são eliminados quando todos os seus ficheiros voltaram. As imagens que já lá estavam nunca são tocadas.
- As pastas criadas pela arrumação são eliminadas se ficarem vazias.
- Um ficheiro que uma melhor versão substituiu, ou que uma correção da [verificação da biblioteca](/pt/guide/library) enviou para o lixo do S.O.K, volta do lixo, desde que o lixo não tenha sido esvaziado.

Uma anulação **nunca substitui um ficheiro**. Um ficheiro fica onde está, e aparece na mensagem com o motivo, quando:

- foi **movido ou eliminado** depois da arrumação;
- **outro ficheiro tem o seu nome antigo** na pasta antiga.

Mova ou renomeie esse ficheiro e clique de novo em **Anular**: os ficheiros que já voltaram são ignorados.
