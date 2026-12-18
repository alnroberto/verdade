# Terapia Verdade — governança de conteúdo e fluxo da aplicação

Documento técnico de governança. Estabelece os papéis, os limites e os
procedimentos que regem o conteúdo e o funcionamento da aplicação,
independentemente das pessoas que os exerçam em cada período.

## 1. Natureza e posicionamento

A Terapia Verdade é uma aplicação web de autoconhecimento e
psicoeducação, fundamentada na linha terapêutica
Existencial-Humanista. Não constitui diagnóstico psicológico
automatizado, não substitui acompanhamento profissional e não realiza
recomendação individualizada de tratamento. Essa delimitação é
comunicada de forma visível na interface.

A aplicação é publicada como página única em endereço público, com
acesso direto, sem instalação e sem cadastro. Cada publicação
corresponde a um registro versionado no repositório, o que assegura
histórico completo e reversível das versões disponibilizadas.

A fonte única do aplicativo é o arquivo `index.html` deste
repositório, mantido no diretório de trabalho `verdade-publicacao/`
(`verdade-publicacao/index.html`). Qualquer painel de acompanhamento
eventualmente mantido fora deste repositório é apenas instrumento de
visualização do estado do projeto: não é fonte do aplicativo, não
contém a versão vigente do código nem do conteúdo e não substitui
este repositório em caso de divergência. Divergindo painel e
repositório, prevalece o repositório.

## 2. Papéis e aprovação de conteúdo

A governança fundamenta-se na separação de três papéis:

- **Autoria clínica:** a elaboração e a responsabilidade pelo conteúdo
  clínico cabem a profissional da área da psicologia. Textos de
  módulos, temas, critérios de alerta e orientações de encaminhamento
  são conteúdo clínico.
- **Aprovação de publicação:** nenhum texto clínico novo é publicado
  sem aprovação prévia registrada. Conteúdos ainda não consolidados
  permanecem identificados na interface pela marcação "em construção".
- **Implementação técnica:** a implementação formata, estrutura e
  publica o conteúdo aprovado; não cria nem altera conteúdo clínico.
  Sugestões de redação, quando houver, são identificadas como sugestão
  e somente são incorporadas mediante aprovação.

Cada módulo ou tema publicado deve registrar, na documentação do
projeto, a autoria, a aprovação e a data de publicação.

## 3. Limites entre psicoeducação e diagnóstico

- A aplicação descreve e ensina — sinais, conceitos e práticas — sem
  classificar a pessoa usuária: não atribui escores de nível de
  estresse, rótulos ou vereditos sobre o estado de quem a utiliza.
- Registros de percepção e autoavaliações são formulados em linguagem
  de autoconhecimento e referem-se exclusivamente à percepção subjetiva
  declarada; não constituem medida clínica.
- Telas com exercícios sensíveis oferecem saída facilitada e, quando
  pertinente, ponte para a seção de cuidado.

## 4. Critérios de cuidado e encaminhamento

- A seção de cuidado é permanente e acessível a partir de qualquer
  ponto da aplicação, sem condicionamento a progresso ou pontuação.
- O canal do Centro de Valorização da Vida (CVV 188) permanece visível
  e discável por toque, acompanhado de orientação para a busca de
  ajuda profissional; em emergência, consta também o SAMU 192,
  discável por toque na seção de cuidado.
- A seção de cuidado registra o compromisso de espaço calmo: mínimo
  de atenção exigida, sem notificações, sem cobrança de retorno e sem
  comparação com outras pessoas.
- Sinais de alerta e textos de encaminhamento constituem conteúdo
  clínico e são definidos no âmbito da autoria clínica.
- Em situações de crise, a aplicação limita-se ao acolhimento breve e
  ao direcionamento para ajuda humana e serviços de emergência.

## 5. Dados pessoais e privacidade

- Não há conta de usuária ou usuário, servidor de aplicação ou coleta
  central de dados. Progresso, pontos, reflexões, registros de
  percepção e autoavaliações são armazenados exclusivamente no aparelho
  utilizado, por meio de armazenamento local do navegador.
- Informações relacionadas à saúde constituem dados pessoais sensíveis
  nos termos do art. 5º, inciso II, da Lei Geral de Proteção de Dados
  Pessoais (Lei nº 13.709/2018). A arquitetura sem coleta central é,
  portanto, a principal medida de proteção adotada: os dados não saem
  do aparelho.
- A interface informa, de modo breve e acessível, que os registros
  permanecem apenas no aparelho. É disponibilizada função de exclusão
  integral dos dados armazenados.
- A cópia de segurança manual pode conter respostas sensíveis; sua
  guarda é de responsabilidade da pessoa usuária, fato comunicado no
  momento da exportação.
- Eventual adoção futura de registro central de dados exige, como
  etapa prévia e obrigatória: consentimento específico e destacado,
  finalidade declarada, base legal identificada, política de
  privacidade publicada, definição de responsável pelo tratamento e
  desenho de segurança da informação. Na ausência dessa etapa, a
  decisão vigente é a de não coletar.

## 6. Fluxo de uso

- **Acesso:** abertura do endereço público conduz diretamente à
  apresentação do projeto e às frentes de conteúdo, sem telas
  intermediárias de cadastro.
- **Percurso:** módulos e temas são compostos por passos sequenciais,
  com pontuação interna a cada módulo ou tema e autoavaliação de
  percepção ao término. A pontuação registra o percurso realizado; não
  constitui classificação, ranking ou instrumento de cobrança.
- **Registro do dia:** o check-in de energia, tensão e sono, na tela
  inicial, é somente registro da percepção do dia, válido para o dia
  em que é feito e salvo apenas no aparelho. Não gera sugestão de
  módulo, classificação ou recomendação.
- **Retomada:** o progresso armazenado no aparelho permite retomar o
  percurso do ponto interrompido, sem repetição de passos concluídos.
- **Acessibilidade:** a interface deve manter fonte legível, contraste
  suficiente e alvos de toque amplos, com funcionamento adequado em
  aparelhos modestos e conexões instáveis, favorecido pela arquitetura
  de arquivo único. Contraste e tamanho de fonte são revisados a cada
  publicação.
- **Evolução possível:** a conversão em aplicação web progressiva
  (instalável na tela inicial, sem loja de aplicativos) é compatível
  com a arquitetura atual e não exige conta nem servidor.

## 7. Sustentabilidade e agendamento

O desenho de sustentabilidade prevê a articulação de uma camada
gratuita com serviços e conteúdos remunerados, em sequência
progressiva, sem que a remuneração altere os limites das seções 3
a 5: a aplicação gratuita não diagnostica, não classifica e não
coleta dados centrais, qualquer que seja o modelo adotado.

- **Camada gratuita:** apresentação institucional, módulos iniciais e
  temas introdutórios, voltados à formação de confiança e ao alcance
  público. É a porta de entrada do projeto e permanece sem cadastro.
- **Frentes de remuneração:** o projeto caminha para três frentes —
  (1) venda de materiais de apoio e de aprofundamento, ofertados
  fora da aplicação como camada intermediária; (2) consultas, com
  atendimento terapêutico individual, de casal e familiar; e
  (3) palestras e mentorias, incluindo treinamentos e eventos
  destinados a organizações, com potencial de atuação também junto
  a igrejas, incluindo cursos de liderança pastoral. As três frentes
  dispensam nova estrutura tecnológica na aplicação; agendamento e
  pagamento, quando houver, são processados externamente a ela.
- **Conteúdo remunerado na aplicação:** temas mensais ou módulos
  avançados mediante assinatura exigiriam autenticação de pessoas
  usuárias e pagamento recorrente, incompatíveis com a hospedagem
  estática atual e condicionados às exigências de proteção de dados
  da seção 5. Como alternativa intermediária, considera-se a oferta
  de materiais e de conteúdo remunerado em área de membros em
  plataforma externa, mantida a aplicação gratuita como vitrine do
  projeto.
- **Sequência prevista:** a remuneração inicial decorre das três
  frentes; a assinatura de conteúdo dentro da aplicação somente é
  considerada após a consolidação dos textos dos módulos e a
  formação de audiência. Valores, formatos e prazos de cada frente
  permanecem a ser definidos em deliberação do projeto.

O agendamento de atendimento profissional não está implementado e
nenhum canal de agenda ou formulário de contato consta da aplicação.
Sua eventual adoção exige, como etapa prévia e obrigatória — anterior
a qualquer agenda, formulário ou canal de contato —, o desenho de
proteção de dados pessoais nos termos da Lei Geral de Proteção de
Dados Pessoais (Lei nº 13.709/2018):

- finalidade declarada e base legal identificada para cada dado
  tratado, com consentimento específico e destacado quando essa for a
  base adotada;
- política de privacidade publicada antes do início da coleta,
  indicando responsável pelo tratamento, prazos de retenção e
  canais de exercício de direitos;
- minimização estrita: nome, contato e horário pretendido, sem coleta
  de informação clínica pelo formulário de agendamento;
- reconhecimento de que o próprio pedido de atendimento pode revelar
  dado relacionado à saúde, categoria sensível, com desenho de
  segurança, sigilo e acesso restrito compatível;
- definição prévia de compartilhamentos com serviços externos de
  agenda, comunicação ou pagamento, quando houver.

Na ausência dessa etapa prévia, a decisão vigente é a de não coletar
dados para agendamento nem oferecer canal correspondente na
aplicação.

## 8. Referências

As fontes bibliográficas de embasamento técnico da linha
Existencial-Humanista estão registradas em `referencias/README.md`,
neste repositório, em formato ABNT, com identificador persistente
oficial (DOI) e indicação de acesso aberto legal quando a própria
publicação o disponibiliza. Textos completos protegidos não são
redistribuídos no repositório.

O registro reúne, até o momento, fontes secundárias e de articulação
entre as tradições existencial e humanista. As fontes primárias —
obras dos próprios Søren Kierkegaard e Carl Rogers, nas edições e
traduções adotadas — permanecem pendentes de definição e inclusão,
conforme registrado no próprio documento de referências. Referência
bibliográfica fundamenta o projeto; não substitui a autoria clínica
nem a aprovação de publicação previstas na seção 2.

## 9. Estado atual e decisões pendentes

Encontram-se implementados: apresentação institucional
Existencial-Humanista; sete etapas da jornada espelhadas nas letras
do VERDADE; módulos-letra V·E·R·D·A·D·E com passos pontuados e
autoavaliação de percepção; área de Temas da hipermodernidade na
mesma estrutura; registro do dia (check-in de energia, tensão e
sono) restrito a registro, sem sugestão automática de módulo;
armazenamento local com retomada, exclusão de dados e cópia de
segurança manual; seção de cuidado com CVV 188 e SAMU 192 discáveis
por toque e compromisso de espaço calmo; testes internos versionados
em `testes/`.

As pendências do projeto — qualidade, conteúdo, governança e produto
— têm fonte única no documento `auditorias.md`, neste repositório,
que consolida achados, notas de superação e itens aguardando
deliberação. Este documento de governança estabelece os critérios;
não duplica a lista de pendências.

## 10. Histórico do documento

- **16/12/2026:** elaboração inicial, por ocasião da implementação do
  armazenamento local e da revisão de governança e fluxo.
- **17/12/2026:** atualização para refletir a estrutura de módulos-letra,
  a área de temas, a pontuação interna aos módulos e a autoavaliação
  de percepção; redação em registro impessoal.
- **18/12/2026:** declaração de `verdade-publicacao/index.html` como
  fonte única do aplicativo, com painéis externos restritos a
  visualização; incorporação das seções de sustentabilidade e
  agendamento — este condicionado a etapa prévia de proteção de dados
  pessoais, anterior a qualquer agenda ou formulário — e de
  referências, com fontes primárias de Kierkegaard e de Rogers
  registradas como pendentes; estado atual atualizado para as sete
  etapas espelhadas e para o registro do dia sem sugestão automática;
  pendências remetidas à fonte única em `auditorias.md`.
- **18/12/2026:** definição das três frentes de remuneração na seção
  de sustentabilidade e agendamento: venda de materiais fora da
  aplicação, como camada intermediária; consultas com agendamento e
  pagamento externos; e palestras e mentorias, com potencial de
  atuação junto a igrejas, incluindo cursos de liderança pastoral.
  Mantidas as condições de autenticação, pagamento recorrente e
  proteção de dados para eventual conteúdo remunerado dentro da
  aplicação.
