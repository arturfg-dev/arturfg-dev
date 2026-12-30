# Modelo de conteúdo

Status: implementado. Schemas em `src/utils/schemas.ts`, registro em `src/content.config.ts` e validação cruzada em `scripts/content-check.ts`.

## Princípios

Uma edição de conteúdo não exige alterar componentes. Markdown contém dados editoriais no frontmatter e texto expandido quando necessário; MDX é opcional para futuros projetos. Astro Content Collections usa loaders `glob` restritos a `src/content/`, com schema e validações cruzadas. Nenhum import, loader ou script do build acessa `.ignore/`.

Datas são strings `YYYY-MM` validadas com mês entre 01 e 12; datas de credenciais podem ser `YYYY-MM-DD` quando conhecidas. Não converter mês em dia fictício nem depender de UTC para apresentação. Utilitários usam locale e precisão informada. Datas desconhecidas são ausentes, não strings “atual”, “N/A” ou estimativas.

## Traduções e identidade

Cada registro traduzível tem `key` estável compartilhada e `locale: pt-br | en`. Diretórios por idioma tornam a manutenção legível. `key + locale` é único; a identidade da coleção inclui o caminho para evitar colisão entre traduções. Instituições ficam em uma coleção compartilhada, com nomes oficiais e assets comuns.

Rótulos da interface residem em dicionários tipados em `src/i18n/`; a trajetória profissional reside exclusivamente nas coleções. Rótulos faltantes falham na checagem de tipos; uma entrada pública sem equivalente traduzido falha na validação editorial. Não usar fallback silencioso em português dentro da página inglesa. O par deve manter datas, status, links, tecnologias, fatos e métricas iguais.

## Coleções propostas

| Coleção          | Campos principais                                                                                                                                                                            | Regras                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `profile`        | `key`, `locale`, `name`, `headline`, `summary`, `about`, `locationLabel`, `github`, `linkedin`, `contactEmail?`, `photo`, `photoAlt`, `languages[]`, `seoTitle`, `seoDescription`            | Um perfil por locale; email opcional e explicitamente destinado à publicação                                          |
| `organizations`  | `key`, `name`, `kind`, `website?`, `logo?`, `assetRecord?`                                                                                                                                   | `kind`: company, education ou issuer; logo opcional e sempre associado ao inventário de assets                        |
| `experience`     | `key`, `locale`, `organization`, `role`, `start?`, `end?`, `status`, `location?`, `workModel?`, `employmentType?`, `summary`, `highlights[]`, `technologies[]`, `resumeHighlights?`, `draft` | Referência de organização obrigatória; status `current`, `past` ou `unconfirmed`; não inferir atual por `end` ausente |
| `education`      | `key`, `locale`, `organization`, `degree`, `start?`, `end?`, `completionStatus?`, `summary?`, `draft`                                                                                        | Não preencher conclusão por dedução do nome do curso                                                                  |
| `certifications` | `key`, `locale`, `name`, `issuer`, `kind`, `issued?`, `expires?`, `credentialUrl`, `badge?`, `assetRecord?`, `verificationStatus`, `draft`                                                   | `kind`: certification ou course-credential; URL fornecida não equivale a verificação independente                     |
| `skills`         | `key`, `locale`, `title`, `order`, `items[]`, `draft`                                                                                                                                        | Itens com nome e eventual descrição; ordem explícita por categoria, sem score                                         |
| `projects`       | `key`, `locale`, `name`, `summary`, `problem`, `approach`, `stack[]`, `date?`, `repository?`, `demo?`, `image?`, `imageAlt?`, `order?`, `draft`                                              | Links opcionais, mas pelo menos um recurso público verificável para publicação; sem conteúdo confidencial             |

`resumeHighlights` só existe quando a concisão exige uma versão curta das atividades; é opcional e deve conservar o mesmo fato, não criar outro resultado. A regra padrão reutiliza `highlights`. Perfil, datas e habilidades não são duplicados para o PDF.

## Exemplo de experiência conhecida

Exemplo documental, sem criar ainda arquivo de aplicação:

```yaml
---
key: itau-data-engineer
locale: pt-br
organization: itau
role: Engenheiro de Dados Pleno
start: '2026-11'
status: current
location: São Paulo, Brasil
workModel: hybrid
employmentType: full-time
summary: Desenvolvimento e evolução de soluções de dados em ambiente AWS.
highlights:
  - Desenvolvimento e manutenção de soluções com AWS Glue, AWS Step Functions e AWS Lambda.
  - Democratização de dados em ambiente Data Mesh.
  - Infraestrutura como código com Terraform e automação com GitHub Actions.
  - Uso de Devin, Claude e GitHub Copilot para apoiar o desenvolvimento de software.
technologies:
  - AWS Glue
  - AWS Step Functions
  - AWS Lambda
  - Terraform
  - GitHub Actions
  - Devin
  - Claude
  - GitHub Copilot
draft: false
---
```

A cronologia foi confirmada pelo titular após a aprovação: Itaú desde novembro de 2026 (`status: current`); TCS de janeiro a outubro de 2026 (`status: past`). Campos opcionais continuam suportando datas desconhecidas sem inferência. As entradas reais usam `key: itau` e `key: tcs`; o exemplo ilustra o mesmo contrato.

## Ordenação e relacionamentos

1. Filtrar locale e `draft: false` antes de gerar home, currículo, SEO e rotas.
2. Experiência `current` aparece primeiro, mesmo sem início conhecido; inicialmente somente Itaú.
3. Demais experiências são ordenadas por início decrescente; início ausente vai ao fim. Desempate por `key`, sem ordenação manual nos componentes.
4. Formação por data conhecida decrescente; sem datas, ordem determinística por `key`. Credenciais por emissão decrescente; ausentes ao fim e por nome.
5. Skills por `order` e `key`; projetos por `order`, data e `key`, com regra única compartilhada.
6. Experiência, formação e credencial apontam para organizações; o componente resolve o nome/logo pela referência. Ausência de logo não afeta o dado textual.
7. Coleção `projects` pode ficar vazia sem erro. Não criar exemplo dentro de `src/content/` para preencher o esquema; exemplos de manutenção ficam em documentação.

## Validações obrigatórias

- Campos obrigatórios, enumerações e tipos; limites editoriais de resumo e SEO documentados no schema.
- URLs externas HTTP(S) válidas; HTTPS preferido; `mailto` só pelo campo de email, nunca aceitar `javascript:` ou HTML arbitrário.
- Par de traduções, unicidade, organizações existentes, imagens resolvíveis e alt obrigatório para imagens informativas.
- `end >= start` quando ambas conhecidas; `current` não admite `end`; `past` sem `end` requer resolver pendência ou status `unconfirmed`.
- No máximo um vínculo marcado como atual neste produto; sobreposição de períodos históricos conhecida gera revisão, não correção inventada.
- Estado desconhecido de credencial não renderiza “válida”/“expirada”. `expires` não pode anteceder `issued` quando ambas existem.
- Assets públicos somente se liberados em `ASSETS.md`; referências a `.ignore/`, caminhos externos ou arquivos originais privados falham na validação.
- Conteúdo `draft` é excluído inclusive de JSON-LD, PDFs, sitemap e páginas de detalhe. Não manter dados sensíveis em drafts versionados.

Zod valida formatos e contratos; script de validação editorial cobre relações entre coleções, idiomas e assets. Não alegar que schema verifica veracidade, tradução natural ou confidencialidade: essas partes exigem revisão humana.

## Fluxo de atualização

1. Editar a entrada em português e sua correspondente inglesa, mantendo `key`.
2. Adicionar organização/asset apenas se necessário, com procedência e autorização documentadas.
3. Executar validação de conteúdo e checagem de tipos; revisar preview e currículo de ambos os idiomas.
4. Executar build completo com PDFs e testes antes de merge.
5. Atualizações de experiência não exigem modificar componentes, navegação ou gerador de currículo.

Os comandos concretos estão documentados no README: `npm run content:check`, `npm run check`, `npm run build` e `npm run test:e2e`. Dados pendentes continuam identificados como tal até confirmação, sem completar automaticamente por pesquisa de terceiros.

Referência técnica: [Content Collections e schemas do Astro](https://docs.astro.build/en/guides/content-collections/).

## Exemplo para um futuro projeto

Modelo apenas documental; substituir os campos por um projeto real e criar a tradução antes de publicar. Não adicionar este exemplo ao site como conteúdo de demonstração.

```yaml
---
key: nome-do-projeto
locale: pt-br
draft: true
name: Título real do projeto
summary: Descrição pública do projeto.
problem: Problema real abordado.
approach: Abordagem implementada.
stack:
  - Tecnologia efetivamente utilizada
---
```

Para publicar, acrescentar `repository` ou `demo` com URL HTTPS real e alterar `draft` para `false` no par de idiomas. Nenhum projeto é inferido de trabalhos internos.
