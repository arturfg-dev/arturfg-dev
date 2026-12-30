# Plano de implementação e aceite

Status: planejamento aprovado pelo titular. Fases 1–4 implementadas e validadas localmente; fase 5 com checks automatizados concluídos e revisão por leitor de tela pendente; fase 6 com DNS/proxy/TLS/WAF configurados; validação do deploy remoto ainda pendente. As validações e limitações estão em [QUALITY.md](QUALITY.md).

## Fase 0 — Descoberta e planejamento

Entregas: inspeção do estado do repositório; leitura integral do currículo e briefing; inventário de competências, experiências e assets; pesquisa técnica oficial; requisitos, arquitetura, design system, modelo de conteúdo, implantação, inventário de assets e README inicial.

Aceite:

- Sete documentos em `docs/` com links consistentes e estado explícito.
- Cronologia TCS/Itaú e demais lacunas identificadas, sem datas fabricadas.
- Fotografia disponível e suas necessidades de recorte/otimização registradas.
- Stack avaliada com alternativas, escopo estático e orçamento de dependências.
- Fases seguintes, testes e responsabilidades manuais definidos.
- Nenhuma funcionalidade, dependência, workflow ou publicação iniciada antes da aprovação.

Validação desta fase: inspeção de diffs, integridade dos links Markdown locais e confirmação de que os originais privados continuam ignorados e não rastreados. Não executar ou relatar Lighthouse/testes de aplicação inexistente.

## Fase 1 — Fundação técnica e conteúdo

Entregas: Astro estático, TypeScript estrito, Tailwind via Vite, suporte MDX, Node/npm fixados, lockfile, scripts de qualidade, coleções e validação editorial. Migrar somente informação pública revisada do currículo; produzir pares PT-BR/EN. Criar organizações, identidade e ordenação compartilhada.

Aceite:

- `npm ci` funciona a partir de checkout limpo sem `.ignore/`.
- Validação rejeita conteúdo inválido, referência ausente, tradução faltante e datas inconsistentes; testes cobrem os invariantes relevantes.
- Itaú aparece primeiro mesmo sem data; TCS não recebe término inventado; competências se limitam às fontes.
- Adicionar registro por Markdown não exige editar componente.
- Lint, formatação, type checking e build inicial passam; não há dependência de backend.

## Fase 2 — Base visual e navegação

Entregas: tokens, tipografia local, layouts, header/footer, hero real com foto otimizada, navegação responsiva e controles de tema/idioma. Preparar assets liberados e registrar derivados.

Aceite:

- Revisão visual por screenshots em 375, 768 e 1440 px, nos dois temas; inspeção adicional a 320 px sem overflow.
- Nome, resumo e CTAs possuem hierarquia clara; foto sem distorção e sem alteração de traços.
- Teclado acessa toda a navegação; menu, foco e tema são previsíveis; preferência persiste mesmo após recarregar.
- Tema do sistema e conteúdo básico funcionam sem storage/JS; ausência de flash verificada em navegador.
- Retrato sem metadados privados, dimensões explícitas, variantes responsivas e prioridade de carregamento correta.

Validar esta composição em página real antes de expandir o padrão para todas as seções. A revisão visual e eventuais refinamentos dentro do plano não exigem reabrir aprovação de arquitetura.

## Fase 3 — Experiência editorial completa

Entregas: Sobre, timeline, competências, formação, certificações, contato; projetos condicionais; traduções finais; microinterações e indicador de seção.

Aceite:

- Toda informação vem das coleções; alterações não exigem editar a interface.
- `/pt-br/` e `/en/` completas, seletor preserva destino equivalente e âncora quando possível.
- Projetos vazios não geram menu, card fictício ou seção de preenchimento.
- `prefers-reduced-motion` elimina movimento; conteúdo continua visível com JS desativado.
- Assets sem condições estabelecidas são omitidos com identificação textual adequada.
- Perfis externos correspondem aos links fornecidos; nenhum telefone pessoal, topologia interna ou detalhe confidencial é publicado.

## Fase 4 — Currículo e descoberta

Entregas: páginas lineares de currículo, impressão, geração automatizada de PDFs, metadata, canonical/hreflang, sitemap/robots, JSON-LD, favicon e OG por idioma.

Aceite:

- Alterar uma experiência atualiza home, currículo HTML e PDF sem reedição de dados.
- Ambos os PDFs existem e abrem; texto extraído preserva nome, acentos, cargos, datas conhecidas e links; ordem linear, sem cortes visuais.
- CTA de PDF no idioma correto; nenhum link de download fica sem artefato.
- Titles/descriptions distintos, hreflang recíproco, canonical de produção e OG com URL absoluta resolvível.
- Sitemap só inclui páginas indexáveis; JSON-LD válido sem informações inferidas ou privadas.

## Fase 5 — Qualidade e entrega contínua

Entregas: testes de invariantes, smoke E2E, axe, verificador de links/artefatos, Lighthouse, workflow com checks em PR e deploy de `main`, README operacional completo.

Aceite:

- Pipeline local completo passa: instalação por lockfile, conteúdo, formatação/lint, tipos, testes, build, PDFs, artefatos e navegação.
- PR não executa publicação; deploy depende de todos os checks e só publica `dist/` validado.
- Permissões de escrita limitadas ao job de deploy, Actions fixadas por SHA, sem PAT ou segredo estático.
- Sem erros de console ou requisições locais quebradas nas rotas testadas; verificador confere fragmentos, assets e links de download.
- axe sem violações sérias/críticas; revisão manual de teclado, foco, contraste, zoom e movimento reduzido. Teste de leitor de tela documentado com ferramenta/ambiente usados.
- Lighthouse mobile e desktop: três execuções por home localizada, mediana por categoria ≥96. Registrar versão, ambiente, scores e relatórios; repetir depois de correções relevantes. Não mascarar falha com média entre idiomas/categorias.
- Orçamentos de JS/CSS/fontes/imagens aferidos; relatório explica desvios e resolução. Se meta não for tecnicamente alcançada, reportar limitação e obter decisão explícita sobre exceção antes do lançamento.
- Inspeção do artefato confirma ausência de `.ignore/`, originais, drafts, metadados pessoais e credenciais.

Os testes devem proteger comportamento real: ordenação de datas desconhecidas, paridade de idiomas, exclusão de drafts, navegação, tema e downloads. Evitar snapshots extensos de markup ou testes que apenas reproduzem as mesmas constantes da implementação.

## Fase 6 — Publicação e verificação do domínio

Entregas: execução do fluxo autorizado de entrega; aplicação das configurações manuais pelo administrador; validação externa do site após DNS/HTTPS.

Aceite:

- GitHub Pages usa o ambiente e domínio corretos; propriedade verificada por TXT.
- Apex e `www` resolvem; HTTPS válido; `www` redireciona para o domínio principal sem loop ou conteúdo misto.
- Todas as rotas e assets funcionam em `https://arturfg.dev`, incluindo entrada direta no idioma inglês, 404 e PDFs.
- Publicação é rastreável ao commit e aos checks; procedimento de rollback documentado e aplicável.
- README reflete comandos e versões reais; pendências abertas explicitadas. Se não houver acesso administrativo, entregar pronto para implantação com checklist e indicar que disponibilidade pública permanece não verificada.

## Matriz de validação

| Verificação                  | Método previsto                                                              | Momento                                                     |
| ---------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Conteúdo e traduções         | Schemas + regras entre coleções + revisão editorial humana                   | Fase 1 e cada mudança de conteúdo                           |
| Ordenação e links por idioma | Testes unitários de utilitários com casos conhecidos/ausentes                | Fase 1                                                      |
| Layout/tema/reflow           | Screenshots e navegação em navegador                                         | Fases 2–3                                                   |
| Acessibilidade               | axe + teclado/zoom/leitor de tela                                            | Fases 2–5                                                   |
| PDF                          | Extração textual + inspeção visual A4 nos dois idiomas                       | Fase 4 e alterações que afetem paginação                    |
| Links internos e privacidade | Varredura do artefato e checagem de referências                              | Fases 4–5 e CI                                              |
| Links externos               | Checagem moderada e revisão; registrar bloqueios por autenticação/rate limit | Pré-lançamento; falha de ferramenta não prova link quebrado |
| Performance/SEO              | Lighthouse de produção local, mobile/desktop                                 | Fase 5; smoke externo na fase 6                             |
| DNS e HTTPS                  | `dig`, `curl` e navegador no domínio real                                    | Fase 6                                                      |

## Estado de execução

| Fase | Estado                                                                                                |
| ---- | ----------------------------------------------------------------------------------------------------- |
| 0    | Aprovada pelo titular                                                                                 |
| 1–4  | Implementadas e validadas localmente                                                                  |
| 5    | Automação e checks locais concluídos; leitor de tela pendente; execução remota acompanhada no Actions |
| 6    | Cloudflare configurada e validada; conteúdo aguarda deploy GitHub                                     |

Qualquer mudança de escopo que introduza backend, fornecedor pago, conteúdo inventado ou dependência substancial requer justificativa prévia. Não adicionar funcionalidades desse tipo para contornar limites de hospedagem estática.
