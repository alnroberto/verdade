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
- O canal do Centro de Valorização da Vida (CVV 188) permanece visível,
  acompanhado de orientação para a busca de ajuda profissional.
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

## 7. Estado atual e decisões pendentes

Encontram-se implementados: apresentação institucional
Existencial-Humanista; módulos-letra V·E·R·D·A·D·E com passos
pontuados e autoavaliação de percepção; área de Temas da
hipermodernidade na mesma estrutura; armazenamento local com retomada,
exclusão de dados e cópia de segurança manual; seção de cuidado com
CVV 188.

Permanecem pendentes de definição: a consolidação textual dos módulos
e dos temas mediante revisão clínica; os critérios de alerta e os
textos de encaminhamento; a validação do percurso com pessoas
usuárias; a identidade visual definitiva; a eventual conversão em
aplicação web progressiva; e, somente sob o desenho prévio descrito na
seção 5, qualquer forma de registro central de dados.

## 8. Histórico do documento

- **16/12/2026:** elaboração inicial, por ocasião da implementação do
  armazenamento local e da revisão de governança e fluxo.
- **17/12/2026:** atualização para refletir a estrutura de módulos-letra,
  a área de temas, a pontuação interna aos módulos e a autoavaliação
  de percepção; redação em registro impessoal.
