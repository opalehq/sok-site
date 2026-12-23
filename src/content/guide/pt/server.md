---
title: S.O.K Server
description: Instale o S.O.K num NAS ou num servidor doméstico com Docker e arrume as suas transferências a partir de uma página web.
order: 7
---

O S.O.K Server é o mesmo motor da app, numa imagem Docker com uma interface web. Instale-o num NAS ou num servidor doméstico, indique-lhe as suas pastas de transferências e arrume-as a partir de qualquer navegador, num computador, num tablet ou num telemóvel: descobre o que é cada ficheiro, mostra os novos nomes e arruma tudo de uma vez ou linha a linha. Ou deixe-o [arrumar sozinho as novas transferências](#organização-automática) e avisar o Discord, o Jellyfin ou o Plex.

Usa **ligações físicas** por predefinição: o ficheiro renomeado e a transferência são o mesmo ficheiro no disco, por isso os seus torrents continuam a ser partilhados sem ocupar mais espaço.

**[Experimentar a demo](/demo?lang=pt)**: a interface real no seu navegador, com uma biblioteca de exemplo. Nada a instalar, e nenhum ficheiro é renomeado.

## Instalá-lo

O S.O.K Server funciona em qualquer computador com Docker, em Intel/AMD e ARM (`amd64`, `arm64`). Crie um `docker-compose.yml`:

```yaml
services:
  sok-server:
    image: ghcr.io/opalehq/sok-server:latest
    container_name: sok-server
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Europe/Lisbon
    volumes:
      - /srv/sok/config:/config
      - /mnt/storage:/data
    ports:
      - 8080:8080
    restart: unless-stopped
```

Depois inicie-o com `docker compose up -d` e abra `http://<o-seu-servidor>:8080`.

| Definição | Para que serve |
| --- | --- |
| `/config` | As definições, a base de dados, o histórico e os registos. Guarde-o num disco com cópia de segurança. |
| `/data` (ou a pasta que quiser) | As suas transferências e a sua biblioteca, tal como o servidor as vê. |
| `PUID`, `PGID` | O utilizador e o grupo com que o servidor corre: os ficheiros que cria pertencem-lhes. Use os do seu utilizador do NAS (`id` num terminal). |
| `TZ` | O seu fuso horário, para as datas mostradas. |
| `8080:8080` | A porta da interface. Altere o primeiro número para usar outra. |

### Monte uma única pasta-mãe, para as ligações físicas

Uma ligação física só funciona **dentro de uma mesma montagem**. Se as suas transferências estão em `/mnt/storage/downloads` e a sua biblioteca em `/mnt/storage/media`, monte `/mnt/storage` uma única vez (`/mnt/storage:/data`) e use depois `/data/downloads` e `/data/media` nas definições.

Montá-las separadamente (`/mnt/storage/downloads:/downloads` e `/mnt/storage/media:/media`) cria duas montagens: as ligações físicas falham entre elas, mesmo no mesmo disco. As definições avisam-no antes de qualquer renomeação.

## Primeira visita

Um assistente faz uma pergunta de cada vez:

1. **Conta**: um nome e uma palavra-passe com 8 caracteres ou mais. É a única conta do servidor, para entrar a partir de qualquer dispositivo.
2. **Transferências**: as pastas onde o seu cliente de torrents ou Usenet coloca o que transfere, tal como o servidor as vê (`/data/downloads`, não o caminho do seu NAS). Escolha-as nas pastas do servidor.
3. **Biblioteca**: para onde vai cada tipo (filmes, séries, música, livros, jogos). Clique numa pasta para a mudar; um tipo que não tem pode ficar sem pasta.
4. **E o original**: **como ligações físicas** (predefinido), **como cópias** ou **movidos**.
5. **Arrumar sozinho**: sim ou não, e com que frequência (consulte [Organização automática](#organização-automática)).

**Está pronto** resume então para onde vão os ficheiros, e **Lançar a primeira análise** abre a interface. Tudo se pode mudar mais tarde nas definições.

A interface usa o idioma do seu navegador. Mantém a sessão iniciada durante 30 dias nesse navegador. Depois de 5 palavras-passe erradas, as tentativas seguintes esperam 30 segundos.

**Esqueceu a palavra-passe?** Acrescente `SOK_RESET_PASSWORD=1` e a nova palavra-passe em `SOK_PASSWORD` ao `environment` do ficheiro compose e reinicie o contentor (`docker compose up -d`). Inicie sessão com a nova palavra-passe e depois retire as duas linhas. As suas definições, o seu histórico e as suas escolhas são mantidos.

## A interface

No topo, como na app: o cubo leva à **Análise**, depois **Filmes**, **Séries**, **Música**, **Livros** e **Jogos**, cada um com o número de ficheiros que tem por arrumar. À direita, o **Histórico**, as **Definições** e a tecla para terminar sessão. Num telemóvel, um menu substitui-os.

## Analisar as suas transferências

Na página **Análise**, clique em **Analisar**. O S.O.K ordena os ficheiros das suas pastas de origem por tipo e depois procura cada um; o progresso aparece em direto, e pode mudar de página entretanto.

A página indica depois quantos ficheiros há por arrumar, com uma linha por tipo: quantos estão reconhecidos, a escolher e não encontrados, e **Ver** para abrir o seu ecrã. À direita, as suas pastas de origem e **Os teus discos**, com o espaço usado e livre.

**Por verificar** lista os ficheiros cujo tipo é uma suposição (uma imagem de disco, um vídeo no meio de episódios…), com o motivo: clique no tipo certo. O ficheiro junta-se ao seu ecrã e é procurado de imediato, e as análises seguintes lembram-se disso.

Cada nova análise mantém o que escolheu: o resultado, o texto de pesquisa e o destino de uma linha reencontrada.

## Verificar e arrumar

Cada tipo tem o seu ecrã: uma frase (*9 filmes por arrumar.*), filtros (**Todos**, **Prontos**, **A escolher**, **Não encontrados**) e a lista. Cada linha tem o cartaz, o título encontrado, o que o ficheiro **era** e o indicador de cinco marcas do grau de certeza do S.O.K. Uma série é uma só linha com os seus episódios; clique de novo nela para os recolher ou expandir.

Clique numa linha para a ver na cena à direita: o cartaz, o tamanho, o modo de ficheiro, a base que a reconheceu e onde **será arrumado**. Com várias pastas de destino para o tipo, clique naquela para onde deve ir.

| Estado | Significado |
| --- | --- |
| **Pronto** | Um resultado seguro: o título e o ano (ou o autor, o artista) correspondem. |
| **A escolher** | Vários resultados possíveis, ou uma pergunta pendente (a pasta de uma série, o idioma de uma faixa). A cena mostra os resultados, com o cartaz: clique no certo. |
| **Não encontrado** | Nada encontrado. Procure outro título na cena, ou deixe o ficheiro onde está. |

**Não é isto**, na cena, volta a procurar uma linha errada.

Clique em **Arrumar os filmes** (ou os episódios, as faixas…), em baixo, para arrumar todas as linhas prontas. Para arrumar só algumas, faça <kbd>Cmd</kbd>-clique ou <kbd>Ctrl</kbd>-clique nas linhas (<kbd>Shift</kbd>-clique para um intervalo, um toque longo num telemóvel) e depois clique em **Arrumar a seleção**. A linha por baixo da tecla indica o modo de ficheiro e para onde vão os ficheiros.

Antes de começar, o servidor verifica o espaço nos discos (consulte *Manter livre em cada disco* nas [Definições](#definições)) e, no modo de ligação física, se as ligações podem funcionar. As linhas arrumadas saem da lista; um ficheiro que não pôde ser arrumado fica na sua linha, com o motivo. No fim, **Anular isto** repõe os ficheiros.

### Uma série que já está na sua biblioteca

Quando uma série já tem uma pasta na sua biblioteca de séries, os novos episódios vão para lá, mesmo que a pasta tenha outro nome: o S.O.K reconhece-a por um identificador no nome ou no `tvshow.nfo`, pelo sítio onde já arrumou a série antes, ou por um dos títulos da série (o título original, outro idioma). A cena diz como a encontrou e que temporadas e episódios já lá estão. A pasta nunca é renomeada, e uma temporada nova recebe o estilo das outras (`Temporada 05` ao lado de `Temporada 01`).

Quando a série tem várias pastas, a linha espera: a cena pergunta **Em que pasta?** Escolha uma, ou **Pasta nova**.

### Legendas

As legendas seguem o seu vídeo (`Filme.pt.srt` passa a `Dune (2021).pt.srt`), como na app: também as de uma pasta `Subs`, e o S.O.K lê o texto das legendas sem idioma para o acrescentar (consulte [Definições → Comportamento](/pt/guide/settings#legendas)).

### Legendas em falta

Com **Transferir as legendas em falta** ativado, em **Definições → Legendas**, o S.O.K Server procura no OpenSubtitles.com, depois de cada arrumação, as legendas que faltam a um vídeo, nos idiomas que escolher. Só aceita legendas feitas para a sua versão do vídeo, e nenhuma no idioma do seu som. Não é precisa nenhuma chave; uma conta do OpenSubtitles é opcional e dá mais transferências por dia. Para encontrar as certas, o S.O.K envia uma impressão digital do vídeo, nunca o próprio vídeo. Desativado por predefinição.

**Onde as pôr** propõe **Ao lado do vídeo** (predefinição) ou **No MKV**, que inclui também as legendas que vieram com o vídeo. O MKV é então escrito de novo, por isso não com ligações físicas. Para um só filme ou episódio, **Adicionar legendas** na sua ficha da [biblioteca](#verificação-da-biblioteca) mostra as legendas que existem e adiciona a que escolher.

## Os próprios vídeos

Três interruptores de **Definições → Comportamento** alteram os vídeos, só no modo **Copiar** ou **Mover**: com ligações físicas, o ficheiro é o do torrent e não pode mudar. Estão desativados por predefinição.

### Converter os vídeos para MKV

Os vídeos MP4, M4V, MOV, TS e AVI passam a MKV enquanto são arrumados. Só o contentor muda: não se perde qualidade. O novo MKV é verificado (as faixas e a duração) antes de ocupar o seu lugar; ao menor problema, o original não é tocado e o ficheiro fica na sua linha. No modo **Mover**, o original é eliminado quando o MKV está no lugar. Um AVI cujo som ficaria dessincronizado continua em AVI.

### Completar os idiomas das faixas

Uma faixa de áudio ou de legendas sem idioma faz o Jellyfin, o Plex ou um televisor escolher a errada. O S.O.K lê as faixas dos vídeos durante a análise, e a cena mostra **Áudio sem idioma** e **Legendas sem idioma**. Com o interruptor ativado, escreve os idiomas de que tem a certeza: pelo nome da faixa (*Portuguese AC3 5.1*), pelo texto de uma legenda ou, para uma única faixa de áudio, pelo nome do ficheiro (`PT`, `VOSTFR`…) ou pelo idioma original do filme.

Clique em **Áudio sem idioma** ou **Legendas sem idioma** na cena para ver cada faixa, o que o S.O.K lhe atribui e porquê, e escolher o idioma (para uma série, uma escolha vale para todos os episódios). As suas escolhas são escritas mesmo com o interruptor desativado.

**Idioma incerto** diz o que acontece quando uma faixa não tem um idioma de que o S.O.K tenha a certeza: **Arrumar na mesma** (predefinido), **Esperar pelo áudio** ou **Esperar por tudo**. Uma linha que espera fica *a escolher*: a cena pergunta **Que idioma?**, com **Escolher os idiomas** e **Arrumar sem estes idiomas**.

### Escrever as informações nos ficheiros

O S.O.K escreve as informações do filme ou do episódio no seu vídeo: o título, o ano, os realizadores, os géneros, a sinopse e o cartaz (para um episódio, a série, a temporada, o número e o título do episódio). Um leitor, o Explorador do Windows ou o Finder mostram então o título real e o cartaz em vez do nome da transferência. Funciona com vídeos MKV e MP4, e substitui as informações já existentes.

## Organização automática

O S.O.K Server pode fazer tudo isto sozinho. Em **Definições → Organização automática**, ative **Organizar automaticamente os novos ficheiros**: pede confirmação primeiro, porque as linhas prontas vão ser arrumadas sem si, incluindo as já mostradas.

- A cada **5 minutos** (pode mudar, de 1 a 1440), o servidor olha para as suas pastas de origem.
- Um ficheiro é considerado **quando a transferência termina**: o mesmo tamanho que na passagem anterior. Os ficheiros ainda em transferência (`.part`, `.!qB`, `.crdownload`…) ficam de fora.
- O seu cliente de torrents também pode avisar o S.O.K de que uma transferência terminou: é então arrumada de imediato. Crie a chave em **Organizar no fim do torrent** e copie o comando apresentado para o seu cliente.
- Novos ficheiros terminados lançam uma análise, e depois as linhas **prontas** são arrumadas. As linhas a escolher, as não encontradas e os ficheiros por verificar **esperam por si**, como depois de um clique em **Analisar**.
- Uma linha que o utilizador deixa pronta (um resultado escolhido, uma pasta escolhida, um idioma indicado) é arrumada na passagem seguinte, mesmo sem ficheiros novos.
- A página Análise indica que está ativa, e as definições mostram a última passagem e o que arrumou.

Tudo o que arruma está no **Histórico**, marcado como arrumado pela organização automática, e anula-se como o resto.

## Já na sua biblioteca

Como na app, o S.O.K Server compara um filme ou um episódio que a sua biblioteca já tem com o novo, e só o substitui por uma versão com certeza melhor, depois de clicar em **Substituir** (consulte [Filmes → Já na sua biblioteca](/pt/guide/movies#já-na-sua-biblioteca)). A cópia antiga vai para o lixo do S.O.K, no mesmo disco. Com **Substituir uma versão melhor sem perguntar** ativado, em **Definições → Organização automática**, a organização automática substitui-a sozinha quando isso é certo; em caso de dúvida, espera por **Substituir**. Desativado por predefinição.

Quando a sua cópia é tão boa ou melhor, o ficheiro novo fica onde está, no filtro **Deixados**. **Pôr este no lixo** envia-o para o lixo do S.O.K, e o Histórico repõe-no.

## Seedbox

O S.O.K Server pode ir buscar o que está terminado na sua seedbox e depois arrumá-lo como o resto. Em **Definições → Seedbox**, ative **Trazer de uma seedbox** e indique:

- o **Protocolo**: **SFTP**, **FTPS** ou **FTP**. Em FTP, a sua palavra-passe circula em claro na rede: se a sua seedbox oferecer FTPS, escolha-o, é o mesmo FTP, cifrado;
- o **Endereço**, a **Porta**, o **Utilizador** e a sua **Palavra-passe** (ou uma **Chave SSH** em SFTP, colada sem frase-passe). São guardados cifrados;
- a **Pasta na seedbox** a observar, e a **Chegada ao servidor**: esta pasta passa a ser uma origem. Ponha-a no disco da sua biblioteca: arrumar passa a ser um simples movimento;
- a **Velocidade máxima** (vazio: sem limite) e a frequência de **Ver a cada** (5 minutos por predefinição).

**Testar a ligação** verifica tudo e diz o que a seedbox contém. Em SFTP, a chave da seedbox é aceite na primeira vez; se mudar mais tarde, o servidor pára até clicar em **Confiar na nova chave**.

Da primeira vez, o S.O.K mostra o que a seedbox já contém e não traz nada antes da sua resposta: **Trazer tudo**, **Escolher** algumas transferências, ou **Só o que chegar depois**. Pode trazer o resto mais tarde.

Um ficheiro é recolhido quando o seu tamanho deixa de mudar de uma passagem para a seguinte, e um álbum ou uma temporada chega inteiro, quando todos os seus ficheiros lá estão. Os ficheiros **ficam na seedbox**, para poder continuar a partilhá-los. Uma transferência cortada a meio retoma na passagem seguinte, e o servidor verifica o espaço livre antes de cada ficheiro. A página Análise acompanha as transferências. Com a organização automática desativada, o que chega espera na sua pasta pelo seu próximo **Analisar**.

## Verificação da biblioteca

A tecla **Biblioteca**, no cabeçalho, verifica as suas pastas de destino como a app: episódios, faixas e volumes em falta, duplicados, nomes a corrigir, pastas vazias, FLAC suspeitos (consulte [Verificação da biblioteca](/pt/guide/library)). **Verificar agora** executa-a; nada se move antes de **Corrigir**, e cada correção vai para o Histórico. Em **Definições → Biblioteca**, **Verificar a biblioteca todas as semanas** executa-a de noite, uma semana após a última verificação, quando nada mais está a correr (ativado por predefinição), e **Dias que um ficheiro fica no lixo** vai de 1 a 365 (30 por predefinição).

A página tem dois lados. **A ver** lista os pontos da verificação. **Tudo** mostra toda a sua biblioteca em cartazes: filmes, séries, álbuns e livros, com a sua qualidade, os seus episódios e o que falta.

Num filme ou numa série, **Mudar o nome à mão** abre os nomes dos seus ficheiros, para os que nenhum serviço conhece (um torneio, um espetáculo, vídeos pessoais). Mude-os um a um, substitua um texto ou numere-os todos de uma vez. Nada se move antes de **Mudar o nome**, um nome já ocupado é recusado, e as legendas seguem o seu vídeo. A verificação deixa depois estes nomes como estão.

## Notificações

O S.O.K Server avisa-o, a si e às suas outras aplicações, do que acontece. Configure-o em **Definições → Notificações**: clique numa linha, preencha-a, **Guardar** e depois **Testar**:

| Destino | O que indicar | O que faz |
| --- | --- | --- |
| **Discord** | O endereço de um webhook de um canal (definições do canal → Integrações → Webhooks) | Uma mensagem no canal |
| **ntfy** | O servidor (`ntfy.sh` ou o seu), um tópico difícil de adivinhar e, se necessário, um token | Uma notificação no telemóvel |
| **Gotify** | O seu endereço e o token de uma aplicação (Apps → Create application) | Uma notificação do seu servidor Gotify |
| **Telegram** | O token de um bot criado com o @BotFather; escreva-lhe uma vez e depois **Encontrar a minha conversa** | Uma mensagem do seu bot |
| **E-mail** | O seu servidor SMTP, a porta e a segurança, o utilizador e a palavra-passe, o remetente e o destinatário | Um e-mail |
| **Apprise** | Um endereço Apprise | Mais de uma centena de outros serviços (Pushover, Slack, Matrix, Signal…) |
| **Jellyfin** | O seu endereço (`http://jellyfin:8096`) e uma chave de API (Painel → Chaves de API) | Atualiza as bibliotecas depois de cada arrumação |
| **Plex** | O seu endereço (`http://plex:32400`) e o seu token do Plex | Atualiza as bibliotecas depois de cada arrumação |
| **Webhook** | Qualquer endereço | Envia o evento em JSON (Home Assistant, n8n…) |

Os endereços, as chaves, os tokens e as palavras-passe são guardados cifrados e nunca mais são mostrados depois de guardados.

Cada destino escolhe sobre o que é avisado: **Ficheiros ordenados**, **Ordenação automática bloqueada** (falta de espaço, renomeação recusada), **Seedbox** (um problema, e quando volta ao normal), **Verificação concluída**, **Melhor versão** (substituída, ou a aguardar a sua escolha) e **Disco quase cheio**. Depois, como enviar:

- **Detalhe**: **Curto** (uma linha) ou **Detalhado** (cartazes, campos e a lista dos ficheiros);
- **Envio**: **Sempre**, **De hora a hora** ou um **Resumo do dia** à hora que escolher;
- **Horas de silêncio**: os problemas seguem sempre de imediato, o resto espera pelo fim das horas de silêncio ou pelo resumo;
- **Multimédia**: só alguns tipos; e para o Discord, **Mencionar** para os problemas.

A pré-visualização à direita mostra a mensagem como o destino a vai mostrar. Preencha o **Endereço do S.O.K Server**, tal como abre a partir do exterior, para que as mensagens apontem para ele. **Disco quase cheio** é avisado uma vez quando um disco das suas pastas desce abaixo do limite que definiu (50 GB por predefinição; 0 desativa).

**Um script** também pode ser executado depois de cada arrumação, com a arrumação em JSON na entrada e `SOK_MEDIA_TYPE`, `SOK_RENAMED` e `SOK_AUTO` no ambiente. Por segurança, não se define a partir da página web: coloque o script numa pasta montada e indique o caminho no `environment` do contentor, por exemplo `SOK_AFTER_RENAME=/config/after-rename.sh`.

## Definições

As definições cabem numa só página de blocos, e cada alteração é guardada de imediato. À direita, a pré-visualização em direto mostra um ficheiro antes e depois, com o modelo de nome que está a editar.

- **Pastas**: as suas **origens** (vigiadas) e os **destinos** de cada tipo; o primeiro de um tipo é o predefinido. **Banda desenhada** é a pasta da banda desenhada e da manga do separador Livros; vazio, vão com os livros. Clique em **Procurar…** para escolher uma pasta do servidor.
- **Comportamento**: o **modo de ficheiro** (**Ligação física**, predefinido, **Copiar** ou **Mover**), depois os mesmos interruptores da app (consulte [Definições](/pt/guide/settings#comportamento)), os [três interruptores dos vídeos](#os-próprios-vídeos), **Idioma incerto** e **Manter livre em cada disco** (1 GB por predefinição): antes de arrumar, o servidor verifica se os discos que recebem cópias mantêm esse espaço; caso contrário, nada se move e indica quanto falta. No modo de ligação física, verifica se as ligações funcionam entre as suas pastas e, se não, diz o que mudar, com uma tecla para passar a **Copiar**.
- **Música** e **Livros**: os mesmos interruptores da app: **Substituir por uma versão melhor**, **Detetar FLAC suspeitos**, as etiquetas das faixas e a série dos livros (consulte [Definições → Música](/pt/guide/settings#música)).
- **Legendas**, **Seedbox**, **Organização automática**, **Biblioteca** e **Notificações**: veja acima.
- **Nomes de ficheiros**: os modelos de nome, os mesmos da app (consulte [Definições → Nomes de ficheiros](/pt/guide/settings#nomes-de-ficheiros)).
- **Origens**: os serviços procurados primeiro para cada tipo, e as suas chaves. Ao contrário da app, a imagem **não tem nenhuma chave incluída**: o TMDB (filmes e séries) precisa da sua própria chave, gratuita em [themoviedb.org](https://www.themoviedb.org/settings/api). O Deezer, o MusicBrainz e o Open Library funcionam sem chave. Clique num serviço, cole a chave, **Guardar** e depois **Testar**. As chaves são guardadas cifradas e nunca mais são mostradas. As chaves dadas por variáveis de ambiente, como `API_KEY_TMDB_V4`, aparecem como *Definida por uma variável de ambiente* e não podem ser alteradas na interface.
- **Aparência**: o **tema**, **Escuro** (predefinido), **Claro** ou **Sistema**, guardado em cada navegador, e o **idioma** da interface e dos nomes das pastas.
- **Conta** e **Sobre**: quem tem sessão iniciada, a versão, a pasta dos dados e a documentação.

## Histórico e anulação

O **Histórico** lista as suas arrumações por dia, com a hora, o tipo, os ficheiros, de onde e para onde. Clique numa para ver os seus ficheiros com o que cada um era: **Anular isto** repõe todos os ficheiros da arrumação, depois de uma confirmação; **Repor** repõe um só ficheiro (com as legendas). Depois de uma anulação parcial, **Anular o resto** termina-a.

- Uma **ligação física** ou uma **cópia** é eliminada: o original nunca se moveu. Uma cópia convertida para MKV, ou em que foram escritos idiomas ou informações, também é eliminada enquanto o original lá estiver.
- Um ficheiro **movido** volta para a pasta antiga.
- Uma **mudança de nome à mão** anula-se com **Repor os nomes antigos**, e uma legenda que adicionou com **Remover esta legenda**.

Uma anulação nunca substitui um ficheiro, como na app (consulte [Histórico e anulação](/pt/guide/history#o-que-faz-a-anulação)).

### Ficheiros já processados

Com ligações físicas, um ficheiro renomeado fica nas suas transferências. O S.O.K lembra-se dele e deixa-o de fora das análises seguintes, enquanto não mudar: a página Análise indica quantos ficam de lado, com **Mostrá-los**. A lista **Já processados** do Histórico mostra-os; escolha os que quer retomar (a marca de uma miniatura, <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>-clique ou um toque longo) e clique em **Analisar de novo**: a próxima análise considera-os como se tivessem acabado de chegar. Um ficheiro cuja arrumação foi anulada também é analisado de novo.

## Atualizar

```sh
docker compose pull
docker compose up -d
```

As suas definições, o seu histórico e as suas escolhas ficam guardados em `/config`.

## Atrás de um proxy inverso

O S.O.K Server funciona atrás do Nginx, do Traefik ou do Caddy. Se o seu proxy já pede um início de sessão (Authelia, Authentik…), pode desativar o início de sessão do S.O.K com `SOK_AUTH=none`: um aviso lembra então que é o proxy que protege o servidor.
