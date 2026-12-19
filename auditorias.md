# Auditorias e verificação de qualidade — Terapia Verdade

Documento consolidado das auditorias realizadas sobre a aplicação,
com método, achados, correções aplicadas e pendências registradas.
A documentação é impessoal: registra-se o que foi verificado, o que
foi corrigido e o que permanece em aberto, sem atribuição a pessoas.

Este documento é a fonte única das pendências do projeto — qualidade,
conteúdo, governança e produto. Os demais documentos remetem a ele e
não duplicam a lista. Achados resolvidos após o registro original
recebem nota de superação datada, sem reescrita do histórico.

Endereço público: https://alnroberto.github.io/verdade/
Repositório: https://github.com/alnroberto/verdade

## Método geral

- Cada apontamento de auditoria é conferido contra o código vigente
  antes de qualquer aplicação, de modo a descartar itens já
  resolvidos ou decorrentes de leitura imprecisa do arquivo.
- Correções confirmadas são aplicadas em lotes pequenos, cada lote
  com teste próprio e registro de versão independente, reversível
  sem prejuízo dos demais.
- Medições externas são registradas com data e constituem linha de
  base para comparação nas revisões seguintes: registram-se apenas
  mudanças relevantes, como queda de nota, erro novo ou erro
  anteriormente apontado e corrigido.
- Conteúdo clínico não é criado nem alterado por auditoria técnica;
  correções de código preservam os textos vigentes.

## Auditoria de segurança — 17/12/2026

Auditoria interna do código da página única, com atenção a injeção
de conteúdo, validação de importação, dados locais e canais de
emergência.

### Achados

- Falha de injeção de script armazenada por meio da cópia de
  segurança importada: um campo de data dos registros de percepção
  era exibido sem validação de formato e sem escape, de modo que um
  arquivo de cópia adulterado, importado voluntariamente, poderia
  executar script no navegador e acessar os registros salvos no
  aparelho. A exploração dependia da importação de arquivo de
  terceiros; não havia exposição remota a visitantes.
- A importação não possuía teto de tamanho de arquivo, não exigia
  assinatura do formato e não limitava quantidade nem comprimento
  dos conteúdos importados.
- Os contatos de emergência constavam como texto, sem discagem por
  toque.

### Correções aplicadas e publicadas

- Validação estrita de formato da data dos registros de percepção,
  com descarte de conteúdo fora do padrão, e escape na exibição.
- Teto de tamanho do arquivo importado, verificação de assinatura
  do formato, limites de quantidade e de comprimento dos conteúdos
  importados e validação dos campos de progresso.
- Contatos de emergência tornados discáveis por toque: CVV 188, na
  seção de cuidado e no rodapé, e SAMU 192, na seção de cuidado.
- Correções verificadas por testes automatizados antes da
  publicação.

### Resíduos registrados, sem decisão

- Fontes externas: a tipografia é carregada de serviço externo, o
  que faz o navegador da pessoa visitante contatar servidor de
  terceiro, em tensão com a proposta de ausência de coleta.
- Ausência de política de segurança de conteúdo e de proteção
  contra incorporação em quadros, limitação da hospedagem estática
  adotada, que não permite cabeçalhos personalizados.
- Dados locais em texto puro no armazenamento do navegador e cópia
  de segurança sem senha, consequência inerente ao desenho sem conta
  e sem servidor, comunicada na seção de cuidado, inclusive com
  aviso para aparelhos compartilhados.
- Peso da página, concentrado na imagem principal embutida.
- Recomendação de autenticação forte na conta de publicação, por ser
  a única porta de alteração do endereço público.

## Auditoria externa de código — 17/12/2026

Auditoria externa do arquivo da aplicação, com 15 itens apontados.
Cada item foi conferido contra o código vigente antes da aplicação.

### Resultado da conferência

- Itens confirmados e corrigidos em três lotes, publicados
  separadamente, cada um com teste próprio.
- Os itens referentes a endereços de fontes externas quebrados não
  se confirmaram no arquivo real: decorreram de leitura imprecisa
  da página. Confirmou-se, contudo, o apontamento de fundo sobre o
  contato com servidor externo, registrado como pendência.
- O item de desempenho e imagens embutidas foi adiado por decisão
  registrada, sem aplicação.

### Lote 1 — correções visuais e de texto

- Botão de avanço ao módulo ou tema seguinte exibia trecho literal
  de código, por mistura de aspas; corrigido.
- Borda das letras V·E·R·D·A·D·E referenciava variável de estilo
  inexistente; corrigida.
- Contraste das letras concluídas no modo escuro; corrigido.
- Estilos da seção de apresentação miravam elemento diverso do
  utilizado na página e não eram aplicados; corrigidos.
- Consistência do texto inicial de progresso; ajustada.
- Dois ajustes ortográficos na apresentação; aplicados.

### Lote 2 — correções de comportamento

- A exclusão de dados em uma aba não se refletia nas demais abas
  abertas no mesmo aparelho, que podiam regravar o progresso
  anterior; corrigido, com zeramento completo do estado.
- A etapa final da jornada nunca era marcada como concluída, por
  incluir módulo ainda sem passos; corrigido.
- O temporizador do exercício de respiração continuava ao trocar de
  tela; corrigido.
- O percentual de progresso podia ultrapassar 100%, por contar
  passos dos temas sobre o total da jornada; corrigido.
- O indicador de salvamento não era atualizado diante de dado local
  inválido; corrigido.

### Lote 3 — governança do conteúdo

- A restauração da cópia de segurança podia substituir os textos
  dos módulos pelos conteúdos do arquivo importado. A correção
  fechou as duas vias: a restauração importa somente o progresso, e
  estrutura de módulos eventualmente salva no aparelho é ignorada no
  carregamento. O conteúdo exibido é sempre o oficial da aplicação.
  Arquivos em formato antigo, sem assinatura, são recusados.

## Medição de desempenho e acessibilidade — PageSpeed Insights, 17/12/2026

Medição pública sobre o endereço da aplicação.

- Telefone celular: Desempenho 68, Acessibilidade 96, Práticas
  recomendadas 100, SEO 91.
- Computador: Desempenho 96, Acessibilidade 96, Práticas
  recomendadas 100, SEO 91.
- Maior conteúdo visível (LCP) em celular: 5,6 segundos.
- Peso total de rede: 653 KiB.
- Fontes externas bloqueiam a renderização inicial, com custo
  estimado de aproximadamente 700 milissegundos em celular.
- Contraste insuficiente em três pontos da interface.
- Ausência de metadescrição do documento.

Pendências registradas, sem decisão: fontes externas, peso da imagem
principal, contraste e metadescrição.

## Validação de marcação — W3C, 17/12/2026

Validação pelo Nu Html Checker sobre o endereço público.

- 2 erros: rótulos de acessibilidade (`aria-label`) em elementos sem
  papel (`role`) correspondente.
- 2 avisos: seções sem título (`heading`).
- 4 mensagens informativas, sem efeito prático.

Pendência registrada, sem decisão: correção dos erros de rotulagem
de acessibilidade.

## Acessibilidade — WAVE (WebAIM), 17/12/2026

Avaliação pública sobre o endereço da aplicação.

- 0 erros estruturais.
- 16 erros de contraste: a palavra "transformação", do título da
  tela inicial, e os 15 botões numéricos das três escalas do
  registro do dia (check-in).
- 4 alertas: 3 rótulos de formulário órfãos nas escalas do registro
  do dia e 1 texto alternativo longo.
- Pontuação AIM de 6,6 em 10.

Pendências registradas, sem decisão: contraste dos botões numéricos
das escalas e associação dos respectivos rótulos de formulário aos
campos correspondentes.

## Medições externas — 19/12/2026

Medições públicas sobre o endereço da aplicação, na revisão diária,
comparadas à linha de base de 17/12/2026 registrada acima.

- **PageSpeed Insights:** telefone celular com Desempenho 90,
  Acessibilidade 100, Práticas recomendadas 100 e SEO 100 (linha de
  base: 68/96/100/91); computador com 100 nas quatro categorias
  (linha de base: 96/96/100/91). Maior conteúdo visível (LCP) em
  celular de 3,4 segundos (linha de base: 5,6 segundos) e peso total
  de rede de 212 KiB (linha de base: 653 KiB). Nenhuma auditoria de
  acessibilidade, práticas recomendadas ou SEO reprovada. Persiste o
  apontamento de fontes externas bloqueando a renderização inicial,
  com custo estimado de aproximadamente 730 milissegundos em celular;
  apontamentos menores de desempenho: minificação de JavaScript com
  economia estimada de 5 KiB e 1 elemento com animação não composta.
- **Validador W3C (Nu Html Checker):** 0 erros (linha de base:
  2 erros de `aria-label` sem `role`, resolvidos), 2 avisos de seção
  sem título — detalhe de módulo e leitura de passos, cujos títulos
  são inseridos durante o uso — e 5 mensagens informativas sobre
  barra de fechamento em elementos vazios do cabeçalho, removidas na
  mesma revisão.
- **WAVE (WebAIM):** 0 erros, 0 erros de contraste (linha de base:
  16, resolvidos), 2 alertas (linha de base: 4) e pontuação AIM de
  10 em 10 (linha de base: 6,6 em 10). Os rótulos de formulário
  órfãos das escalas do registro do dia não constam mais; os alertas
  restantes são 1 texto alternativo longo, na ilustração principal,
  e 1 ligação redundante em elemento visualmente oculto.

Com essas medições, constam resolvidas e foram retiradas das
pendências consolidadas: contraste nos pontos apontados, associação
dos rótulos das escalas do registro do dia, metadescrição do
documento, erros de rotulagem de acessibilidade do validador W3C e
peso da imagem principal embutida. As medições de 19/12/2026 passam
a ser a referência de comparação das revisões seguintes. Na mesma
revisão, a grade da barra inferior de navegação do celular foi
corrigida de seis para cinco colunas, correspondentes às cinco abas
vigentes, resíduo da unificação das telas de jornada e de módulos;
testes internos aprovados (13 de 13).

## Usabilidade — heurísticas de Nielsen, 17/12/2026

Avaliação heurística da experiência de uso com base nas dez
heurísticas de usabilidade de Nielsen, percorrendo tela inicial,
jornada, módulos, temas, apresentação da equipe, seção de cuidado,
leitor de passos, registro do dia, progresso, exclusão de dados e
cópia de segurança. O recorte de leitura foi o de uma primeira
visita em telefone celular por pessoa em sofrimento ocupacional.

Resultado geral: atendimento parcial na maioria das heurísticas, com
atendimento satisfatório em flexibilidade e eficiência de uso. Não
foram identificados achados de severidade 4 (catastrófico), em
escala de 1 a 4.

Principais achados de severidade 3 (maior):

- O canal de ajuda imediata não aparece na primeira tela nem como
  acesso permanente discreto; consta no rodapé e na seção de
  cuidado.
- A restauração de uma cópia de segurança substitui imediatamente
  progresso e reflexões existentes, sem pré-visualização, resumo do
  arquivo, confirmação ou desfazer.
- A confirmação de exclusão de dados desloca o foco inicial para a
  ação destrutiva, e não para o cancelamento.
- A apresentação institucional menciona possibilidade de contato
  para atendimento e eventos sem oferecer canal correspondente na
  aplicação.
- A navegação interna não se integra ao botão voltar do navegador
  nem preserva endereço próprio por tela.

Achados de severidade 2 (menor, mas relevante):

- Sobrecarga da tela inicial antes do registro do dia e do progresso.
- Distinção pouco evidente entre Jornada e Módulos. (Superado em
  parte em 18/12/2026: as sete etapas passaram a espelhar as letras
  e os módulos; ver notas de superação.)
- Seis itens de navegação inferior com rótulos pequenos em celular.
- Botão do registro do dia desabilitado sem explicação de que as três
  escalas precisam ser respondidas. (Superado em 18/12/2026, com a
  suspensão da sugestão automática; ver notas de superação.)
- Escalas numéricas com sentidos opostos entre energia, tensão e
  sono.
- Sugestão automática sem alternativa explícita de começar pelo
  início. (Superado em 18/12/2026: a sugestão automática foi
  suspensa e o registro do dia é somente registro; ver notas de
  superação.)
- Conclusão de passo sem desfazer e mesmo sem preenchimento da
  reflexão ou realização do exercício.
- Ausência de confirmação de salvamento junto ao campo de reflexão.
- Cartões clicáveis de temas e do sétimo módulo ainda sem passos,
  conduzindo a telas sem ação seguinte.
- Passos do tipo check-in que solicitam números sem campo de
  registro.
- Critérios dos selos de constância não explicados.
- Mensagens temporárias de erro ou confirmação que desaparecem sem
  permanecer consultáveis.

Como etapa humana planejada, registra-se teste de usabilidade com
cinco pessoas do público-alvo, sem ajuda durante a execução, com
tarefas representativas e observação dos pontos de hesitação, erro
e abandono. A avaliação heurística identifica problemas prováveis de
interface; não substitui observação de uso real nem constitui
validação clínica do conteúdo.

## Tecnologia calma — princípios de Calm Technology, 17/12/2026

Varredura da aplicação segundo os oito princípios de Calm
Technology formulados por Amber Case. O recorte foi o mesmo das
demais avaliações de experiência: primeira visita em telefone
celular, por pessoa em sofrimento ocupacional, observando quanto de
atenção a interface exige, como informa e onde a tecnologia pesa
mais do que o problema pede. A varredura não altera conteúdo
clínico; sugestões que tocam conteúdo ou linguagem terapêutica
ficam registradas para deliberação com a autoria clínica.

Resultado geral: a aplicação já é calma por desenho em pontos
estruturais — não envia notificações, não exige conta, não coleta
dados, não ranqueia nem compara pessoas, guarda progresso e
reflexões somente no aparelho, retoma de onde a pessoa parou e
respeita modo escuro e movimento reduzido do sistema. As tensões
concentram-se em três frentes: métricas de desempenho (pontos e
selos) em uma proposta de acolhimento; ajuda imediata e contato
humano pouco presentes na periferia da interface; e peso
tecnológico maior que o necessário, na imagem principal embutida e
nas fontes externas, com funcionamento sem rede ainda não
garantido.

### 1. Exigir o mínimo de atenção possível — parcial

A favor: nenhum mecanismo chama a pessoa de volta — sem
notificações, sem conta, sem fluxo contínuo de conteúdo, sem
publicidade e sem pedidos de permissão. O uso é iniciado pela
pessoa, em passos curtos, com retomada direta do ponto em que
parou e registro do dia desenhado para cerca de trinta segundos.

Em tensão: a tela inicial apresenta título, imagem, apresentação
institucional, três dimensões e texto expansível antes do registro
do dia e do progresso; a navegação reúne seis destinos; e pontos,
selos, percentual e mensagens temporárias disputam atenção em
vários lugares. Sugestão registrada: encurtar o caminho entre
chegar, começar e encontrar ajuda, e reduzir a presença das
métricas, em conexão com o ponto de redução da gamificação já
registrado para deliberação.

### 2. Informar e criar calma — parcial

A favor: linguagem acolhedora, paleta contida, modo escuro,
respeito a movimento reduzido, avisos explícitos de que a
aplicação não diagnostica nem classifica, transparência sobre
limites e privacidade, exercício de respiração guiada e
encaminhamento a ajuda profissional e a canais de emergência
discáveis.

Em tensão: contraste insuficiente nos pontos já medidos, termos
técnicos na chegada, mensagens temporárias centradas em pontos e
canal de ajuda imediata fora da primeira tela. A apresentação
menciona contato para atendimento e eventos sem canal
correspondente, o que informa uma possibilidade que a interface
não entrega. Sugestão registrada: hierarquia mais serena na
chegada, ajuda imediata discreta e permanente e mensagens de
reconhecimento em lugar de celebração numérica, esta última a
deliberar com a autoria clínica.

### 3. Usar a periferia — parcial

A favor: boa parte do estado é percebida sem leitura atenta —
destino atual destacado na navegação, barra de progresso, letras
V·E·R·D·A·D·E que se preenchem, pontos de passo no leitor,
círculos de etapa que recebem marca de conclusão e indicador de
salvamento com ponto colorido e horário. Nada interrompe a pessoa
fora da aplicação.

Em tensão: o número de passos concluídos tem grande destaque
tipográfico, os pontos repetem-se em cartões, detalhe e leitor, e
as mensagens temporárias ocupam o centro inferior da tela por
poucos segundos — inclusive mensagens de erro, que desaparecem
sem permanecer consultáveis. Sugestão registrada: deixar letras,
pontos de passo e barra como sinais periféricos principais, com
números em segundo plano, e tornar mensagens de erro persistentes
até serem dispensadas.

### 4. Ampliar o melhor da tecnologia e o melhor do humano — atende, com ressalvas

A favor: a tecnologia faz o que faz bem sem ocupar o lugar da
pessoa — lembra onde ela parou, salva reflexões no aparelho,
sincroniza abas, sugere um ponto de partida a partir do registro
do dia (superado em 18/12/2026: sugestão suspensa, registro do dia
restrito a registro; ver notas de superação), marca o tempo da
respiração e disca para canais de emergência. O humano permanece no centro: reflexão escrita,
autoavaliação de percepção sem classificação, autoria clínica
identificada, limites declarados e encaminhamento a
acompanhamento profissional.

Ressalvas: a sugestão automática a partir de três escalas pode
soar como triagem se lida sem o aviso de que não é diagnóstico, e
não oferece alternativa explícita de começar pelo início (superado
em 18/12/2026, com a suspensão da sugestão; ver notas de
superação); a quantificação por pontos traduz constância em
desempenho; e o contato humano prometido na apresentação não tem
canal na interface. Sugestão registrada: apresentar a sugestão como
uma possibilidade entre outras (superada pela suspensão) e definir
o canal de contato ou ajustar a promessa.

### 5. Comunicar sem precisar falar — parcial

A favor: forma e cor comunicam estado sem texto — círculo da
respiração que cresce e diminui nos tempos do exercício, letras
que se preenchem, pontos de passo, barra, ícones de navegação,
ponto de salvamento e modo escuro acompanhando o sistema. Não há
som nem vibração impostos, o que protege o uso em ambientes
compartilhados e de trabalho.

Em tensão: parte dos sinais depende só de cor, com contraste
insuficiente nos pontos medidos; o significado das letras aparece
apenas ao passar o cursor, gesto inexistente em celular; e os
critérios dos selos não são explicados. Sugestão registrada:
reforçar cada sinal de cor com forma ou texto curto, corrigir os
contrastes medidos e, se um dia houver som ou vibração no
exercício de respiração, que seja apenas por escolha explícita da
pessoa, nunca como padrão.

### 6. Funcionar mesmo quando falha — parcial

A favor: dado local corrompido não trava a aplicação, que começa
limpa; falha de salvamento, como em navegação privada, é avisada
com orientação de baixar cópia; cópia de segurança inválida ou
grande demais é recusada sem alterar o estado; módulo inexistente
gera mensagem em linguagem simples; abas do mesmo aparelho se
sincronizam; e, carregada a página, o uso não depende de servidor
da aplicação, pois não há conta nem coleta.

Em tensão: não há garantia de funcionamento sem rede em visitas
seguintes, pois não há instalação nem cache próprio da aplicação;
a primeira carga depende da hospedagem e das fontes externas; a
restauração de cópia substitui o estado atual sem confirmação nem
desfazer; o botão voltar do navegador pode retirar a pessoa da
aplicação; e mensagens de erro desaparecem em poucos segundos.
Sugestão registrada: confirmação com resumo antes de restaurar,
integração das telas ao histórico do navegador, mensagens de erro
persistentes e avaliação futura de funcionamento sem rede, sem
acrescentar conta ou coleta.

### 7. Usar a quantidade mínima de tecnologia necessária — parcial

A favor: a arquitetura é enxuta — página única, sem arcabouços,
sem bibliotecas, sem conta, sem servidor de aplicação, sem
analítica, sem rastreamento e sem pedidos de permissão de
aparelho. A única requisição externa é a tipografia.

Em tensão: o arquivo é pesado para o que entrega, com peso de
rede medido em 653 KiB concentrado na imagem principal embutida, e
as fontes externas acrescentam contato com servidor de terceiro e
atraso de renderização, em atrito com a proposta de ausência de
coleta. Permanecem ainda trechos de código sem uso decorrentes de
correções anteriores. Sugestão registrada: reduzir a imagem
principal, decidir entre fontes do sistema e tipografia própria
hospedada junto à aplicação, e remover código morto em lote
próprio testado — mantendo a ausência de conta, servidor e coleta.

### 8. Respeitar as normas sociais — parcial

A favor: não há exposição pública, comparação, ranking ou
compartilhamento do percurso; reflexões ficam no aparelho, com
aviso para aparelhos compartilhados, cópia de segurança sob
controle da pessoa e exclusão completa dos dados; a linguagem
evita rótulos e promessas de cura; autoria e limites são
declarados; e pedir ajuda é apresentado como parte do caminho,
não como fracasso.

Em tensão: em aparelho compartilhado, progresso e reflexões
permanecem visíveis a quem usa o mesmo navegador até serem
apagados; pontos e selos importam uma cultura de desempenho para
um espaço de cuidado; e a promessa institucional de contato sem
canal correspondente quebra uma expectativa social básica de
resposta. Sugestão registrada: manter o aviso de aparelho
compartilhado em destaque, deliberar a redução da gamificação com
a autoria clínica e resolver o canal de contato.

## Rotina diária de revisão

A verificação é contínua, em rotina diária à meia-noite:

1. Completude essencial: as seções e funções principais da versão
   atual constam do mapa atômico (`fluxo-geral.md`), em linhas
   curtas.
2. Estado correto: cada item do mapa existe na versão atual, com
   marcação "em construção" onde a estrutura existe sem conteúdo
   firme — incluídos todos os módulos quanto ao conteúdo, até a
   consolidação clínica. Consistência entre aplicação, README e
   mapa.
3. Segurança e governança: escape de texto da pessoa usuária,
   validação de importação com restauração restrita ao progresso,
   dados somente no aparelho, contatos de emergência discáveis,
   avisos de não-diagnóstico e ausência de segredos ou nomes
   indevidos na documentação pública. Os testes internos versionados
   em `testes/` (`node testes/executar.mjs`, sem dependências
   externas) são executados a cada lote de correção.
4. Testes externos: validador W3C, PageSpeed Insights e WAVE sobre o
   endereço público, comparados às medições mais recentes registradas
   neste documento — referência atual: 19/12/2026, que superou a
   linha de base original de 17/12/2026. Registram-se apenas mudanças
   relevantes; noite sem mudança não gera registro nem relatório.

A automação de testes de navegador em integração contínua (GitHub
Actions com Playwright) foi avaliada e registrada como etapa futura,
a ser considerada quando o conteúdo dos módulos estiver consolidado
e a frequência de alterações a justificar.

## Notas de superação — 18/12/2026

Achados registrados nas auditorias de 17/12/2026 que deixaram de
descrever a aplicação após as definições de 18/12/2026. O registro
original é preservado; estas notas apenas o datam como superado.

- **Módulos redefinidos:** os assuntos dos sete módulos-letra foram
  definidos em 18/12/2026 e aplicados a títulos e descrições —
  desejo de mudança, enfrentamento dos medos, humildes começos,
  dúvida dos pensamentos solidificados, abandono do passado,
  desenvolvimento de habilidades e entusiasmo com as transformações
  —, com estrutura, identificadores e progresso salvo preservados.
  Achados que pressupunham módulos sem assunto definido, ou títulos
  herdados da formulação inicial de estresse ocupacional, estão
  superados; o conteúdo de todos os módulos segue em construção,
  aguardando consolidação clínica.
- **Etapas espelhadas:** as seis etapas anteriores da jornada
  (Reconhecer, Nomear, Compreender, Regular, Agir e Sustentar) foram
  substituídas em 18/12/2026 por sete etapas espelhadas nas letras
  do VERDADE — Desejar, Enfrentar, Começar, Duvidar, Soltar,
  Desenvolver e Celebrar —, cada uma correspondendo ao seu
  módulo-letra, com filtros da tela de módulos atualizados e temas
  sem etapa forçada. O achado de distinção pouco evidente entre
  Jornada e Módulos fica superado na medida dessa correspondência;
  permanece em aberto apenas o lugar do ciclo da verdade, registrado
  nas pendências.
- **Registro do dia sem sugestão:** a sugestão automática de módulo a
  partir do check-in de energia, tensão e sono foi suspensa em
  18/12/2026, após a redefinição dos módulos, por desencontro entre
  o roteamento anterior e os novos títulos. As escalas permanecem
  como registro do dia, salvo apenas no aparelho e válido para o
  dia. Estão superados, com isso, os achados de sugestão automática
  sem alternativa de começar pelo início, de botão do registro do
  dia desabilitado sem explicação e as ressalvas de tecnologia calma
  sobre a sugestão soar como triagem. O destino final do instrumento
  permanece pendente de deliberação.

## Pendências consolidadas

Fonte única das pendências do projeto. Sem decisão, aguardando
deliberação, salvo indicação diversa:

### Qualidade, interface e segurança

- Fontes externas, em tensão entre tipografia, privacidade e
  velocidade, com bloqueio da renderização inicial medido em
  aproximadamente 730 milissegundos em celular em 19/12/2026.
- Alertas restantes do WAVE medidos em 19/12/2026: texto alternativo
  longo da ilustração principal e ligação redundante em elemento
  visualmente oculto.
- Achados da avaliação heurística de usabilidade registrados neste
  documento, a priorizar e a confrontar com o teste com cinco
  pessoas do público-alvo, ainda não realizado.
- Resíduos da auditoria de segurança: política de segurança de
  conteúdo, dados locais em texto puro e autenticação forte da conta
  de publicação.
- Tensões da varredura de tecnologia calma ainda não resolvidas:
  ajuda imediata discreta e permanente e canal de contato
  correspondente à promessa da apresentação; mensagens de erro
  persistentes e confirmação com resumo antes de restaurar cópia de
  segurança; integração das telas ao histórico do navegador;
  avaliação de funcionamento sem rede sem acrescentar conta ou
  coleta. As sugestões que tocam linguagem e conteúdo aguardam
  deliberação com a autoria clínica.
- Automação de testes de navegador em integração contínua, a
  considerar quando o conteúdo dos módulos estiver consolidado e a
  frequência de alterações a justificar; até lá, valem os testes
  internos versionados em `testes/` e as medições externas diárias.

### Conteúdo e governança

- Consolidação textual dos módulos-letra e dos temas da
  hipermodernidade, mediante revisão e aprovação clínicas; até lá,
  conteúdo marcado como "em construção".
- Critérios de alerta e textos de encaminhamento, como conteúdo
  clínico a definir no âmbito da autoria clínica.
- Lugar do ciclo da verdade (Aceitação, Compreensão, Reflexão,
  Enfrente, Contemple, Celebre): com as etapas da jornada
  espelhadas nas letras desde 18/12/2026, resta deliberar com a
  autoria clínica se o ciclo é o mapa da jornada inteira — e
  pertence ao cabeçalho da tela de módulos — ou conteúdo do módulo final E, onde
  hoje consta na descrição. As ordens do ciclo e das etapas não
  coincidem (aceitação primeiro no ciclo; enfrentamento como
  segunda etapa), e a decisão é de autoria clínica.
- Destino final do registro do dia (check-in de energia, tensão e
  sono): a sugestão automática de módulo foi suspensa em
  18/12/2026, após a redefinição dos assuntos dos módulos-letra,
  por desencontro entre o roteamento anterior e os novos títulos.
  As escalas seguem como registro do dia; manter como registro,
  reorientar as escalas para a jornada ou aposentar o instrumento
  é decisão a deliberar com a autoria clínica, junto da
  consolidação do conteúdo.
- Redução da gamificação, ponto de conteúdo aguardando conversa
  com a autoria clínica: pontos, selos de constância e indicadores
  numéricos de pontuação podem conversar pouco com a linha
  Existencial-Humanista e soar como cobrança para quem já se
  encontra esgotado. Sugestão a deliberar, sem implementação:
  substituir pontos por marcas de caminho ("Você já percorreu 6
  passos") e selos por frases de reconhecimento ("Você voltou.
  Isso importa."). A decisão é da autoria clínica, em deliberação
  do projeto.
- Fontes primárias de Kierkegaard e de Rogers pendentes de definição
  de edição e tradução e de inclusão em `referencias/README.md`; o
  registro atual reúne fontes secundárias e de articulação.
- Validação do percurso com pessoas usuárias.

### Produto e sustentabilidade

- Modelo final de sustentabilidade a definir em deliberação do
  projeto, nos termos de `governanca-e-fluxo.md`: camada gratuita,
  serviços remunerados e conteúdo remunerado condicionado à
  consolidação dos módulos, à formação de audiência e às exigências
  de proteção de dados.
- Agendamento de atendimento profissional somente após etapa prévia
  de proteção de dados pessoais — consentimento ou base legal
  identificados, política de privacidade publicada e minimização
  estrita —, anterior a qualquer agenda, formulário ou canal de
  contato; até lá, nenhum canal consta da aplicação.
- Identidade visual definitiva.
- Eventual conversão em aplicação web progressiva, sem conta e sem
  coleta.
- Incorporação de registros audiovisuais breves em pontos da
  jornada, hospedados em serviço externo de vídeo, a avaliar quanto
  a peso, privacidade e atenção exigida.
- Wiki do projeto, a considerar quando os textos dos módulos
  estiverem consolidados.

## Histórico deste documento

- **17/12/2026:** criação do documento consolidado de auditorias,
  reunindo a auditoria de segurança, a auditoria externa de código
  em três lotes, as medições do PageSpeed Insights, do validador W3C
  e do WAVE, a avaliação heurística de usabilidade e a rotina
  diária de revisão, com pendências consolidadas.
- **17/12/2026:** varredura segundo os oito princípios de Calm
  Technology, com veredito por princípio, evidências e sugestões
  registradas sem implementação; tensões principais em métricas de
  desempenho, ajuda e contato pouco periféricos e peso tecnológico
  acima do necessário.
- **18/12/2026:** suspensão da sugestão automática de módulo a
  partir do registro do dia, após a redefinição dos assuntos dos
  módulos-letra; escalas mantidas como registro e destino final do
  instrumento registrado como pendência de deliberação com a
  autoria clínica.
- **18/12/2026:** registro da decisão de espelhar as etapas da
  jornada nas letras do VERDADE (Desejar, Enfrentar, Começar,
  Duvidar, Soltar, Desenvolver, Celebrar), substituindo os seis
  estágios anteriores herdados da formulação de estresse
  ocupacional, e da pendência correspondente: o lugar do ciclo da
  verdade segue para deliberação com a autoria clínica.
- **18/12/2026:** higiene documental: este documento declarado fonte
  única das pendências do projeto, com achados de severidade 2 da
  avaliação heurística incorporados ao registro e notas de superação
  datadas para os achados resolvidos pelas definições da mesma data
  — módulos redefinidos, etapas espelhadas nas letras e registro do
  dia sem sugestão automática —; pendências reorganizadas por
  qualidade e segurança, conteúdo e governança e produto e
  sustentabilidade, incluídas as fontes primárias pendentes e o
  agendamento condicionado a etapa prévia de proteção de dados.
- **18/12/2026:** criação dos testes internos versionados em
  `testes/`, sem dependências externas, incorporados à rotina de
  revisão a cada lote de correção.
- **18/12/2026:** decisão de unificar jornada e módulos em uma única
  aba de módulos, registrada após o espelhamento das etapas nas
  letras tornar as duas telas duplicadas: introdução do percurso
  como cabeçalho, lista única ordenada pelas letras, cartões com
  letra, etapa e título, e remoção dos filtros por etapa. O achado
  de distinção pouco evidente entre Jornada e Módulos fica
  definitivamente superado; permanece em aberto apenas o lugar do
  ciclo da verdade, nas pendências.
- **19/12/2026:** medições externas da revisão diária registradas
  neste documento — PageSpeed Insights em celular 90/100/100/100 e
  em computador 100/100/100/100, LCP em celular de 3,4 segundos e
  peso total de rede de 212 KiB; validador W3C com 0 erros e
  2 avisos; WAVE com 0 erros, 0 erros de contraste, 2 alertas e
  pontuação AIM de 10 em 10 —, superando a linha de base de
  17/12/2026 e passando a ser a referência de comparação. Pendências
  de contraste, associação de rótulos das escalas, metadescrição,
  erros de rotulagem de acessibilidade e peso da imagem principal
  retiradas das pendências consolidadas por constarem resolvidas;
  correção da grade da barra inferior de navegação do celular, de
  seis para cinco colunas, e remoção das barras de fechamento dos
  elementos vazios do cabeçalho, com testes internos aprovados
  (13 de 13).
