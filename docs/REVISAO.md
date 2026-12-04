# Revisão aplicada em 21/09/2026

## Conteúdo

- Abertura com posicionamento Engenheiro de Software Full Stack: experiência sólida em frontend Angular somada à expansão com Java e Spring Boot. Ferramentas de IA ficaram na seção de competências.
- Experiência da Porto apresentada pela área de atuação, Engenharia de Software, com Programa de Formação de TI no subtítulo e ingresso como trainee explicitado na descrição. Preservados ingresso em maio e entrada em Frotas 4.0 em setembro de 2026.
- Frotas 4.0 descreve integração ao time e aprendizado do sistema, sem antecipar entregas ou resultados.
- FESAI e Itaú organizados por contexto, atuação, resultado e tecnologias. Mantida a participação encerrada na FESAI.
- PRAD identificado como reconhecimento interno. Devin aparece no histórico de uso de IA, sem competir com as tecnologias estruturais nas tags do projeto.
- Nenhuma métrica, prática específica de IA ou novo nível de senioridade foi inventado.
- Na revisão de posicionamento Full Stack, foram mantidos o cargo Pleno e o histórico do Itaú, React e Kotlin previamente informados pelo usuário, a participação encerrada na FESAI e a acessibilidade existente. Layout, cores e componentes foram preservados.

## SEO e publicação

- Título, descrições, Open Graph, Twitter Card e Schema.org Person revisados; meta keywords removido.
- Imagem social local de 1200 × 630 pixels criada com fonte SVG editável.
- A revisão Full Stack atualizou os títulos e descrições HTML e o posicionamento no Schema.org; a imagem existente com o título geral Engenheiro de Software foi preservada, pois a nova solicitação dispensa gerar imagem nesta etapa.
- Fontes servidas localmente, com licenças incluídas.
- Canonical, og:url, URL do perfil e imagens com endereço absoluto dependem da URL pública ainda não definida. O comando descrito em PUBLICACAO.md prepara esses campos, inclusive para GitHub Pages com caminho de repositório.
- Não houve publicação do site.

## Acessibilidade e verificação

- Contraste das datas no tema claro corrigido; ajustes de contraste nos links e botões.
- Botão de tema informa a próxima ação, inclusive ao acompanhar preferências do sistema.
- Região de status permanece no DOM, com texto vazio em repouso e mensagem ao alternar o tema. Removida a alternância de aria-hidden para não ocultar a região de anúncios.
- Menu mobile fechado sai da navegação por teclado. Ao abrir, o foco vai para o primeiro link; Escape fecha e retorna ao botão. Links direcionam o foco à seção escolhida.
- Link de salto, Tab, Shift+Tab, Enter, Space e Escape verificados por automação no navegador real.
- Testados 320, 375, 768, 1024 e 1440 pixels, com detalhes abertos e fechados, sem rolagem horizontal. Verificado também zoom CSS de 200%; isso não substitui uma avaliação manual do zoom nativo com tecnologias assistivas.
- Lighthouse local: acessibilidade 100, boas práticas 100, SEO 100.
- axe-core: zero violações automáticas nos temas claro e escuro, com detalhes expandidos. A ferramenta sinaliza trechos com gradientes para avaliação manual de contraste; a revisão visual não equivale a uma certificação WCAG.
- HTML, IDs únicos, JSON-LD e configuração de URLs verificados. O comando de publicação foi testado sem alterar a URL do site atual, incluindo repetição e caminhos de repositório.

## Validações ainda pendentes

- WAVE e testes com NVDA/VoiceOver não foram executados neste ambiente.
- A compreensão dos anúncios do toast por leitores de tela exige teste manual; foi verificado o comportamento do DOM e da região aria-live.
- Validar canonical, imagens sociais e compartilhamento após definir a URL e publicar.
- Confirmar com exemplos reais quaisquer métricas e práticas adicionais antes de incluí-las no conteúdo.

# Reestruturação do currículo (PDF) em 09/10/2026

## O que mudou

- Título mantido como Engenheiro de Software Full Stack (hero, title, meta, OG/Twitter e JSON-LD já consistentes).
- Itaú no PDF: seis bullets de impacto, sem números, em lista exclusiva de impressão (`.cv-only`, oculta na tela), absorvendo o conteúdo do card "Microfrontends e observabilidade" e dos detalhes "Outras entregas no Itaú": microfrontends com Module Federation e deploy por squad, Splunk → Datadog (APM/RUM), ponto focal de acessibilidade (WCAG 2.1/ARIA), GA4/GTM, Sistema de Pagamentos 2020–2021 e PRAD 2022. Na tela, a lista anterior e os detalhes continuam como estavam; o texto do PRAD passou a "reconhecimento interno de alto desempenho (PRAD 2022)" também no site. Práticas de engenharia (Cypress, Jest, AWS, Terraform, Copilot, Devin) seguem em Competências.
- "Resumo profissional" e "Competências" agora são títulos `<h2>` reais só de impressão (antes o resumo era `::before`); a seção Idiomas (Português e Libras nativos, Inglês avançado) é nova no PDF.
- Removidos só do PDF: "Esta descrição registra…" e "Visitar site da FESAI" (classe `.print-hide`). O "Á" solto vinha da versão anterior do PDF e não aparece mais; o texto extraído não tem caractere solto.
- Formação: "Bacharelado em Ciência da Computação — Uninove, 2019" (site e PDF).
- Kotlin mantido (confirmado). Palestras TDC 2019/2020 e hackathon Cognizant 2018 mantidos.
- E-mail unificado em joaotorrez14.dev@gmail.com (site e `scripts/cv.local.json`, que não é versionado).
- Ordem no PDF: cabeçalho, resumo, experiência, projetos (FESAI), competências, formação e certificações, idiomas, palestras, reconhecimentos. Uma coluna, 2 páginas A4, títulos de seção sem órfãos.

## Verificação

- `node scripts/export-cv.mjs` gera o PDF; o texto extraído confirma a ordem e a presença legível de Spring Boot, Module Federation, Datadog, WCAG 2.1 e Libras, sem file:///, data de impressão ou "Visitar site".
- Na tela: IDs únicos, elementos exclusivos de impressão com display none, sem rolagem horizontal em 375 e 1440 px.
- axe-core 4.10.2 com detalhes abertos, tema escuro e claro: zero violações; permanece apenas o item "color-contrast" em revisão manual, como antes (gradientes).
- Conferência visual em 375 e 1440 px nos temas claro e escuro (Experiência, Competências e Formação): layout, cores e componentes preservados.

## Pendências

- Lighthouse não foi reexecutado; WAVE e leitores de tela seguem pendentes.
- Nenhuma métrica foi adicionada; incluir números só quando confirmados.
- A Uninove aparece como informada; confirme o nome oficial desejado.
- Sem commit, push ou publicação.

# Segundo ajuste do currículo (PDF) em 09/10/2026

## O que mudou

- Resumo do CV em parágrafo exclusivo de impressão (`.cv-summary`) com o texto fornecido ("7 anos em produtos financeiros…"); o parágrafo do hero continua igual na tela e é ocultado só no PDF (`.print-hide`).
- Porto: um único bullet no PDF (trainee mai/2026; desde set/2026 no Frotas 4.0, Seguros, Full Stack com Angular, Java e Spring Boot). As linhas "Mai 2026:"/"Set 2026:" e o bullet anterior seguem só na tela.
- FESAI: rótulo "FESAI · Cofundador e Tech Lead · 2021–2023" e dois bullets no PDF. Descrição longa, tags e parágrafos Contexto/Atuação/Resultado/Tecnologias ficam só no site.
- Palestras e reconhecimentos viram uma seção única no PDF ("Palestras e reconhecimentos") com TDC 2019, TDC 2020 e hackathon Juntos na TI (Cognizant) 2018, sem URLs. No site continuam as seções originais, com links.
- Métricas: campo vazio, nada foi acrescentado.
- Paginação: o PDF cabe em 1 página A4, com fonte do corpo de 9pt, margens de 8 × 12 mm e espaçamentos reduzidos. A Competências ficou inteira, sem quebra.

## Verificação

- `node scripts/export-cv.mjs` gerou o PDF; o texto extraído mostra o resumo novo, Porto com 1 bullet, FESAI com 2 bullets e sem "Contexto:", a seção nova com os 3 itens, sem URLs e uma única página. O PDF foi renderizado e conferido visualmente.
- Site: IDs únicos, itens exclusivos de impressão ocultos na tela e itens `.print-hide`/`.screen-only` visíveis. axe-core 4.10.2 sem violações nos temas claro e escuro com o tema estabilizado (uma leitura logo após trocar o tema acusou contraste por causa da transição). FESAI e Porto conferidos em 375 px (claro) e 1440 px (escuro), sem mudança visual.

## Pendências

- O PDF está no limite da página: qualquer texto novo pode empurrar a seção final para a página 2.
- "7 anos" no resumo do CV vem do seu texto; o site diz "mais de seis anos" no hero. Alinhe se quiser consistência.
- Lighthouse, WAVE e leitores de tela seguem pendentes.
- Sem commit, push ou publicação.

# Ajuste do site: Experiência, Itaú e projetos em 09/10/2026

## O que mudou

- Card "Itaú · Plataforma 360 / Microfrontends e observabilidade" removido de Projetos em destaque. Todo o conteúdo já estava nos bullets do Itaú (microfrontends com Module Federation e deploy por squad, Splunk → Datadog com APM/RUM, ponto focal de acessibilidade WCAG 2.1/ARIA). A tag AWS do card agora aparece só em "Práticas de engenharia".
- Experiência do Itaú: a mesma lista de 6 bullets serve a tela e o PDF (classe `cv-itau`, sem `cv-only`); a lista duplicada de tela foi removida. O detalhe passou a se chamar "Práticas de engenharia no Itaú" e mantém só Cypress, Jest, AWS, Terraform, Copilot e Devin; continua oculto no PDF.
- Experiência antes de Projetos (seções e menu), com o fundo alternado trocado para manter a alternância. Botão do hero "Ver experiência" aponta para #experiencia.
- Novo card "Show me Translate" (Hackathon Juntos na TI (Cognizant) · Vencedor · 2018), com link para o repositório. Tags confirmadas no repositório: Python, TensorFlow e OpenCV, além de Libras. Oculto no PDF.
- Grid de projetos com 2 colunas, para os 2 cards ficarem alinhados. Subtítulo: "Projetos de acessibilidade e tecnologia em Libras."

## Verificação

- Texto extraído do PDF idêntico ao anterior (1 página).
- axe-core sem violações nos temas claro e escuro; IDs únicos; sem rolagem horizontal em 375 px; cards alinhados em 1440 px; link ativo do menu acompanha a seção; menu mobile abre com foco no primeiro link e Escape fecha e devolve o foco ao botão.

## Pendências

- Lighthouse, WAVE e leitores de tela seguem sem execução.
- Sem commit, push ou publicação.
