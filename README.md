# Terapia Verdade — autoconhecimento e psicoeducação

App de autoconhecimento e psicoeducação sobre estresse ocupacional, co-desenvolvido por Alan com amigos psicólogos. Explicitamente **não** é diagnóstico psicológico automatizado: é uma jornada guiada de reconhecimento, nomeação e regulação, com módulos abertos para inclusão de temas e telas.

- **Link público permanente:** https://alnroberto.github.io/verdade/
- **Repositório:** https://github.com/alnroberto/verdade (público, `index.html` único na raiz da branch `main`, GitHub Pages)
- **Compartilhamento:** basta enviar o link; abre direto no celular ou computador, sem instalação, sem cadastro e sem Muse.

## Funcionalidades atuais

- **Início:** apresentação do projeto (linha Existencial-Humanista), check-in do dia e progresso em passos/módulos — sem total global de pontos no topo.
- **Jornada:** caminho guiado pelos módulos, em sequência.
- **Módulos:** 6 módulos, cada um com 4 passos (~12 min), pontuação própria dentro de cada módulo (10 pts por passo) e autoavaliação de percepção ao concluir o módulo:
  1. Reconhecer os sinais
  2. Nomear o que sinto
  3. Corpo, sono e energia
  4. Regular a ativação
  5. Limites e comunicação
  6. Valores, sentido e próximos passos
- **Cuidado:** espaço de acolhimento e orientação de cuidado.
- Estrutura pensada como funil terapêutico de psicoeducação: reconhecer → nomear → regular → comunicar limites → valores e próximos passos.

## O que ainda falta para conteúdo "de verdade"

1. **Revisão clínica dos 6 módulos** pelos amigos psicólogos: linguagem, ordem das telas, exercícios e limites do que o app pode afirmar sem virar diagnóstico.
2. **Conteúdo final de cada tela:** hoje os módulos estão em rascunho estrutural; falta o texto definitivo, exemplos e práticas de cada uma das 24 telas.
3. **Critérios de cuidado e encaminhamento:** sinais de alerta, quando procurar ajuda profissional e como o app comunica isso (seção Cuidado).
4. **Validação do percurso:** testar a jornada completa com algumas pessoas reais e coletar retorno sobre clareza, tempo e efeito.
5. **Decisões de produto:** manter pontuação (pts) ou não; salvar progresso no aparelho; acessibilidade (fonte, contraste); nome e identidade visual definitivos.
6. **Governança do conteúdo:** quem aprova alterações de texto clínico e como versionar (o repositório já guarda o histórico de cada publicação).

## Como atualizar

Editar o app no Muse (Space `verdade`), exportar o HTML único e substituir o `index.html` no repositório; o GitHub Pages republica no mesmo link em poucos minutos.

## Registro de andamento

- **11/12/2026:** app pronto no Muse, com módulos abertos; link limpo permanente bloqueado pela falta de conta no GitHub (rota da senha do Google travou).
- **16/12/2026 (manhã):** Alan entrou no GitHub com a conta Google (usuário `alnroberto`).
- **16/12/2026 (tarde):** Alan autorizou a publicação e aprovou a verificação no GitHub Mobile. Repositório público `verdade` criado, `index.html` publicado (commit "Publica app VERDADE"), GitHub Pages ativado e link testado abrindo direto, sem cadastro, com os 6 módulos visíveis. Alan confirmou: "Funcionou."
- **Próximo passo:** enviar o link aos amigos psicólogos para revisão dos módulos e, com o retorno, fechar o conteúdo das telas.
- **16/12/2026 (tarde):** Alan enviou o link a um dos psicólogos, que já está escrevendo os módulos. Fluxo combinado: Alan cola o texto dos módulos na conversa com Muse, Muse atualiza o app e republica no mesmo link. README e mapa mental alimentados a cada avanço.
- **16/12/2026 (fim de tarde):** salvamento local implementado e republicado; bastidor de desenvolvedor removido do app público e conteúdo não firme marcado "em construção". Agendamento de consulta pesquisado: recomendação Cal.com (gratuito, incorporável); pendente o psicólogo criar a conta e passar o link para incorporar na aba Cuidado — formulário só com nome/contato/horário, sem informação clínica (LGPD). Ideia de Alan registrada: vídeos curtos de empatia em pontos da trilha, produzidos com videomaker; hospedagem fora do GitHub (YouTube não listado para começar, Vimeo como evolução), player incorporado no app — abertura da jornada e viradas de módulo como lugares naturais.
- **16/12/2026 (fim de tarde):** degrau 1 aprovado e implementado — persistência local (localStorage): progresso, pontos, telas/módulos concluídos, reflexões e check-in salvos no aparelho e restaurados ao reabrir, com "Continuar de onde parei"; aba Cuidado ganhou "Seus dados neste aparelho" com apagar dados (confirmação em duas etapas); exportar/importar virou backup manual completo. Sem conta, sem servidor, sem coleta. Revisão de governança e fluxo escrita em `governanca-e-fluxo.md`, incluindo a proposta de Alan de transformar o Space `verdade` em dashboard do projeto (recomendação: sim; conversão aguarda sim explícito dele). `index.html` novo exportado para esta pasta; republicação no GitHub Pages pendente de aprovação/sessão de Alan.

- **17/12/2026:** nome do projeto definido como **Terapia Verdade** (topo do app, título e rodapé; chave interna de salvamento mantida para compatibilidade). Ajustes do fluxo com o psicólogo: (1) selo global de pontos removido do cabeçalho — a pontuação passou a viver dentro de cada módulo, com passos pontuados (10 pts/passo), indicador de progresso do módulo no card, no detalhe e durante o percurso, e autoavaliação de percepção (1–5, linguagem de autoconhecimento, sem classificação) ao concluir os passos, salva no aparelho; (2) apresentação Existencial-Humanista entrou na tela inicial por decisão de Alan neste fluxo de ajustes — antes a proposta do Esdras estava só anotada para julgamento e consenso (seção abaixo); a síntese "Do autoconhecimento à transformação: tornando-se pessoa, construindo relações e desenvolvendo possibilidades" virou a chamada principal, com as três dimensões em destaque e o texto completo em seção expansível. Republicação no GitHub Pages a cargo do agente principal.

## Ideia do psicólogo Esdras (16/12/2026) — anotada, não implementada

Registrada a pedido de Alan para julgamento e consenso do grupo antes de qualquer implementação. Linha terapêutica: Existencial-Humanista.

- **Missão:** Promover desenvolvimento humano e saúde psicológica.
- **Visão:** Ser referência em desenvolvimento humano integral.
- **Valores:** Autenticidade, liberdade, respeito, empatia, responsabilidade e transformação.
- **Filosofia:** O ser humano como singularidade em construção, capaz de assumir sua existência e desenvolver suas potencialidades.
- **Síntese conceitual:** "Do autoconhecimento à transformação: tornando-se pessoa, construindo relações e desenvolvendo possibilidades."

- **17/12/2026 (item 3 dos ajustes do psicólogo):** botão principal da tela inicial virou **"Começar a Jornada — Módulos"**, levando aos sete módulos-letra **V·E·R·D·A·D·E** (letra em destaque no card e no detalhe; os 6 módulos atuais mapeados na ordem, sem perda do progresso salvo; o sétimo, módulo E, nasceu "em construção", sem conteúdo inventado). Segundo botão virou **"Temas da hipermodernidade"**: nova área (também na navegação, aba Temas) com Estresse, Angústia, Conflitos geracionais e Transtornos, cada tema na mesma estrutura de passo a passo pontuado dos módulos (passos, pontos do tema, autoavaliação de percepção ao concluir, salvo no aparelho) — conteúdo ainda "em construção", sem texto clínico inventado; quando os textos chegarem, basta preencher as telas de cada tema. Compatibilidade preservada (chave interna e IDs antigos intactos; backup/restauração aceitam módulos e temas sem telas). Republicação no GitHub Pages a cargo do agente principal.

## Estado atual do app (17/12/2026)

- **Nome do projeto:** Terapia Verdade (topo, título e rodapé; endereço e repositório mantêm `verdade`).
- **Apresentação:** linha Existencial-Humanista na tela inicial — síntese como chamada, três dimensões (Existencial, Humanista, Desenvolvimento) em destaque, texto completo expansível, referências a Kierkegaard e Rogers.
- **Módulos-letra V·E·R·D·A·D·E:** sete módulos formando a palavra; seis com estrutura de passos, o sétimo (E) em construção. Pontuação dentro de cada módulo (10 pts/passo), sem placar global; autoavaliação de percepção 1–5 ao concluir, salva no aparelho, sem classificação clínica.
- **Temas da hipermodernidade:** estresse, angústia, conflitos geracionais e transtornos, mesma estrutura de passo a passo pontuado; conteúdo em construção.
- **Dados:** tudo salvo no aparelho da pessoa (localStorage), sem conta, sem servidor, sem coleta; apagar dados e cópia de progresso na aba Cuidado. CVV 188 acessível; aviso de não-diagnóstico visível.
- **Governança:** psicólogo é o autor clínico, Alan aprova a publicação, Muse implementa sem criar conteúdo clínico. Documento completo: `governanca-e-fluxo.md` neste repositório.
- **Mapeado, não iniciado:** agendamento de consulta via conta Cal.com do psicólogo (formulário sem informação clínica, LGPD) e vídeos curtos de empatia hospedados fora do GitHub.
- **Fluxo de atualização:** Alan cola textos/ajustes na conversa com Muse; Muse atualiza o `index.html`, republica no mesmo link e registra aqui. Dashboard do projeto (estado, decisões, mapa mental editável) vive no Space Terapia Verdade no Muse.
- **17/12/2026 (apresentação visível):** a pedido de Alan, o texto completo da apresentação Existencial-Humanista passou a aparecer diretamente na tela inicial, logo após a chamada principal — seção "Conheça o projeto Terapia Verdade" com a abertura, os cartões das três dimensões e os parágrafos sobre Kierkegaard e Rogers, a síntese institucional e o convite, sem reescrita e sem duplicação (o expansível foi removido). Botões, avisos, módulos-letra, temas, pontuação e salvamento preservados. Republicação no GitHub Pages a cargo do agente principal.
