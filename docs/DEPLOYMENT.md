# CI/CD, GitHub Pages e domínio

Status: workflow implementado e Cloudflare configurada pela CLI em 30/12/2026, com autorização do titular. DNS, proxy, TLS estrito e regras gratuitas ativos; publicação do conteúdo ainda depende do primeiro deploy no GitHub. Detalhes em [CLOUDFLARE.md](CLOUDFLARE.md).

## Premissas

Repositório observado: `arturfg-dev/arturfg-dev`, branch `main`. Consulta via API confirmou visibilidade pública e acesso administrativo pela sessão disponível. GitHub Free oferece Pages em repositórios públicos; confirmar visibilidade e permissões antes do deploy. [Disponibilidade e limites](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Domínio canônico: `https://arturfg.dev`; `www.arturfg.dev` será redirecionado para o apex. Astro usará site absoluto e base `/`. Não configurar base com nome do repositório quando o site é servido na raiz do domínio personalizado.

## Pipeline implementado

Um workflow em `pull_request` e `push` para `main`, com jobs de validação/build e deploy dependente. Execução manual pode ser adicionada com a mesma restrição de branch. Não usar `pull_request_target` para executar código de contribuições.

| Etapa      | Operação prevista                                                                                                                |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Checkout   | Checkout do commit; `persist-credentials: false`; Actions fixadas em SHA completo                                                |
| Runtime    | Node conforme `.nvmrc`; npm conforme versão registrada; cache npm indexado pelo `package-lock.json`, sem cache de `node_modules` |
| Instalação | `npm ci`; Chromium do Playwright e dependências do sistema para teste/PDF                                                        |
| Qualidade  | Validação de conteúdo, formatação, lint, type checking e testes de invariantes                                                   |
| Produção   | Build Astro estático, geração dos dois PDFs e validação de artefatos                                                             |
| Navegador  | Smoke E2E, axe, console, links internos e downloads contra servidor de `dist/`                                                   |
| Auditoria  | Lighthouse mobile/desktop; relatórios vinculados à execução; gates conforme plano                                                |
| Artefato   | Somente `dist/`, usando `actions/upload-pages-artifact`; sem fontes privadas, relatórios ou pasta do projeto                     |
| Deploy     | `actions/deploy-pages`, apenas em push de `main`, após sucesso integral; ambiente `github-pages`                                 |

Checks de PR não precisam de Pages habilitado: passos que dependem do serviço ficam restritos ao caminho de produção. Não reconstruir em outro job sem verificações: publicar o mesmo `dist/` aprovado. Sem branch `gh-pages`, commit de build ou pacote de deploy com credencial persistente.

### Permissões e concorrência

- Permissão padrão e job de build: `contents: read`; nenhuma escrita em PR.
- Job de deploy: `pages: write` e `id-token: write`; demais acessos apenas se necessários. OIDC do GitHub substitui credenciais estáticas.
- Deploy declara `environment: github-pages` e usa a URL retornada pela action. Ambiente limitado à branch principal; eventuais proteções são configuradas pelo administrador.
- Concorrência do job de validação por workflow/ref, cancelando validações substituídas inclusive em `main`. Deploy tem grupo independente `pages-production`, com `cancel-in-progress: false`: uma validação nova não interrompe publicação já iniciada. Não há lock global de workflow prendendo a versão nova atrás de uma execução antiga em fila.
- PR de fork nunca acessa segredo ou executa job de publicação. Não usar interpolação de título/corpo de PR como comando shell.
- Actions por SHA com comentário da versão revisada; atualizações por PR. SHAs verificados nos repositórios oficiais via `git ls-remote` em 30/12/2026.

O GitHub documenta jobs separados para build e deploy, publicação de artefato e permissões do Pages. [Workflows personalizados](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Configuração manual do GitHub

Responsável: administrador do repositório e titular da conta/domínio. Estes passos não podem ser comprovados apenas por alterações locais.

1. Confirmar que o repositório público e a conta são os destinos corretos. Verificar se já há um site de usuário em outro repositório para não alterar involuntariamente outro domínio.
2. Na conta GitHub, abrir **Settings → Pages**, adicionar `arturfg.dev` aos domínios verificados e criar o TXT exatamente como apresentado pela interface. O nome normalmente segue `_github-pages-challenge-arturfg-dev`; o valor é exclusivo, não um exemplo reutilizável. Aguardar propagação, verificar e preservar o TXT.
3. No repositório, **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Configurar **Custom domain: arturfg.dev**. Fazer a associação antes de apontar DNS de tráfego. Não presumir que a existência de `CNAME` no projeto configura essa opção.
5. Ajustar o ambiente `github-pages` para permitir deploy de `main`. Habilitar Actions necessárias e, se disponível no plano, proteção de branch com os checks obrigatórios reais.
6. Após DNS validado e certificado provisionado, habilitar **Enforce HTTPS**. A emissão/disponibilidade pode exigir espera; não contornar o erro usando conteúdo HTTP.

A documentação recomenda verificar propriedade antes de associar o domínio. Com deploy por Actions, o arquivo `CNAME` não é exigido e é ignorado pelo serviço: a configuração administrativa é a fonte efetiva. Não será criado arquivo apenas para sugerir configuração inexistente. [Domínio personalizado](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Referência de DNS no provedor do domínio

Responsável: titular/provedor DNS. Exportar ou registrar os registros existentes antes de alterar. Preservar MX, TXT de email e serviços alheios ao site.

Referência alternativa com registros A no apex; valores confirmados na documentação oficial na data de consulta. A configuração efetivamente aplicada utiliza CNAME com flattening no apex, conforme `CLOUDFLARE.md`:

| Tipo  | Nome/host                       | Valor                                               |
| ----- | ------------------------------- | --------------------------------------------------- |
| A     | `@`                             | `185.199.108.153`                                   |
| A     | `@`                             | `185.199.109.153`                                   |
| A     | `@`                             | `185.199.110.153`                                   |
| A     | `@`                             | `185.199.111.153`                                   |
| CNAME | `www`                           | `arturfg-dev.github.io`                             |
| TXT   | Nome exato mostrado pelo GitHub | Valor exclusivo de verificação mostrado pelo GitHub |

IPv6 opcional: se adotar AAAA, usar o conjunto completo oficial `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`. Não manter AAAA de outro host em paralelo, pois pode direcionar parte do tráfego ao destino antigo.

Alternativa aos A: ALIAS/ANAME no apex para `arturfg-dev.github.io`, se o provedor suportar. Escolher um caminho, sem conjuntos conflitantes. `www` aponta para o host da conta, sem caminho do repositório, esquema `https://` ou domínio `*.pages.github.io`. Não criar wildcard. TTL depende do provedor; reduzir temporariamente se útil, respeitando sua orientação.

Com apex e `www` configurados corretamente e apex escolhido no Pages, o serviço oferece redirecionamento para o domínio principal. [Registros e redirecionamentos no GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Se houver proxy/CDN no provedor, começar com DNS direto para validar o Pages e o certificado, seguindo as orientações daquele provedor. Caso existam registros CAA restritivos, consultar as instruções atuais de HTTPS do GitHub antes de alterá-los; não remover controles indiscriminadamente.

## Verificação após propagação

Comandos de leitura previstos, ainda não executados:

```sh
dig arturfg.dev A +short
dig arturfg.dev AAAA +short
dig www.arturfg.dev CNAME +short
dig _github-pages-challenge-arturfg-dev.arturfg.dev TXT +short
curl -I https://arturfg.dev/
curl -I https://arturfg.dev/pt-br/
curl -I https://arturfg.dev/en/
curl -I https://www.arturfg.dev/
curl -I http://arturfg.dev/
```

Usar o nome real do desafio apresentado pelo GitHub se diferir do exemplo. Confirmar os valores esperados, certificado válido e redirects sem loop. Verificar também assets, OG, sitemap, robots, favicon, PDFs e entrada direta nas rotas, além da página de erro real. A raiz pode redirecionar por HTML; `curl -I` sozinho não comprova o destino dessa navegação.

`www` deve chegar ao apex via HTTPS e HTTP deve chegar ao HTTPS. Inspecionar ausência de conteúdo misto no navegador e verificar os links canônicos. DNS pode levar tempo para propagar; não declarar site disponível apenas porque o build passou.

## Prevenção de domain takeover e manutenção

- Manter TXT e domínio verificado enquanto o domínio pertencer ao titular. [Verificação oficial](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
- Não usar `*.arturfg.dev` apontado ao Pages nem registros para sites abandonados.
- Ao desativar ou mover o site, coordenar a mudança: remover/atualizar o apontamento DNS e confirmar propagação antes de liberar a associação do domínio/repositório. Não deixar DNS pendente para recurso removido.
- Renovar o domínio; monitorar falhas de deploy e validade HTTPS. Não depender de serviço pago de monitoramento para o funcionamento do projeto.
- GitHub Pages não é servidor próprio: cabeçalhos customizados, redirects arbitrários de servidor e backend não são premissas desta arquitetura.

## Rollback e recuperação

Para erro de conteúdo/código, reverter o commit em PR e executar novamente o pipeline completo; não editar arquivos diretamente no artefato publicado. Em incidente de publicação, pausar novos deploys, identificar a última revisão aprovada e reconstruí-la com lockfile e runtime registrados antes de republicar.

Não reverter DNS para contornar falha de JavaScript ou CSS. Falhas de DNS/certificado devem ser tratadas com o administrador/provedor, preservando verificação de propriedade. Relatórios de CI ficam como artefatos de diagnóstico separados do website.

## Conclusão operacional desta etapa

Pages associado a `arturfg.dev`, com publicação por Actions e branch `main` permitida. A Cloudflare foi configurada pela CLI no plano Free Website (preço zero), com CNAME proxied no apex e em `www`, TLS Full (strict), HTTPS obrigatório no edge e TLS mínimo 1.2. O redirecionamento `www` → apex preserva caminho e query. A regra WAF para RU/VN foi validada por Trace, com exceções de bots verificados e ACME. Registros de e-mail e validação foram preservados.

A origem GitHub ainda retorna 404 enquanto o workflow aguarda execução. Não confundir DNS/TLS funcionais com website já publicado. O certificado nativo do Pages e seu `https_enforced` permanecem pendentes; o acesso público ao edge Cloudflare já apresenta certificado válido e mantém TLS estrito até a origem. Não reduzir para Flexible para contornar erro. Ver [CLOUDFLARE.md](CLOUDFLARE.md) para evidências, limites, custos e rollback.

## Seleção dos runners

O job de validação usa `ubuntu-24.04-arm`, VM Linux ARM64 padrão com quatro CPUs e 16 GB de RAM. A troca sai da fila observada em `ubuntu-24.04` x64. Node, Sharp/libvips, Tailwind/Rolldown e o Chromium do Playwright têm suporte ARM64; o lockfile contém os pacotes nativos opcionais dessa arquitetura. Não há emulação nem uso de Chrome instalado no sistema.

O job de deploy usa `ubuntu-slim`: container x64 de uma CPU, adequado às duas Actions JavaScript que apenas configuram Pages e solicitam o deploy do artefato já validado. Não instala navegador ou dependências nesse job, não usa Docker e tem timeout de 10 minutos, abaixo do limite de 15 minutos do slim. Artefatos estáticos podem ser gerados em ARM64 e publicados por um runner x64.

Ambos são runners padrão gratuitos para este repositório público, sem provisionar larger runners ou infraestrutura própria. [Runners e gratuidade para repositórios públicos](https://docs.github.com/en/actions/reference/runners/github-hosted-runners). O suporte do navegador é descrito na [instalação do Playwright](https://playwright.dev/docs/intro).

Trocar a label não comprova a causa da fila nem garante capacidade imediata. A primeira execução remota valida a compatibilidade completa e deve ser acompanhada no Actions. Todos os gates de conteúdo, lint, tipos, testes, PDF e Lighthouse permanecem obrigatórios antes da publicação.
