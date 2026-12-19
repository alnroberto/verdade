# Terapia Verdade — autoconhecimento e psicoeducação

## Resumo

A Terapia Verdade é uma aplicação web de autoconhecimento e
psicoeducação voltada ao desenvolvimento humano e à saúde psicológica.
O recurso é disponibilizado como página única, acessível por endereço
público, sem instalação e sem cadastro. Não se trata de diagnóstico
psicológico automatizado nem de substituto de acompanhamento
profissional: a proposta consiste em uma jornada guiada de
autoconhecimento e transformação, organizada em sete etapas que
espelham as letras da palavra VERDADE — Desejar, Enfrentar, Começar,
Duvidar, Soltar, Desenvolver e Celebrar.

- **Endereço público:** https://alnroberto.github.io/verdade/
- **Repositório:** https://github.com/alnroberto/verdade
- **Forma de acesso:** abertura direta do endereço em telefone celular
  ou computador, sem instalação e sem criação de conta.

A fonte única do aplicativo é o arquivo `index.html` deste
repositório, mantido no diretório de trabalho `verdade-publicacao/`
(`verdade-publicacao/index.html`): é nele que residem código, textos
e estrutura vigentes. Qualquer painel de acompanhamento eventualmente
mantido fora deste repositório é apenas instrumento de visualização
do estado do projeto — não é fonte do aplicativo e não substitui
este repositório em caso de divergência. A documentação do projeto
compreende este README, `governanca-e-fluxo.md`, `auditorias.md`,
`fluxo-geral.md`, `referencias/README.md` e a suíte de testes
internos em `testes/`.

## Fundamentação

O projeto adota a linha terapêutica Existencial-Humanista e articula
três dimensões:

- **Existencial:** a pessoa compreendida como ser livre, singular e
  responsável, capaz de construir sentido para a própria existência.
- **Humanista:** a pessoa compreendida como portadora de potencial de
  crescimento, transformação e realização, em ambiente de acolhimento,
  autenticidade e respeito.
- **Crescimento:** a possibilidade de aprimoramento de
  comportamentos, relações, competências, consciência de si e
  capacidade de liderança saudável.

A fundamentação teórica referencia as contribuições de Søren
Kierkegaard, no que concerne ao indivíduo, à liberdade, à angústia, à
escolha e ao tornar-se si mesmo, e de Carl Rogers, no que concerne ao
crescimento, à autenticidade, à aceitação e à transformação por meio de
relações facilitadoras. A síntese conceitual do projeto é formulada nos
seguintes termos: "Do autoconhecimento à transformação: tornando-se
pessoa, construindo relações e desenvolvendo possibilidades."

As fontes bibliográficas de embasamento técnico estão registradas em
[`referencias/README.md`](referencias/README.md), em formato ABNT,
com identificador persistente oficial e indicação de acesso aberto
quando a própria publicação o disponibiliza; textos completos
protegidos não são redistribuídos neste repositório.

Registram-se, ainda, como referenciais institucionais:

- **Missão:** promover desenvolvimento humano e saúde psicológica.
- **Visão:** constituir referência em desenvolvimento humano integral.
- **Valores:** autenticidade, liberdade, respeito, empatia,
  responsabilidade e transformação.
- **Filosofia:** o ser humano como singularidade em construção, capaz
  de assumir a própria existência e de desenvolver suas
  potencialidades.

## Estrutura da aplicação

### Tela inicial

A tela inicial apresenta o projeto, a síntese conceitual, um resumo da
apresentação e as três dimensões fundamentadoras — Existencial,
Humanista e Crescimento. O texto integral de apresentação permanece
acessível no elemento expansível "Saiba mais", sem duplicação. Seguem-se,
ainda na tela inicial, o registro do dia (check-in), o registro de
progresso — passos concluídos, barra da jornada, selos de constância
e retomada do percurso — e os acessos às duas frentes de conteúdo:
módulos e temas.

O registro do dia reúne três escalas de percepção — energia, tensão
e sono — e constitui somente registro de como a pessoa chega naquele
dia: válido para o dia em que é feito, salvo apenas no aparelho, sem
sugestão automática de módulo, sem classificação e sem recomendação.
O destino final do instrumento permanece em deliberação, registrado
em `auditorias.md`.

### Módulos-letra V·E·R·D·A·D·E

O conteúdo formativo principal é organizado em sete módulos
identificados pelas letras que compõem a palavra VERDADE, com assuntos
definidos em 18/12/2026. A estrutura de percurso está funcional e o
conteúdo de todos os módulos permanece em construção:

1. **V** — Você deseja mudar? Teste do desejo de mudança, pequeno
   teste de avaliação IFP.
2. **E** — Enfrente seus medos. Inventário dos medos: novo, crescer
   e traumático.
3. **R** — Revoluções se iniciam com humildes começos. Biografias
   inspiradoras.
4. **D** — Duvide dos pensamentos solidificados. O que a
   neurociência diz sobre isso.
5. **A** — Avalie abandonar o passado. Uma filosofia
   kierkegaardiana.
6. **D** — Desenvolva suas habilidades. Teste de personalidade sem
   vocação para teste; encontro consigo mesmo: Movimento, Diferencial
   Decisório e Diferencial Analítico.
7. **E** — Entusiasme-se com suas transformações. O ciclo da verdade:
   Aceitação, Compreensão, Reflexão, Enfrente, Contemple e Celebre.

Cada módulo é composto por passos sequenciais. A pontuação é interna a
cada módulo (10 pontos por passo concluído), sem placar global. Ao
concluir os passos de um módulo, é oferecida uma autoavaliação de
percepção, em escala de 1 a 5, referente ao modo como a pessoa se
percebe naquele tema. A autoavaliação constitui registro de percepção
subjetiva; não constitui medida clínica, classificação ou diagnóstico.

A tela de módulos apresenta o percurso nas sete etapas espelhadas
nas letras — V Desejar, E Enfrentar, R Começar, D Duvidar, A Soltar,
D Desenvolver e E Celebrar — em lista única ordenada pelas letras,
cada cartão identificado por letra, etapa e título. Não há aba
separada de jornada: com as etapas espelhadas, ela duplicaria a
lista de módulos. Os temas da hipermodernidade não são forçados a
uma etapa.
A etapa final, Celebrar, cujo módulo ainda não possui passos, não
exige conclusão nem bloqueia o percurso: permanece em construção.

### Temas da hipermodernidade

A segunda frente de conteúdo reúne temas contemporâneos — estresse,
angústia, conflitos geracionais e transtornos, entre outros — na mesma
estrutura de passos sequenciais pontuados e autoavaliação de percepção
adotada nos módulos. O conteúdo textual dos temas encontra-se em
construção.

### Quem somos

A seção de apresentação reúne cartões próprios de identificação: o do
profissional responsável pelo conteúdo clínico, com registro
profissional e formação, e o da co-criação do projeto, responsável
pela concepção, pela estrutura da jornada e pela publicação. Ambos os
cartões seguem o mesmo padrão de apresentação, com informações
segregadas em seções próprias. No cartão da co-criação, o papel
exercido no projeto antecede as seções de formação, atuação e
estudos, de modo que a função desempenhada seja identificada antes
das credenciais.

### Cuidado

A seção de cuidado permanece acessível de forma permanente e reúne
orientações de acolhimento, informações sobre os dados armazenados no
aparelho, o canal do Centro de Valorização da Vida (CVV 188),
discável por toque, e, em emergência, o SAMU 192, igualmente
discável por toque. A seção registra, ainda, o compromisso de espaço
calmo: mínimo de atenção exigida, sem notificações, sem cobrança de
retorno e sem comparação com outras pessoas.

## Dados e privacidade

Todos os registros gerados durante o uso — progresso, pontos,
reflexões, registros de percepção e autoavaliações — são armazenados
exclusivamente no aparelho da pessoa usuária, por meio de armazenamento
local do navegador. Não há conta, servidor ou coleta central de dados.
É disponibilizada função de exclusão dos dados armazenados, bem como
cópia de segurança manual, cuja guarda é de responsabilidade da pessoa
usuária. Por se tratar de informações potencialmente relacionadas à
saúde, categoria de dado pessoal sensível nos termos da Lei Geral de
Proteção de Dados Pessoais (Lei nº 13.709/2018), a arquitetura sem
coleta central constitui a principal medida de proteção adotada.

## Fluxo geral

O documento `fluxo-geral.md`, neste repositório, é a foto atômica da
versão atual da aplicação: árvore Markdown enxuta, só com o essencial
do que existe — funcional ou em construção —, sem o andamento do
projeto. É atualizado a cada implementação.

## Governança de conteúdo

A governança do conteúdo obedece à separação de papéis descrita em
`governanca-e-fluxo.md`, neste repositório. Em síntese: a autoria do
conteúdo clínico é de responsabilidade profissional da área da
psicologia; a publicação de qualquer texto clínico depende de
aprovação prévia; e a implementação técnica não cria nem altera
conteúdo clínico. O aplicativo descreve e ensina; não classifica a
pessoa usuária, não atribui escores clínicos e não recomenda
tratamento individualizado.

## Estado atual e trabalhos futuros

Encontram-se implementados: a apresentação institucional, as sete
etapas da jornada espelhadas nas letras, os módulos-letra com passos
pontuados e autoavaliação de percepção, a área de temas, o registro
do dia restrito a registro, o armazenamento local com retomada de
percurso, a exclusão de dados, a cópia de segurança manual e os
testes internos versionados. Conteúdos ainda não consolidados são
identificados no aplicativo pela marcação "em construção".

Constituem trabalhos futuros mapeados: a consolidação textual dos
módulos e dos temas mediante revisão clínica; a definição de critérios
de alerta e de encaminhamento; a validação do percurso com pessoas
usuárias; a possibilidade de agendamento de atendimento profissional,
condicionada a etapa prévia de proteção de dados pessoais —
consentimento ou base legal identificados e política de privacidade
publicada antes de qualquer agenda ou formulário —, com formulário
restrito a nome, contato e horário, sem coleta de informação clínica;
e a incorporação de registros audiovisuais breves em pontos da
jornada, hospedados em serviço externo de vídeo.

As pendências do projeto têm fonte única em `auditorias.md`, que
consolida achados, notas de superação e itens aguardando deliberação;
este README não duplica essa lista.

## Sustentabilidade do projeto

O desenho de sustentabilidade prevê a articulação de uma camada
gratuita com serviços e conteúdos remunerados, em sequência
progressiva.

A camada gratuita constitui a porta de entrada do projeto:
apresentação institucional, módulos iniciais e temas introdutórios,
voltados à formação de confiança e ao alcance público.

A remuneração do projeto caminha para três frentes:

1. **Venda de materiais** — materiais de apoio e de aprofundamento
   vinculados aos módulos e aos temas, ofertados fora da aplicação,
   como camada intermediária, sem exigir autenticação nem coleta
   central de dados na aplicação gratuita.
2. **Consultas** — atendimento terapêutico individual, de casal e
   familiar, com agendamento e pagamento processados externamente à
   aplicação, dispensando nova estrutura tecnológica nela.
3. **Palestras e mentorias** — palestras, treinamentos, mentorias e
   eventos destinados a organizações, com potencial de atuação
   também junto a igrejas, incluindo cursos de liderança pastoral.

O conteúdo remunerado dentro da própria aplicação — temas mensais ou
módulos avançados mediante assinatura — exigiria autenticação de
pessoas usuárias e pagamento recorrente, recursos incompatíveis com a
hospedagem estática atual e condicionados às exigências de proteção de
dados já registradas neste documento. Como alternativa intermediária,
considera-se a oferta de materiais e de conteúdo remunerado em área
de membros de plataforma externa, mantida a aplicação gratuita como
vitrine do projeto.

A sequência prevista é a seguinte: a remuneração inicial decorre das
três frentes acima — materiais, consultas e palestras ou mentorias
—, ao passo que a assinatura de conteúdo dentro da aplicação somente
é considerada após a consolidação dos textos dos módulos e a
formação de audiência. Valores, formatos e prazos de cada frente
permanecem a ser definidos em deliberação do projeto.

## Verificação de qualidade

A verificação de qualidade da aplicação combina auditoria externa de
código, testes automatizados internos e ferramentas públicas de
medição, em rotina diária de revisão. O registro consolidado de
todas as auditorias — método, achados, correções aplicadas e
pendências — consta do documento `auditorias.md`, neste
repositório, fonte única das pendências do projeto.

Os testes internos são versionados na pasta `testes/` e executáveis
sem dependências externas, apenas com Node.js. A partir da raiz do
repositório:

```sh
node testes/executar.mjs
```

A suíte extrai o bloco de script de `index.html` e o executa em
contexto isolado, cobrindo escape de texto da pessoa usuária,
importação da cópia de segurança restrita ao progresso — cópia
adulterada não substitui o conteúdo oficial, com assinatura do
formato e teto de tamanho —, poda de dados inválidos e a estrutura
de sete etapas e módulos espelhados com identificadores preservados.
Detalhes constam de `testes/README.md`.

O método adotado para correções decorrentes de auditoria externa é o
seguinte: cada apontamento é conferido item a item contra o código
vigente antes de qualquer aplicação, de modo a descartar itens já
resolvidos ou decorrentes de leitura imprecisa do arquivo; as
correções confirmadas são aplicadas em lotes pequenos, cada lote com
teste próprio e registro de versão independente, o que torna cada
lote reversível sem prejuízo dos demais. Em 17/12/2026, foram
aplicados três lotes: correções visuais e de texto; correções de
comportamento; e correção de governança do conteúdo, pela qual a
restauração da cópia de segurança importa somente o progresso — o
conteúdo clínico nunca é substituído por importação.

As medições externas mais recentes, realizadas em 19/12/2026 sobre o
endereço público, são as seguintes:

- **PageSpeed Insights:** em telefone celular, Desempenho 90,
  Acessibilidade 100, Práticas recomendadas 100 e SEO 100; em
  computador, Desempenho 100, Acessibilidade 100, Práticas
  recomendadas 100 e SEO 100. O maior conteúdo visível (LCP) em
  celular foi medido em 3,4 segundos, com peso total de rede de
  212 KiB. As fontes externas seguem bloqueando a renderização
  inicial, com custo estimado de aproximadamente 730 milissegundos
  em celular. Nenhuma auditoria de acessibilidade, práticas
  recomendadas ou SEO foi reprovada: contraste e metadescrição,
  apontados na linha de base de 17/12/2026, não constam mais.
- **Validador W3C (Nu Html Checker):** 0 erros e 2 avisos. Os erros
  de rótulos de acessibilidade (`aria-label`) em elementos sem papel
  (`role`) correspondente, apontados em 17/12/2026, não constam
  mais; os avisos referem-se às seções de detalhe de módulo e de
  leitura de passos, cujos títulos são inseridos durante o uso.
- **WAVE (WebAIM):** 0 erros, 0 erros de contraste, 2 alertas e
  pontuação AIM de 10 em 10. Os 16 erros de contraste e os 3 rótulos
  de formulário órfãos das escalas do registro do dia, apontados em
  17/12/2026, não constam mais; os alertas restantes referem-se a
  1 texto alternativo longo, na ilustração principal, e a 1 ligação
  redundante em elemento visualmente oculto.

Os testes externos — medição de desempenho e acessibilidade e
validação de marcação — foram incorporados à rotina diária de
revisão da aplicação. As medições de 17/12/2026 do PageSpeed
Insights (celular 68/96/100/91, computador 96/96/100/91, LCP em
celular de 5,6 segundos e peso de rede de 653 KiB), do validador W3C
(2 erros, 2 avisos e 4 mensagens informativas) e do WAVE (0 erros,
16 erros de contraste, 4 alertas e pontuação AIM de 6,6 em 10)
constituem a linha de base original, superada nas medições de
19/12/2026 acima, que passam a ser a referência de comparação nas
revisões seguintes: registram-se apenas mudanças relevantes, como
queda de nota, erro novo ou erro anteriormente apontado e corrigido. A automação de testes de navegador em
integração contínua (GitHub Actions com Playwright) foi avaliada e
registrada como etapa futura, a ser considerada quando o conteúdo
dos módulos estiver consolidado e a frequência de alterações a
justificar.

### Avaliação heurística de usabilidade

Em 17/12/2026, foi realizada avaliação heurística da experiência de
uso com base nas dez heurísticas de usabilidade de Nielsen,
percorrendo tela inicial, jornada, módulos, temas, apresentação da
equipe, seção de cuidado, leitor de passos, registro do dia
(check-in), progresso, exclusão de dados e cópia de segurança. O
recorte de leitura foi o de uma primeira visita em telefone celular
por pessoa em sofrimento ocupacional, com atenção a clareza,
controle, prevenção de erros e acesso a ajuda. A avaliação
heurística identifica problemas prováveis de interface; não substitui
observação de uso real.

O resultado geral foi de atendimento parcial na maioria das
heurísticas, com atendimento satisfatório em flexibilidade e
eficiência de uso. Constituem pontos fortes a navegação principal
permanente, o indicador de salvamento local, o progresso visível, a
retomada do percurso, a liberdade de abrir módulos e passos fora de
ordem, a pausa do exercício de respiração e a seção de cuidado, que
explicita limites, privacidade e canais de emergência.

Os achados foram classificados por severidade, em escala de 1
(cosmético) a 4 (catastrófico), sem achados de severidade 4. A lista
completa dos achados — severidades 3 e 2 —, as notas de superação
dos itens já resolvidos e as pendências decorrentes constam
exclusivamente de `auditorias.md`, fonte única das pendências do
projeto; este README não duplica a lista.

Como etapa humana planejada, registra-se teste de usabilidade com
cinco pessoas do público-alvo, sem ajuda durante a execução, com
tarefas representativas — iniciar ou retomar um módulo, concluir um
passo, localizar ajuda imediata, compreender onde os dados ficam e
encontrar a cópia de segurança — e observação dos pontos de
hesitação, erro e abandono. Cinco participantes tendem a revelar a
maioria dos problemas frequentes de uma interface, sem que isso
constitua validação clínica do conteúdo.

### Tecnologia calma

Em 17/12/2026, foi realizada varredura da aplicação segundo os
oito princípios de Calm Technology formulados por Amber Case:
exigir o mínimo de atenção possível; informar e criar calma; usar
a periferia; ampliar o melhor da tecnologia e o melhor do humano;
comunicar sem precisar falar; funcionar mesmo quando falha; usar a
quantidade mínima de tecnologia necessária; e respeitar as normas
sociais. O registro completo, com veredito, evidências e sugestões
por princípio, consta de `auditorias.md`.

O resultado geral é que a aplicação já é calma por desenho em
pontos estruturais: não envia notificações, não exige conta, não
coleta dados, não ranqueia nem compara pessoas, guarda progresso e
reflexões somente no aparelho, retoma de onde a pessoa parou,
respeita modo escuro e movimento reduzido e comunica estado por
forma e cor — letras que se preenchem, pontos de passo, barra de
progresso e círculo de respiração. O princípio de ampliar o melhor
da tecnologia e o melhor do humano foi avaliado como atendido, com
ressalvas; os demais, como atendimento parcial.

As três tensões principais registradas são: métricas de desempenho
— pontos, selos e percentual em destaque — em uma proposta de
acolhimento, em conexão com o ponto de redução da gamificação
aguardando deliberação com a autoria clínica; ajuda imediata e
contato humano pouco presentes na periferia da interface, com a
promessa de contato da apresentação ainda sem canal
correspondente; e peso tecnológico acima do necessário, no peso de
rede medido em 653 KiB concentrado na imagem principal embutida e
nas fontes externas, sem garantia atual de funcionamento sem rede
em visitas seguintes. Nenhuma alteração da aplicação decorreu do
registro.

As pendências decorrentes das medições, da avaliação heurística e
da varredura de tecnologia calma — incluído o ponto de conteúdo
sobre redução da gamificação, aguardando deliberação com a autoria
clínica — constam exclusivamente de `auditorias.md`, fonte única
das pendências do projeto.

## Histórico de versões

- **11/12/2026:** primeira versão funcional da aplicação, com módulos
  de percurso guiado.
- **16/12/2026 (tarde):** publicação da aplicação em endereço público
  permanente, com acesso direto e sem cadastro.
- **16/12/2026:** início da elaboração dos textos dos módulos pela
  autoria clínica; definição do fluxo de atualização e de republicação
  no mesmo endereço.
- **16/12/2026 (fim de tarde):** implementação do armazenamento local
  do progresso no aparelho, sem conta, sem servidor e sem coleta, com
  retomada do percurso ("continuar de onde parou"), exclusão dos
  dados salvos e cópia de segurança manual; remoção de conteúdo
  interno de desenvolvimento da interface pública; marcação "em
  construção" nos conteúdos não consolidados; elaboração do documento
  de governança e fluxo; mapeamento, sem implementação, do
  agendamento de consulta — com formulário sem informação clínica — e
  de registros audiovisuais de empatia.
- **16/12/2026 (noite):** registro da proposta de fundamentação
  Existencial-Humanista — missão, visão, valores, filosofia e síntese
  conceitual — para avaliação e consenso.
- **17/12/2026:** definição do nome do projeto como Terapia Verdade.
- **17/12/2026 (item 1):** transferência da pontuação do cabeçalho
  para o interior de cada módulo, com passos pontuados e autoavaliação
  de percepção ao concluir.
- **17/12/2026 (item 2):** incorporação da apresentação
  Existencial-Humanista à tela inicial, com as três dimensões e as
  referências a Kierkegaard e Rogers; posteriormente, exibição do
  texto completo diretamente na tela inicial, sem seção expansível.
- **17/12/2026 (item 3):** definição dos botões "Começar a Jornada —
  Módulos" e "Temas da hipermodernidade"; organização dos módulos nas
  letras V·E·R·D·A·D·E, com o sétimo módulo em construção; criação da
  área de Temas da hipermodernidade — estresse, angústia, conflitos
  geracionais e transtornos — com passo a passo pontuado.
- **17/12/2026:** documentação do projeto neste repositório, com
  README e documento de governança em linguagem impessoal e
  científica.
- **17/12/2026 (ajuste da tela inicial):** renomeação da terceira
  dimensão fundamentadora para Crescimento, mantida a respectiva
  definição; exibição imediata de resumo da apresentação e dos cartões
  das três dimensões, com o texto integral de apresentação recolhido no
  elemento expansível "Saiba mais".
- **17/12/2026:** remoção do bloco de abertura da tela inicial sobre autoconhecimento e psicoeducação; o contato do CVV (188) permanece acessível na seção de cuidado e no rodapé.
- **17/12/2026:** criação da seção "Quem somos" na navegação da
  aplicação, com cartão de apresentação profissional contendo
  identificação, registro profissional e formação.
- **17/12/2026:** inclusão, na seção "Quem somos", do cartão de
  apresentação da co-criação do projeto.
- **17/12/2026:** reorganização do cartão de apresentação da
  co-criação do projeto em seções segregadas de formação, atuação e
  estudos, no mesmo padrão do cartão do conteúdo clínico.
- **17/12/2026:** inversão da ênfase no cartão de apresentação da
  co-criação do projeto: a seção referente ao papel exercido no
  projeto passou a anteceder as seções de formação, atuação e
  estudos.
- **17/12/2026:** ajuste de apresentação dos cartões da aba Quem somos.
- **17/12/2026:** registro, para avaliação futura, da possibilidade de uma wiki do projeto (fundamentação teórica, manual dos módulos, governança expandida, registro de decisões e perguntas frequentes), a ser considerada quando os textos dos módulos estiverem consolidados.
- **17/12/2026:** registro do desenho de sustentabilidade do projeto, com camada gratuita de entrada, serviços remunerados sem nova estrutura tecnológica e conteúdo remunerado condicionado à consolidação dos módulos, à formação de audiência e às exigências de proteção de dados; modelo final a ser definido em deliberação do projeto.
- **17/12/2026:** reforço de segurança da aplicação, com validação
  reforçada dos dados na restauração da cópia de segurança — verificação
  de assinatura e de tamanho do arquivo, limites de quantidade e de
  comprimento dos conteúdos importados e validação de formato dos
  registros de percepção — e contato de emergência (CVV 188) tornado
  discável por toque na seção de cuidado e no rodapé.
- **17/12/2026:** criação do documento de fluxo geral da aplicação
  (`fluxo-geral.md`), em árvore Markdown, com o estado de cada item —
  funcional, em construção ou planejado —, a ser atualizado a cada
  implementação.
- **17/12/2026:** o documento de fluxo geral (`fluxo-geral.md`) foi
  reescrito como foto atômica da versão atual da aplicação — árvore
  enxuta, só com o essencial do que existe, sem itens planejados nem
  frente de trabalho.
- **17/12/2026:** revisão da foto atômica (`fluxo-geral.md`): recolocados itens essenciais da versão atual omitidos no enxugamento e registrada a distinção entre estrutura funcional e conteúdo dos módulos V·E·R·D·A·D·E em construção, aguardando consolidação e revisão clínica.
- **17/12/2026:** primeiro lote de correções de uma auditoria externa
  de código, verificado item a item antes da aplicação: botão de
  avanço ao módulo ou tema seguinte, borda e contraste das letras
  V·E·R·D·A·D·E (inclusive no modo escuro), estilos da seção de
  apresentação, consistência do texto inicial de progresso e dois
  ajustes ortográficos na apresentação.
- **17/12/2026:** segundo lote de correções da auditoria externa de
  código, de comportamento: sincronização do apagamento de dados
  entre abas abertas no mesmo aparelho, conclusão da etapa final da
  jornada mesmo com módulo ainda sem passos, interrupção do exercício
  de respiração ao sair da tela do passo, percentual de progresso
  restrito aos passos da jornada e atualização do indicador de
  salvamento também diante de dado local inválido.
- **17/12/2026:** terceiro lote de correções da auditoria externa de
  código, de governança do conteúdo: a restauração da cópia de
  segurança passou a importar somente o progresso, sem substituir os
  textos dos módulos, e estrutura de módulos eventualmente salva no
  aparelho passou a ser ignorada no carregamento — o conteúdo exibido
  é sempre o oficial da aplicação. Arquivos em formato antigo, sem
  assinatura, são recusados.
- **17/12/2026:** medições externas de qualidade sobre o endereço
  público — PageSpeed Insights e validador W3C — registradas na seção
  "Verificação de qualidade", com incorporação dos testes externos à
  rotina diária de revisão e registro das pendências de fontes
  externas, peso da imagem principal, contraste, metadescrição e
  rotulagem de acessibilidade, sem decisão.
- **17/12/2026:** avaliação heurística de usabilidade segundo as dez
  heurísticas de Nielsen, registrada na seção "Verificação de
  qualidade", com achados classificados por severidade e teste com
  cinco pessoas do público-alvo registrado como etapa humana
  planejada; nenhuma alteração da aplicação decorreu do registro.
- **17/12/2026:** medição de acessibilidade pelo WAVE (WebAIM) sobre
  o endereço público, registrada na seção "Verificação de
  qualidade" como linha de base da rotina diária, junto às medições
  do PageSpeed Insights e do validador W3C: 0 erros, 16 erros de
  contraste, 4 alertas e pontuação AIM de 6,6 em 10, com pendências
  de contraste das escalas do registro do dia e de associação dos
  respectivos rótulos, sem decisão.
- **17/12/2026:** criação do documento consolidado de auditorias
  (`auditorias.md`), reunindo auditoria de segurança, auditoria
  externa de código, medições externas, avaliação heurística e
  rotina diária de revisão; mapa atômico (`fluxo-geral.md`) acrescido
  da seção de verificação, com o que roda na rotina.
- **17/12/2026:** registro, sem implementação, de ponto de conteúdo
  para deliberação com a autoria clínica: redução da gamificação,
  com substituição sugerida de pontos e selos por marcas de caminho
  e frases de reconhecimento, em coerência com a linha
  Existencial-Humanista.
- **17/12/2026:** varredura da aplicação segundo os oito princípios
  de Calm Technology, registrada na seção "Verificação de qualidade"
  e, em detalhe, em `auditorias.md`, com veredito por princípio e
  tensões principais em métricas de desempenho, ajuda e contato
  pouco periféricos e peso tecnológico acima do necessário; nenhuma
  alteração da aplicação decorreu do registro.
- **17/12/2026:** inclusão, na seção de cuidado e limites, do
  compromisso de espaço calmo: mínimo de atenção exigida, sem
  notificações, sem cobrança de retorno e sem comparação com
  outras pessoas, em coerência com a varredura de Calm Technology
  registrada na mesma data.
- **18/12/2026:** definição dos assuntos dos sete módulos-letra,
  aplicada a títulos e descrições da aplicação, ao mapa atômico e a
  esta documentação: V, desejo de mudança (avaliação IFP); E,
  enfrentamento dos medos; R, humildes começos e biografias
  inspiradoras; D, dúvida dos pensamentos solidificados e
  neurociência; A, abandono do passado em chave kierkegaardiana; D,
  desenvolvimento de habilidades; E, entusiasmo com as
  transformações e ciclo da verdade (Aceitação, Compreensão,
  Reflexão, Enfrente, Contemple, Celebre). Estrutura, identificadores
  e progresso salvo preservados; conteúdo de todos os módulos segue
  em construção, aguardando consolidação clínica.
- **18/12/2026:** suspensão da sugestão automática de módulo a
  partir do registro do dia (check-in de energia, tensão e sono),
  após a redefinição dos assuntos dos módulos-letra: o roteamento
  anterior ficou desencontrado dos novos títulos e descrições. As
  escalas permanecem como registro do dia, salvo apenas no
  aparelho e válido para o dia; o destino final do instrumento —
  registro, reorientação das escalas ou aposentadoria — aguarda
  deliberação com a autoria clínica, junto da consolidação do
  conteúdo dos módulos.
- **18/12/2026:** criação da pasta `referencias/`, com registro
  bibliográfico impessoal das fontes de embasamento técnico da
  linha Existencial-Humanista — Kierkegaard, Rogers e a articulação
  entre as tradições existencial e humanista — em formato ABNT,
  com identificador persistente oficial e indicação de acesso
  aberto legal quando a própria publicação o disponibiliza; textos
  completos protegidos não são redistribuídos no repositório.
- **18/12/2026:** substituição das seis etapas anteriores da
  jornada (Reconhecer, Nomear, Compreender, Regular, Agir e
  Sustentar), herdadas da formulação inicial voltada ao estresse
  ocupacional, por sete etapas espelhadas nas letras do VERDADE —
  Desejar, Enfrentar, Começar, Duvidar, Soltar, Desenvolver e
  Celebrar —, cada uma correspondendo ao seu módulo-letra, com
  descrições derivadas dos títulos e subtítulos definidos na mesma
  data, sem criação de conteúdo clínico. Filtros da tela de módulos
  atualizados para as sete etapas; temas da hipermodernidade sem
  etapa forçada; introdução da jornada, seção de cuidado e rodapé
  alinhados à promessa de autoconhecimento e transformação,
  mantidos o caráter não diagnóstico e o acesso ao CVV 188.
  Identificadores dos módulos e progresso salvo preservados. O
  lugar do ciclo da verdade — mapa da jornada inteira ou conteúdo
  do módulo final — permanece registrado como ponto de deliberação
  com a autoria clínica.
- **18/12/2026:** higiene documental: declaração de
  `verdade-publicacao/index.html` como fonte única do aplicativo,
  com painéis externos restritos a visualização; consolidação das
  pendências do projeto em fonte única em `auditorias.md`, com notas
  de superação dos achados já resolvidos e sem duplicação da lista
  neste README; correção do mapa atômico (`fluxo-geral.md`), com
  registro do dia e progresso na tela inicial e reflexão escrita nos
  seis primeiros módulos; documento de governança acrescido de
  sustentabilidade, agendamento condicionado a etapa prévia de
  proteção de dados pessoais e referências, com fontes primárias de
  Kierkegaard e de Rogers registradas como pendentes.
- **18/12/2026:** criação dos testes internos versionados em
  `testes/`, executáveis com Node.js e sem dependências externas
  (`node testes/executar.mjs`), cobrindo escape de texto da pessoa
  usuária, importação restrita ao progresso, poda de dados inválidos
  e a estrutura de sete etapas e módulos espelhados com
  identificadores preservados.
- **18/12/2026:** unificação das telas de jornada e de módulos em
  uma única aba de módulos, com a introdução do percurso como
  cabeçalho e cartões identificados por letra, etapa e título;
  remoção da aba separada e dos filtros por etapa, redundantes com
  a lista única ordenada pelas letras. Identificadores dos módulos,
  progresso salvo e retomada do percurso preservados.
- **18/12/2026:** definição das três frentes de remuneração do
  projeto na seção de sustentabilidade: venda de materiais fora da
  aplicação, como camada intermediária; consultas com agendamento e
  pagamento externos; e palestras e mentorias, com potencial de
  atuação junto a igrejas, incluindo cursos de liderança pastoral.
  Mantidas as ressalvas de que conteúdo remunerado dentro da
  aplicação exige autenticação, pagamento recorrente e etapa prévia
  de proteção de dados; valores, formatos e prazos a definir em
  deliberação do projeto.
- **19/12/2026:** revisão diária nos três ciclos — completude do mapa
  atômico, estado correto e segurança e governança —, com testes
  internos aprovados (13 de 13) e duas correções de consistência: a
  grade da barra inferior de navegação do celular, que mantinha seis
  colunas para as cinco abas vigentes desde a unificação das telas
  de jornada e de módulos, passou a cinco colunas; e as barras de
  fechamento dos elementos vazios do cabeçalho do documento foram
  removidas. Medições externas do mesmo dia sobre o endereço público
  registraram PageSpeed Insights em celular 90/100/100/100 e em
  computador 100/100/100/100, com LCP em celular de 3,4 segundos e
  peso total de rede de 212 KiB; validador W3C com 0 erros e
  2 avisos; e WAVE com 0 erros, 0 erros de contraste, 2 alertas e
  pontuação AIM de 10 em 10 — superando a linha de base de
  17/12/2026, que passa a ter as medições de 19/12/2026 como
  referência de comparação. Pendências correspondentes a contraste,
  associação de rótulos das escalas do registro do dia,
  metadescrição, erros de rotulagem de acessibilidade e peso da
  imagem principal foram retiradas da lista consolidada em
  `auditorias.md` por constarem resolvidas na medição.
