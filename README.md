# arturfg.dev

Website profissional de **Artur Guimarães**, Engenheiro de Dados no Itaú Unibanco. Conteúdo em português e inglês, temas claro/escuro, currículo em PDF e publicação estática preparada para GitHub Pages.

Implementação concluída e validada localmente. O Pages existente usa Actions e já tem `arturfg.dev` associado; a Cloudflare já está configurada com DNS, proxy, HTTPS e bloqueio geográfico gratuito; a publicação do conteúdo aguarda o deploy do GitHub. Estado e evidências em [QUALITY.md](docs/QUALITY.md); configuração em [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Stack e decisões

- Astro 7.5.5 em SSG e componentes `.astro`, sem backend ou framework hidratado.
- TypeScript 6.0.3 estrito; Tailwind CSS 4.3.5 via Vite e tokens CSS para o design autoral.
- Markdown/MDX com Content Collections e schemas Zod; 38 entradas de conteúdo, incluindo organizações, nos dois idiomas.
- Manrope local sob OFL, foto fornecida pelo titular e derivados responsivos AVIF/WebP sem EXIF/XMP.
- JavaScript nativo pequeno para tema, menu, idioma e melhorias de navegação. Conteúdo legível sem JS.
- Playwright, axe, Lighthouse e ferramentas PDF apenas em desenvolvimento/CI.
- Node 24.24.0, npm 11.21.3 e `package-lock.json`; instalação por `npm ci`.

Astro foi escolhido pelo HTML estático, pelo conteúdo tipado e pela pequena carga no cliente. Não há necessidade de SPA, servidor, CMS externo, analytics ou infraestrutura paga. A licença e procedência dos recursos estão em [ASSETS.md](docs/ASSETS.md). A timeline utiliza os quatro logotipos corporativos fornecidos pelo titular, associados pelos arquivos de organizações. Logo da Fatec e badges ainda não fornecidos permanecem com identificação textual.

## Pré-requisitos e instalação

Ambiente suportado: Linux ou macOS; no Windows, utilizar WSL2. Instalar Node conforme `.nvmrc` e npm conforme `packageManager`. O build completo precisa de Chromium e das ferramentas `pdftotext`/`pdfinfo` do Poppler.

```sh
nvm install
nvm use
npm install --global npm@11.21.3
npm ci
npx playwright install chromium
```

No Ubuntu/Debian, instalar os utilitários PDF:

```sh
sudo apt-get install poppler-utils
npx playwright install-deps chromium
```

No macOS, Poppler pode ser instalado com `brew install poppler`. Chromium é gerenciado pelo Playwright, não depende de um Chrome instalado pelo usuário. O CI executa a instalação das dependências de sistema automaticamente.

## Desenvolvimento local

```sh
npm run dev
```

Abrir `http://localhost:4321/pt-br/` ou `http://localhost:4321/en/`. Os cartões sociais são gerados antes do dev. Para testar downloads, produzir o build completo: PDFs são gerados em `dist/`, não na pasta de conteúdo ou em `public/`.

```sh
npm run build
npm run preview
```

O preview serve o build no endereço indicado pelo terminal (porta padrão 4321, ou a próxima livre). Para navegação com PDFs, usar o preview. O servidor estático de testes pode ser iniciado separadamente com `node scripts/serve.mjs --port 4173`.

## Comandos

| Comando                           | Finalidade                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| `npm ci`                          | Instalação reproduzível pelo lockfile                                                    |
| `npm run dev`                     | Desenvolvimento com HMR                                                                  |
| `npm run content:check`           | Schemas, traduções, instituições, cronologia e referências de assets                     |
| `npm run format` / `format:check` | Formatação e verificação com Prettier                                                    |
| `npm run lint`                    | ESLint para Astro, TypeScript e scripts                                                  |
| `npm run check`                   | `astro check` e TypeScript sem emissão                                                   |
| `npm test`                        | Testes dos invariantes e utilitários                                                     |
| `npm run build:site`              | Valida conteúdo, gera OG e produz HTML/estilos/imagens                                   |
| `npm run pdf`                     | Gera PDFs a partir do site já construído e valida texto/paginação                        |
| `npm run build`                   | Build completo, PDFs e verificação de artefatos                                          |
| `npm run preview`                 | Preview do build                                                                         |
| `npm run test:e2e`                | Testes desktop/mobile, temas, teclado, sem JS, axe e downloads                           |
| `npm run artifacts:check`         | Links internos, fragmentos, downloads, imagens, privacidade e orçamentos                 |
| `npm run links:external`          | Verificação opcional de links externos; distingue bloqueio de acesso de link inexistente |
| `npm run audit:lighthouse`        | Três medições mobile/desktop por idioma; gate de mediana ≥96 em cada categoria           |
| `npm run validate`                | Formatação, lint, tipos, testes, build completo e E2E                                    |

O Lighthouse é separado de `validate` para permitir uma rodada rápida local; é obrigatório no CI antes da publicação. Relatórios ficam em `reports/`, `playwright-report/` e `test-results/`, ignorados pelo Git e excluídos da publicação. A pasta `.ignore/` nunca é necessária para instalar, construir ou publicar.

## Estrutura

```text
.github/                 # workflow e atualizações de dependências
public/                  # favicon, robots e OG gerado
scripts/                 # validação, servidor local, PDF e Lighthouse
src/
  assets/                # foto derivada e fonte local
  components/            # header, hero, timeline, ícones e rodapé
  content/               # profile, experience, education, certifications,
                         # skills, projects e organizations
  content.config.ts      # loaders e schemas por coleção
  i18n/                  # rótulos da interface e mapeamento de rotas
  layouts/               # HTML/SEO e currículo linear
  pages/                 # páginas localizadas, entrada e 404
  styles/                # tokens, responsividade e movimento
  utils/                 # schemas, consultas, datas e regras editoriais
tests/                   # invariantes e testes de navegador
docs/                    # decisões, operação, assets e qualidade
```

As rotas principais são `/pt-br/` e `/en/`. Currículos HTML: `/pt-br/curriculo/` e `/en/resume/`. PDFs: `/downloads/artur-guimaraes-pt-br.pdf` e `/downloads/artur-guimaraes-en.pdf`. Projetos vazios não produzem seção, link de menu ou conteúdo fictício. Astro pode emitir aviso de coleção de projetos vazia; isso é esperado no estado inicial.

## Atualizar conteúdo e idiomas

1. Localizar a coleção em `src/content/` e editar o arquivo em `pt-br/`.
2. Atualizar a versão `en/` com o mesmo `key`, mantendo datas, status, tecnologias e URLs coerentes.
3. Executar `npm run content:check` e `npm run check`.
4. Revisar as duas páginas e seus currículos em preview; executar `npm run validate` antes de integrar.

O perfil controla nome, resumo, apresentação, localização de atuação, foto, idiomas, SEO e contatos. Não há telefone publicado. `contactEmail` é opcional: incluir apenas um endereço que o titular queira tornar público. Não guardar dados privados em drafts; o repositório é público.

### Experiências e instituições

Duplicar uma entrada existente em cada idioma e manter um `key` novo compartilhado. Datas são strings de mês, como `start: '2026-11'`; `status` é `current`, `past` ou `unconfirmed`. Vínculo `past` precisa de término e `current` não admite término. A ordenação coloca o vínculo atual primeiro e depois datas decrescentes. A cronologia confirmada é TCS de janeiro a outubro de 2026 e Itaú desde novembro de 2026.

`organization` referencia o `key` de `src/content/organizations/`. Para uma empresa nova, adicionar o registro compartilhado com nome oficial, nome curto e tipo. Logo é opcional: primeiro registrar procedência e condições em `docs/ASSETS.md`, incluir apenas o derivado otimizado em `src/assets/images/companies/` e preencher `logo` com `/src/assets/...`. Nada precisa ser hardcoded no componente.

Atividades e tecnologias ficam no frontmatter. `resumeHighlights` é opcional para a redação mais concisa do mesmo fato no PDF; o padrão reutiliza `highlights`. Não publicar detalhes internos de empregadores.

### Formação, competências e credenciais

- Formação: `organization`, `degree` e datas/situação somente quando conhecidas.
- Competências: categorias com `title`, `order`, `items` e `code` de ícone. Sem pontuação arbitrária ou tecnologias inferidas pelo uso no website.
- Credenciais: `name`, `issuer`, `kind`, `credentialUrl` e `verificationStatus`. Tipo `certification` ou `course-credential`; `issued`/`expires` opcionais, em mês ou data ISO completa conhecida. Não inferir validade. Badge opcional exige procedência e alt contextual.

### Adicionar projetos

Criar o par de arquivos em `src/content/projects/pt-br/` e `en/`, com o mesmo `key`. Campos obrigatórios: `name`, `summary`, `problem`, `approach`, `stack` e ao menos `repository` ou `demo` público. Podem conter corpo Markdown/MDX, imagem local com `imageAlt`, data e ordem. `draft: true` exclui o registro de todas as projeções públicas. A coleção já está registrada; nenhum componente precisa ser alterado. Há exemplo em [CONTENT_MODEL.md](docs/CONTENT_MODEL.md).

## Currículo e impressão

`npm run build` gera as páginas de currículo a partir das mesmas coleções, inicia um servidor em loopback, imprime com Chromium e encerra os processos. Os PDFs atuais têm uma página A4 por idioma, texto selecionável e links, sem fotografia, colunas ou decoração. O gerador valida a presença de informações essenciais, caracteres e limite de duas páginas. Revisar visualmente após alterações extensas: leitura linear facilita ATS, mas não garante compatibilidade com todo sistema de recrutamento.

OG também deriva do perfil e é gerado no build; arquivos `public/og-*.png` são ignorados no Git para evitar versões desatualizadas. O restante dos arquivos originais privados nunca é copiado para o website.

## Qualidade

Resultados e limitações em [QUALITY.md](docs/QUALITY.md). Lighthouse local é evidência de laboratório, não Core Web Vitals reais nem garantia de WCAG. Revisão com leitor de tela e teste em dispositivos físicos continuam recomendados antes do lançamento definitivo.

Há overrides restritos a dependências do SVGO para versões corrigidas de `css-what` e `domutils`. Não remover nem executar correção forçada que rebaixe Astro sem revisar compatibilidade. Atualizar pacotes/Actions por PR e repetir os checks; Dependabot está configurado mensalmente.

## CI/CD e publicação

O workflow [site.yml](.github/workflows/site.yml) executa instalação por lockfile, validações, build, PDFs, testes de navegador e Lighthouse. PRs não publicam. Push de `main` só publica o artefato `dist/` após todos os checks. Permissões de escrita estão restritas ao deploy, com OIDC e ambiente `github-pages`; Actions fixadas por SHA. A validação roda em `ubuntu-24.04-arm` e o deploy em `ubuntu-slim`, opções padrão gratuitas no repositório público. Validações antigas da mesma ref são canceladas por job, sem interromper um deploy já iniciado.

O projeto usa `site: https://arturfg.dev` e base `/`, sem prefixo do repositório. O arquivo `CNAME` é dispensável no deploy por Actions; o domínio precisa estar configurado no painel do Pages.

O ambiente existente permite a branch `main`. DNS e proxy Cloudflare já apontam apex e `www` para o Pages; HTTPS no edge, Full (strict), TLS mínimo 1.2 e regra WAF RU/VN estão configurados no plano gratuito. A origem ainda depende do primeiro deploy; certificado nativo do Pages e verificação de propriedade da conta devem ser acompanhados. A política declarativa, os testes e o rollback estão em [CLOUDFLARE.md](docs/CLOUDFLARE.md) e [DEPLOYMENT.md](docs/DEPLOYMENT.md). Os registros de e-mail foram preservados.

Hospedagem compatível com o GitHub Pages gratuito para repositório público; renovação do domínio é separada. Nenhum segredo de cloud ou credencial estática é exigido.

## Documentação do produto

| Documento                                               | Finalidade                                       |
| ------------------------------------------------------- | ------------------------------------------------ |
| [PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md) | Requisitos, conteúdo fundamentado e pendências   |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md)                 | Stack, alternativas, fluxos, rotas e decisões    |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)               | Design, temas, tipografia e movimento            |
| [CONTENT_MODEL.md](docs/CONTENT_MODEL.md)               | Schemas, idiomas, relacionamentos e exemplos     |
| [IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md)   | Fases e critérios de aceite                      |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md)                     | Pipeline, DNS, domínio, HTTPS e recuperação      |
| [ASSETS.md](docs/ASSETS.md)                             | Origem, direitos e preparação de recursos        |
| [CLOUDFLARE.md](docs/CLOUDFLARE.md)                     | Configuração gratuita, testes e rollback do edge |
| [QUALITY.md](docs/QUALITY.md)                           | Evidências de validação e limitações conhecidas  |
