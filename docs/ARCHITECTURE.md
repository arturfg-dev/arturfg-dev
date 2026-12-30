# Arquitetura proposta

Status: arquitetura aprovada e implementada. Versões exatas estão em `package.json` e `package-lock.json`; Node 24.24.0 e npm 11.21.3.

## Escolha de stack

| Escolha                           | Justificativa                                                                 | Custo e controle                                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Astro em modo estático            | HTML pronto para indexação, componentes reutilizáveis e conteúdo local tipado | Nenhum adaptador de servidor, SSR, função remota ou hidratação de framework                               |
| TypeScript estrito                | Contratos de conteúdo, idiomas, links e utilitários                           | `astro check` e `tsc --noEmit` conforme escopo dos scripts; falhas bloqueiam CI                           |
| Tailwind CSS 4 via plugin Vite    | Utilitários responsivos e tokens sem runtime no navegador                     | CSS próprio para identidade e estados; evitar biblioteca de componentes genéricos                         |
| Markdown e suporte a MDX          | Edição simples de currículo; MDX reservado a casos técnicos futuros           | Conteúdo inicial em `.md`; componentes MDX devem funcionar no servidor e vir de autores confiáveis        |
| Content Collections + schemas Zod | Validação no build, referências e inferência de tipos                         | Carregamento local explícito; não varrer o repositório inteiro                                            |
| npm e Node LTS                    | Lockfile único e ferramentas já disponíveis                                   | `.nvmrc` com patch exato compatível da linha 24 LTS; `engines`, `packageManager` e CI coerentes; `npm ci` |
| CSS e scripts nativos             | Tema, navegação, reveal e indicador de seção com pouco JS                     | Sem React, Vue, GSAP ou Framer Motion no escopo inicial                                                   |
| Playwright no desenvolvimento     | Testes reais, axe e impressão para PDF com o mesmo Chromium                   | Dependência de build/teste, nunca bundle do cliente                                                       |
| GitHub Actions + Pages            | Hospedagem estática e deploy sem segredo permanente                           | Permissões por job, ambiente `github-pages` e publicação de `dist/`                                       |

A documentação atual recomenda o plugin Vite para Tailwind 4; não adotar a antiga integração `@astrojs/tailwind` para esta configuração. [Estilos no Astro](https://docs.astro.build/en/guides/styling/).

Astro oferece loaders locais e schemas para coleções no build, adequados ao conteúdo deste projeto. [Content Collections](https://docs.astro.build/en/guides/content-collections/).

### Alternativas consideradas

- **HTML/CSS manual:** menor ferramenta inicial, mas aumenta repetição em idiomas, metadados e currículo. Não traz ganho de manutenção aqui.
- **Eleventy:** excelente SSG leve; Astro oferece contratos tipados e integração de imagens mais diretos para a preferência apresentada. Não há benefício concreto em trocar.
- **Next.js com export estático ou SPA React:** possível, mas acrescenta conceitos e/ou JS sem necessidade para conteúdo editorial. Não resolve um requisito ausente em Astro.
- **CSS puro:** viável; Tailwind será mantido pela preferência do projeto, com CSS variables e componentes para evitar inconsistência. Sem dependência de design system externo.
- **CMS:** não necessário; arquivos versionados e pull requests cobrem atualização e revisão sem conta ou serviço adicional.

## Fluxo de dados

```mermaid
flowchart LR
  M[Markdown PT-BR e EN] --> V[Schemas e validações editoriais]
  A[Assets locais preparados] --> V
  V --> D[Seleção e ordenação tipadas]
  D --> W[Páginas Astro e SEO]
  D --> R[Layout de currículo]
  W --> B[Build estático]
  R --> B
  B --> P[Chromium: PDFs por idioma]
  P --> C[Validação de dist e testes]
  C --> G[Artefato GitHub Pages]
```

O runtime do website é apenas HTML, CSS, imagens e scripts pequenos. Playwright, gerador de PDFs, schemas e ferramentas de auditoria executam localmente ou no runner.

## Organização prevista

```text
.github/workflows/                 # checks e deploy, após aprovação
docs/                              # decisões e procedimentos
public/                            # robots, favicon, OG e arquivos sem processamento
scripts/                           # PDF, validação editorial e de artefatos
src/
  assets/
    images/{profile,companies,education,certifications,projects}/
    icons/
    illustrations/
    fonts/
  components/                      # Hero, Header, Timeline, SkillGroup etc.
  content/
    profile/{pt-br,en}/
    experience/{pt-br,en}/
    education/{pt-br,en}/
    certifications/{pt-br,en}/
    skills/{pt-br,en}/
    projects/{pt-br,en}/
    organizations/                 # instituições e associação de imagens
  content.config.ts
  i18n/                            # rótulos da interface e contratos de locale
  layouts/                         # SiteLayout e ResumeLayout
  pages/                           # home, [lang], currículo e 404
  styles/                          # tokens, estilos globais e impressão
  utils/                           # conteúdo, datas, URLs e SEO
tests/                             # invariantes e fluxos de navegação
```

`public/` é publicado integralmente: não receberá originais privados, fontes editoriais, relatórios ou cópias da árvore `.ignore/`. Usar imports de `src/assets` para otimização de fotos; somente derivados revisados serão adicionados ao repositório.

## Rotas e idiomas

| Rota                                   | Função                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `/`                                    | Entrada mínima com destino padrão `/pt-br/`, link HTML e redirecionamento estático; não duplicar toda a home |
| `/pt-br/`                              | Apresentação e seções em português                                                                           |
| `/en/`                                 | Apresentação e seções em inglês                                                                              |
| `/pt-br/curriculo/`                    | Currículo HTML com impressão em português                                                                    |
| `/en/resume/`                          | Currículo HTML com impressão em inglês                                                                       |
| `/downloads/artur-guimaraes-pt-br.pdf` | PDF gerado no pipeline                                                                                       |
| `/downloads/artur-guimaraes-en.pdf`    | PDF gerado no pipeline                                                                                       |
| `/404.html`                            | Erro estático com acesso às duas línguas                                                                     |

Usar `getStaticPaths` para rotas dinâmicas e saída em diretórios com barra final. `site: 'https://arturfg.dev'`, base `/`. Não adicionar `/arturfg-dev/` ao caminho em produção com domínio próprio. Mapeamento central conecta home/currículo equivalentes entre idiomas; âncoras de seção estáveis nos dois idiomas. Não redirecionar visitantes por geolocalização ou idioma detectado. A raiz terá canonical do destino; `x-default` apontará para o idioma padrão. Currículos HTML terão `noindex,follow` e ficarão fora do sitemap para priorizar as páginas de apresentação.

## Currículo e PDF

O frontmatter contém resumo, atividades e competências reutilizáveis. O PDF será uma projeção editorial concisa do mesmo modelo, não uma captura da home decorada.

1. Build gera home e páginas de currículo usando as mesmas consultas e seleção de conteúdo público.
2. Script inicia servidor estático restrito a loopback para servir `dist/`, com porta disponível e espera de prontidão.
3. Chromium versionado pelo Playwright visita cada currículo, aguarda fontes e gera A4 com texto e links, fundos desativados, margens consistentes e `lang` correto.
4. PDFs são gravados em `dist/downloads/`, com nome determinístico; navegador e servidor são encerrados mesmo em erro. Repetir a geração substitui os arquivos.
5. Validação extrai texto, confere acentos, nome, seções, cargos e ausência de dados privados; revisão visual verifica cortes e ordem de leitura.

Limite: duas páginas por idioma; a composição atual cabe em uma página A4 por idioma, sem remover experiências. Sem colunas, tabelas de layout, barras, fotografia ou logos no currículo. Fontes locais, texto selecionável, links explícitos. Compatibilidade ATS é uma meta de leitura linear validada por extração, não certificação de interoperabilidade com todos os sistemas.

## Imagens e carregamento

- Foto fornecida, sem geração de retrato nem mudança facial. Enquadramento pelo contêiner; derivados WebP/AVIF sem metadados e versões responsivas com `sizes`.
- Hero com `loading="eager"`, prioridade alta e dimensões intrínsecas. Demais imagens lazy quando fora da dobra.
- Logos via coleção de organizações e referências no conteúdo. Preservar cores/proporções; placa clara quando necessário no dark mode, sem filtros que alterem marcas.
- Sem hotlinking. Falta de direito de uso resulta em identificação textual. SVGs locais serão revisados para scripts, referências externas e metadados antes da inclusão.
- Favicon e imagem social próprios, criados a partir de nome/iniciais e grafismo original. OG raster de 1200 × 630, localizada por idioma, sem logotipos de terceiros.

## SEO e segurança estática

SiteLayout concentra title/description localizados, URLs absolutas, Open Graph, Twitter summary_large_image, `lang` e hreflang recíproco. Sitemap lista apenas rotas públicas indexáveis. JSON-LD `Person`, `WebSite` e `ProfilePage` usa nome, título, URL e `sameAs`; sem endereço pessoal, datas de vínculos incertas ou status de credencial não confirmado.

Sem API, armazenamento de usuário ou segredos. Links externos de saída têm protocolo validado e, quando abrem nova aba, `rel="noopener noreferrer"`. Scripts de tema tratam falhas de storage e respeitam tema do sistema. Apenas preferência de tema é persistida.

GitHub Pages não oferece controle geral de cabeçalhos HTTP por arquivo de configuração da aplicação. Não criar `_headers` supondo que será aplicado. Avaliar CSP por meta compatível com scripts locais/inline e JSON-LD; se adotada, validar no build. Não prometer HSTS ou cabeçalhos customizados pelo site. Não introduzir CDN paga para resolver isso.

## Dependências e evidências

Releases compatíveis fixados: Astro 7.5.5, TypeScript 6.0.3, Tailwind 4.3.5 e MDX 8.2.1. Lockfile e licença da fonte foram registrados. Node 24 permanece LTS na consulta realizada, sem necessidade de migrar o ambiente apenas por haver versão posterior. [Ciclo oficial do Node](https://nodejs.org/en/about/previous-releases).

No CI: ESLint com suporte Astro/TypeScript, formatação, checagem Astro, testes nativos de utilitários, Playwright com axe e auditoria Lighthouse. Ferramentas são dependências de desenvolvimento. A estrutura de checks está descrita em [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) e [DEPLOYMENT.md](DEPLOYMENT.md). Ferramentas instaladas e executadas; resultados e limitações em `QUALITY.md`.

## Ajustes de dependências

O plugin Astro atual exige ESLint 10, por isso a implementação usa ESLint 10.17.0. Auditoria identificou versões transitivas vulneráveis de `css-what` e `domutils` na cadeia de SVGO; overrides restritos ao SVGO fixam 8.1.0 e 4.1.2. A compatibilidade foi verificada por build, type checking e testes de navegador. Não usar `npm audit fix --force` para trocar a versão principal do Astro. Rever os overrides quando o upstream incorporar as correções. O parser de verificação de artefatos usa diretamente `parse5@8.1.1`, sem Cheerio.

A coleção de projetos vazia é intencional. Astro emite aviso de coleção sem entradas; isso não cria conteúdo fictício ou página vazia, e novos arquivos são descobertos automaticamente.
