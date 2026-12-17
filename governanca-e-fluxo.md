# VERDADE — governança de conteúdo e fluxo do app

Revisão de 16/12/2026, a pedido de Alan ("degrau 1" + revisão de
governança e fluxo). Separação: **já implementado** / **implementar
agora** / **decisões de Alan e dos psicólogos**. Nenhum conteúdo clínico
novo é proposto aqui — texto clínico é dos psicólogos.

## 1. Já implementado

- **Publicação**: link público permanente
  https://alnroberto.github.io/verdade/ (repo público
  `alnroberto/verdade`, `index.html` único, GitHub Pages). Abre direto,
  sem cadastro, sem instalação.
- **Posicionamento**: autoconhecimento e psicoeducação sobre estresse
  ocupacional; explicitamente **não** é diagnóstico nem substitui
  terapia — aviso presente no app.
- **Estrutura**: jornada guiada, 6 módulos abertos × 4 telas, aba Criar
  (novos temas/telas), aba Cuidado com orientação e **CVV 188**,
  pontuação (pts) do percurso, exportar/importar JSON.
- **Privacidade por desenho**: sem conta, sem servidor, sem coleta
  central. Nenhum dado de quem usa chega a Alan ou a terceiros.
- **Versionamento**: cada republicação é um commit no repositório —
  histórico completo e reversível de tudo que já foi publicado.
- **Fluxo de conteúdo combinado** (16/12): psicólogo escreve → Alan cola
  o texto na conversa → Muse atualiza o app → republica no mesmo link.
  README e mapa mental alimentados a cada avanço.

## 2. Implementar agora (degrau 1, aprovado por Alan em 16/12/2026)

- **Persistência local (localStorage)**: progresso da jornada,
  pontuação e módulos/telas concluídos salvos **no aparelho da pessoa**
  e restaurados ao reabrir; retomada de onde parou.
- **Apagar dados do aparelho**: opção clara e visível para a pessoa
  apagar tudo o que está salvo localmente.
- **Exportar/importar JSON mantido** como backup manual e forma de
  migrar de aparelho.
- **Aviso de privacidade curto no app**: "seu progresso fica salvo só
  neste aparelho; nada é enviado para nós" — coerente com o desenho e
  importante para confiança num tema sensível.

## 3. Governança de conteúdo clínico — implementação ótima proposta

### 3.1 Papéis e aprovação
- **Autor clínico**: psicólogo(s) co-desenvolvedor(es) escreve(m) e
  responde(m) pelo conteúdo.
- **Aprovador de publicação**: Alan decide o que entra no ar; nenhum
  texto clínico novo é publicado sem passar por ele.
- **Muse**: implementa, formata e republica; não cria nem altera
  conteúdo clínico por conta própria. Sugestões de redação são marcadas
  como sugestão e só entram com aprovação.
- Regra prática: cada módulo publicado registra no README **quem
  escreveu, quem aprovou e em que data**.

### 3.2 Versionamento
- Um commit por republicação, com mensagem descritiva (ex.: "Módulo 2
  revisado pelo psicólogo — texto final").
- Módulos em rascunho ficam marcados como rascunho no app até a revisão
  clínica fechar; a marca só sai com aprovação registrada.
- Nunca editar o `index.html` direto no GitHub: a fonte é o Space
  `verdade` no Muse; exporta-se e substitui-se o arquivo. Isso mantém
  uma única fonte de verdade.

### 3.3 Limites psicoeducação × diagnóstico
- O app **descreve e ensina** (sinais, conceitos, práticas); não
  **classifica a pessoa** (sem escore de "nível de estresse", sem
  rótulo, sem recomendação individualizada de tratamento).
- Check-in diário, se mantido, sugere módulo — não interpreta estado
  clínico. Linguagem sempre em primeira pessoa do usuário ("o que eu
  percebo"), nunca veredito do app ("você está...").
- Toda tela com exercício sensível traz saída fácil (pular/voltar) e,
  quando cabível, ponte para a aba Cuidado.

### 3.4 Critérios de encaminhamento
- Aba Cuidado permanente, acessível de qualquer tela, com CVV 188 e
  orientação de procurar ajuda profissional — já existe; manter sempre
  visível, nunca atrás de progresso/pontuação.
- Sinais de alerta e texto de encaminhamento são **conteúdo clínico**:
  definidos pelos psicólogos, não por este documento.
- Em crise, o app não tenta "resolver": acolhe em uma tela e aponta
  para ajuda humana (CVV 188, emergência 192/190 conforme o caso —
  texto final dos psicólogos).

### 3.5 LGPD e dado sensível de saúde
- Sem coleta central, o risco LGPD é baixo por desenho: dado de saúde
  é categoria sensível (art. 5º, II, Lei 13.709/2018), e aqui ele
  **não sai do aparelho**. Manter assim é a decisão de privacidade mais
  forte do projeto.
- O que resta: transparência. Aviso curto no app (item 2) + esta
  governança pública no repositório.
- Se um dia houver registro central (degrau 2), ele exige antes:
  consentimento específico e destacado, finalidade declarada, base
  legal, política de privacidade, responsável pelo tratamento e
  desenho de segurança. Não implementar sem essa etapa — decisão
  registrada para não ser atropelada por entusiasmo técnico.
- Exportação JSON é da pessoa: o arquivo pode conter respostas
  sensíveis; o app deve avisar para guardar com cuidado ao exportar.

### 3.6 Consentimento e avisos no app
- Primeira abertura: tela curta de boas-vindas com três informações —
  o que é (psicoeducação), o que não é (diagnóstico/terapia) e onde
  ficam os dados (só no aparelho). Sem cadastro, sem "aceitar termos"
  jurídico pesado; linguagem humana.
- Aviso de não-diagnóstico repetido de forma leve na aba Cuidado, não
  como rodapé jurídico em toda tela.

## 4. Fluxo do app — implementação ótima proposta

- **Onboarding sem cadastro**: abrir → entender em 10 segundos → começar.
  Nenhuma tela entre o link e a jornada além da boas-vindas curta.
- **Retomada**: quem volta cai onde parou, com o próximo passo visível
  ("continuar de onde parei"), sem refazer telas concluídas.
- **Progresso visível sem pressão**: módulos concluídos marcados;
  pontuação como registro do percurso, não como ranking nem cobrança —
  em tema de estresse, gamificação punitiva é contraproducente.
  (Manter ou não os pts é decisão de Alan/psicólogos; se manter, tom
  sempre de reconhecimento, nunca de perda.)
- **Acessibilidade**: fonte legível e ampliável pelo navegador,
  contraste suficiente, alvos de toque grandes, funcionar bem em
  celular modesto e conexão ruim (arquivo único já ajuda). Revisar
  contraste e tamanho de fonte a cada republicação.
- **PWA como próximo degrau de fluxo** (quando Alan quiser): mesmo
  link, instalável na tela inicial com ícone próprio, sem loja de
  aplicativos. Não exige conta nem servidor.

## 5. Decisões pendentes (Alan e psicólogos)

1. Texto final dos 6 módulos (psicólogo já escrevendo — em curso).
2. Critérios de alerta e texto de encaminhamento da aba Cuidado
   (clínico).
3. Manter pontuação (pts) ou trocar por registro simples de percurso.
4. Nome e identidade visual definitivos.
5. PWA (instalável) — quando e se.
6. Degrau 2 (registro central) — só com desenho LGPD prévio; por ora,
   decisão é **não** coletar.
7. Quem mais revisa além do primeiro psicólogo, e se haverá revisão
   por pares antes de divulgar amplamente.

## Registro

- 16/12/2026: documento criado na revisão pedida por Alan junto com a
  aprovação do degrau 1 (persistência local).

## 6. Space `verdade` como dashboard do projeto (proposta de Alan, 16/12/2026)

Alan propôs transformar o Space `verdade` no app do Muse — hoje ele é o
próprio aplicativo — num **dashboard do projeto**, como os painéis de
acompanhamento de estudo, com link para o app público no GitHub, e
perguntou se há perda de funcionalidade entre usar no Muse e usar o
link do GitHub.

### Análise
- **Superfícies têm papéis diferentes.** O app público (GitHub Pages) é a
  superfície dos usuários: link limpo, sem cadastro, compartilhável —
  é o que o psicólogo e futuras pessoas usam. O Muse é a superfície de
  trabalho de Alan: onde ele acompanha o projeto, decide e pede
  atualizações. Hoje o Space mistura os dois papéis (é o app editável),
  o que gera confusão sobre "qual é a versão de verdade".
- **Perda de funcionalidade**: a principal é a **prévia/editável do app
  dentro do Muse** — deixar de abrir o aplicativo em si no Space para
  ver um painel do projeto. Para quem usa o app, **não há perda**: o
  link do GitHub entrega o mesmo app, com persistência local no
  aparelho. Para Alan, a perda é mitigável: o `index.html` fica
  versionado no repositório e em `~/workspace/verdade-publicacao/`, e
  qualquer alteração continua sendo feita pedindo na conversa e
  republicando no mesmo link.
- **Ganho**: dashboard mostra estado do projeto (módulos: rascunho ×
  revisado × publicado; quem escreveu/aprovou; última republicação;
  decisões pendentes; link público), alinhado à governança da seção 3.
  É o mesmo padrão dos outros painéis de Alan.

### Recomendação
**Sim**: dashboard no Muse + app público no GitHub Pages como superfície
dos usuários. Converter o Space somente após o sim explícito de Alan a
esta proposta final — até lá, nada muda no Space além do degrau 1
(persistência local) já aprovado.
