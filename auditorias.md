# Auditorias e verificação de qualidade — Terapia Verdade

Documento consolidado das auditorias realizadas sobre a aplicação,
com método, achados, correções aplicadas e pendências registradas.
A documentação é impessoal: registra-se o que foi verificado, o que
foi corrigido e o que permanece em aberto, sem atribuição a pessoas.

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

Achados de severidade 2 (menor, mas relevante) constam registrados
no README do repositório, na seção de verificação de qualidade.

Como etapa humana planejada, registra-se teste de usabilidade com
cinco pessoas do público-alvo, sem ajuda durante a execução, com
tarefas representativas e observação dos pontos de hesitação, erro
e abandono. A avaliação heurística identifica problemas prováveis de
interface; não substitui observação de uso real nem constitui
validação clínica do conteúdo.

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
   indevidos na documentação pública.
4. Testes externos: validador W3C, PageSpeed Insights e WAVE sobre o
   endereço público, comparados à linha de base de 17/12/2026
   registrada neste documento. Registram-se apenas mudanças
   relevantes; noite sem mudança não gera registro nem relatório.

A automação de testes de navegador em integração contínua (GitHub
Actions com Playwright) foi avaliada e registrada como etapa futura,
a ser considerada quando o conteúdo dos módulos estiver consolidado
e a frequência de alterações a justificar.

## Pendências consolidadas

Sem decisão, aguardando deliberação do projeto:

- Fontes externas, em tensão entre tipografia, privacidade e
  velocidade.
- Peso da imagem principal embutida.
- Contraste nos pontos apontados pelo PageSpeed Insights e pelo
  WAVE, incluídos os botões numéricos das escalas do registro do
  dia.
- Associação dos rótulos de formulário das escalas aos campos
  correspondentes.
- Metadescrição do documento.
- Erros de rotulagem de acessibilidade apontados pelo validador W3C.
- Achados da avaliação heurística de usabilidade, a confrontar com
  o teste com cinco pessoas do público-alvo.
- Resíduos da auditoria de segurança: política de segurança de
  conteúdo, dados locais em texto puro e autenticação forte da conta
  de publicação.
- Redução da gamificação, ponto de conteúdo aguardando conversa
  com a autoria clínica: pontos, selos de constância e indicadores
  numéricos de pontuação podem conversar pouco com a linha
  Existencial-Humanista e soar como cobrança para quem já se
  encontra esgotado. Sugestão a deliberar, sem implementação:
  substituir pontos por marcas de caminho ("Você já percorreu 6
  passos") e selos por frases de reconhecimento ("Você voltou.
  Isso importa."). A decisão é da autoria clínica, em deliberação
  do projeto.

## Histórico deste documento

- **17/12/2026:** criação do documento consolidado de auditorias,
  reunindo a auditoria de segurança, a auditoria externa de código
  em três lotes, as medições do PageSpeed Insights, do validador W3C
  e do WAVE, a avaliação heurística de usabilidade e a rotina
  diária de revisão, com pendências consolidadas.
