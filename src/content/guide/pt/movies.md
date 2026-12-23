---
title: Filmes
description: Renomeie muitos ficheiros de filmes de uma vez, cada um associado ao seu próprio filme.
order: 3
---

A página **Filmes** renomeia todo um lote de filmes de uma vez: cada ficheiro é associado ao seu próprio filme.

**Formatos suportados:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Passo a passo

### 1. Adicione os seus filmes

Largue os seus ficheiros de vídeo ou pastas na janela, ou clique em **Escolher uma pasta**. O S.O.K procura vídeos dentro das pastas, subpastas incluídas. Pode largar mais ficheiros a qualquer momento: juntam-se à lista.

O S.O.K procura depois cada ficheiro sozinho, a partir do nome.

### 2. Verifique a lista

Cada filme é uma linha: o cartaz, o título e o ano encontrados, e por baixo o que o ficheiro **era**, o seu nome original. À direita, a qualidade lida no nome (`4K`, `1080p`…) e um indicador de cinco marcas: o grau de certeza do S.O.K sobre o resultado.

Clique numa linha, ou desloque-se com as teclas <kbd>↑</kbd> e <kbd>↓</kbd>, para a ver na cena: o cartaz, o formato, o tamanho, a base que o reconheceu e o caminho completo onde **será arrumado**.

A frase por baixo do título resume a lista, por exemplo *6 reconhecidos. 1 espera pela tua resposta.* Um filme é reconhecido quando um resultado tem o título do ficheiro e, se o ficheiro indicar um, o seu ano. Os outros esperam pela sua resposta:

- **Vários resultados possíveis**, ou **nada encontrado** (o título mostra *Título desconhecido*): a cena pergunta **Que filme é?** Escreva o título no campo de pesquisa (acrescente o ano para distinguir remakes: `Dune 2021`) e clique no resultado certo. **Cancelar** volta à cena.
- **O resultado está errado**: clique em **Não é isto** na cena, depois pesquise e escolha o certo.
- **O ficheiro não é um filme**, ou quer deixá-lo de fora: clique em **Deixar este ficheiro**. Sai da lista e fica onde está.

### 3. Escolha o destino

O destino dos filmes é o de [Definições → Destinos](/pt/guide/settings#destinos). Para o mudar, clique em **Mudar de pasta** em baixo. A linha por baixo das teclas indica para onde vão os filmes e quantos ficheiros não reconhecidos ficam onde estão.

### 4. Arrume

Clique em **Arrumar os filmes**: o seu número é o dos filmes reconhecidos. O atalho é <kbd>Cmd</kbd>+<kbd>R</kbd> no Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> no Windows e no Linux.

Só os filmes reconhecidos são renomeados; os outros ficam na lista. Não há confirmação: a lista mostra cada ficheiro enquanto se move, e **Parar** para depois do ficheiro em curso (o que já está arrumado continua arrumado). Entretanto, pode ir para outra página.

No fim, a página diz *5 filmes arrumados.*, com cada novo caminho, o tempo gasto e o que ficou no lugar. **Abrir a pasta** mostra o destino; **Anular a arrumação** repõe cada ficheiro exatamente onde estava. Um ficheiro que ainda espera tem uma tecla **Escolher**: escolha o seu filme e arrume de novo.

## Resultado

Com o formato predefinido, cada ficheiro é renomeado para `Título (Ano)` na pasta de destino:

```text
Filmes/
├── A Origem (2010).mp4
├── Dune - Duna (2021).mkv
└── Matrix (1999).mkv
```
Pode mudar o formato em [Definições → Nomes de ficheiros](/pt/guide/settings#nomes-de-ficheiros), por exemplo para acrescentar a qualidade com `{quality}`. As legendas seguem o seu filme (consulte [Definições → Comportamento](/pt/guide/settings#comportamento)).

Uma edição especial mantém o seu nome, `Heat (1995) - Director's Cut.mkv`, e um filme em vários ficheiros mantém as suas partes: `Dune (2021) - cd1.avi` e `Dune (2021) - cd2.avi`.

## Já na sua biblioteca

Antes de arrumar, o S.O.K vê se a sua biblioteca já tem o filme: o mesmo ficheiro, ou o mesmo filme na sua pasta. Compara então apenas o que lê com certeza: a **resolução**, depois o **codec** e o HDR, depois a **origem** (WEB, Blu-ray, Remux). O tamanho nunca decide sozinho. A qualidade do ficheiro antigo vem do seu nome, do seu nome original no Histórico, ou do próprio ficheiro quando o [MKVToolNix](/pt/guide/settings#ferramentas) está presente.

- **Melhor versão**: o novo ficheiro é melhor. A linha diz *a substituir*; clique em **Substituir** na cena. Quando arruma, o ficheiro antigo vai para o lixo do S.O.K, no mesmo disco, e as suas legendas num idioma que o novo não tem são mantidas.
- **Já na tua biblioteca**: a sua cópia é igual ou melhor. O novo ficheiro fica onde está; **Substituir mesmo assim** arruma-o na mesma.
- **Qualidade desconhecida**: o S.O.K não consegue ler a qualidade do ficheiro antigo, por isso pergunta-lhe: **Substituir** ou **Manter a antiga**.

A cena mostra os dois ficheiros lado a lado, critério a critério, e onde cada qualidade foi lida. O lixo é esvaziado ao fim de 30 dias por predefinição (consulte [Definições → Biblioteca](/pt/guide/settings#biblioteca)); até lá, anular a arrumação a partir do [Histórico](/pt/guide/history) repõe o ficheiro antigo.
