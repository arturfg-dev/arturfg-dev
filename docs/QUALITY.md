# Validação técnica e estado da entrega

Data: 30/12/2026. Evidências de laboratório local; nenhuma afirmação de disponibilidade em produção ou de conformidade integral com WCAG.

## Ambiente e reprodução

Linux x86_64, Node 24.24.0, npm 11.21.3, Astro 7.5.5, Playwright 1.66.1, Chromium 161 e Lighthouse 13.9.1. Build estático servido em loopback pelo servidor de testes, com gzip para texto e cache de assets. Esse ambiente não reproduz a latência da rede pública ou os cabeçalhos do GitHub Pages.

```sh
npm ci
npx playwright install chromium
npm run validate
npm run audit:lighthouse
npm run links:external
```

É necessário Poppler, conforme o README. Nesta sessão o navegador foi instalado em `/tmp/arturfg-playwright` e os comandos de navegador receberam `PLAYWRIGHT_BROWSERS_PATH=/tmp/arturfg-playwright`; instalações normais usam o cache padrão do Playwright.

## Checks executados

| Verificação       | Resultado                                                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Conteúdo          | 38 entradas válidas, dois idiomas, paridade de fatos e referências verificadas                                                                           |
| Tipos             | `astro check` e `tsc --noEmit` sem erros                                                                                                                 |
| Lint e formatação | ESLint e Prettier; comandos obrigatórios no pipeline                                                                                                     |
| Unitários         | Sete casos de datas, status, ordenação, drafts, traduções, URLs, campos desconhecidos e datas de credenciais                                             |
| Navegador         | 12 cenários aprovados em Chromium desktop/mobile                                                                                                         |
| axe               | Sem violações detectadas nas páginas principais, temas claro/escuro e currículos nos fluxos testados                                                     |
| Comportamento     | Menu com Enter/Escape, foco, link de salto, preferência de tema, falha de storage, tema do sistema, troca de idioma com âncora e conteúdo sem JavaScript |
| Responsividade    | Sem overflow horizontal em 320, 375, 768 e 1440 px; screenshots claros/escuros em mobile, tablet e desktop                                               |
| Build             | Seis páginas estáticas, sem servidor de produção                                                                                                         |
| PDFs              | PT-BR e EN, uma página A4 cada, texto selecionável, acentos e dados essenciais confirmados por `pdftotext`; inspeção visual                              |
| Artefatos         | Referências internas, fragmentos, fotos sem EXIF/XMP, downloads e ausência de originais/fontes privadas nos arquivos publicados                          |
| Dependências      | Auditoria npm sem vulnerabilidades após overrides restritos documentados em `ARCHITECTURE.md`                                                            |

Os testes de navegador verificam ausência de erros de console e respostas locais de erro inesperadas. A coleção de projetos vazia gera aviso informativo no Astro; é intencional e não resulta em conteúdo fictício.

## Lighthouse

Três execuções por idioma e dispositivo, com configurações mobile/desktop do Lighthouse. Gate: mediana mínima de 96 em **cada** categoria. Não combinar categorias ou idiomas para esconder falhas.

| Página    | Dispositivo | Performance | Accessibility | Best Practices | SEO |
| --------- | ----------- | ----------- | ------------- | -------------- | --- |
| `/pt-br/` | Mobile      | 100         | 100           | 100            | 100 |
| `/pt-br/` | Desktop     | 100         | 100           | 100            | 100 |
| `/en/`    | Mobile      | 100         | 100           | 100            | 100 |
| `/en/`    | Desktop     | 100         | 100           | 100            | 100 |

Relatórios completos e cada amostra: `reports/lighthouse/`; resumo em `reports/lighthouse/summary.json`. São gerados novamente no CI e guardados como artefatos de diagnóstico por sete dias, sem publicação no website. Os números são medições locais, não garantias sobre a futura hospedagem ou dispositivos reais.

Orçamentos aferidos por home: aproximadamente **1,1 KiB de JavaScript gzip** (incluindo inline) e **6,7 KiB de CSS gzip**. O retrato de origem pública tem 109.716 bytes, sem EXIF/XMP; variantes servidas são menores. A fonte WOFF2 local e os assets ficam dentro dos limites do produto. A transferência inicial medida ficou abaixo de 100 KiB nos relatórios locais; consultar o relatório de cada execução para LCP/CLS e bytes exatos. INP real de campo não foi medido.

## Links externos e credenciais

Verificação HTTP sem autenticação dos seis links públicos: GitHub pessoal, LinkedIn, dois registros individuais Credly, Devin e repositório do site. Todos responderam HTTP 200 na consulta realizada. Resultado reproduzível em `reports/external-links.json`; status HTTP não confirma titularidade, conteúdo, validade ou licença de uma credencial.

A consulta web inicial não conseguiu abrir as páginas individuais de credenciais; a verificação HTTP posterior confirmou acessibilidade, mas as datas e a situação das credenciais continuam sem confirmação independente. Não são exibidas validade ativa ou datas inferidas.

## Publicação e pendências

- API GitHub: repositório público e acesso administrativo verificados; Pages configurado como `workflow`, com `cname: arturfg.dev` e `https_enforced: false`.
- Ambiente `github-pages` permite a branch `main`. Workflow fixado por SHA; o resultado de cada execução remota pode ser consultado em [GitHub Actions](https://github.com/arturfg-dev/arturfg-dev/actions/workflows/site.yml).
- Cloudflare configurada via CLI no plano Free: CNAME proxied no apex e em `www`, Full (strict), Always Use HTTPS, TLS mínimo 1.2, WAF RU/VN e redirect canônico. Certificado Universal SSL ativo e TLS público verificado. Os seis registros DNS fora do apontamento do site foram preservados.
- Trace Cloudflare: RU/VN bloqueados (403); Brasil e ACME não bloqueados pela regra (200 no simulador, sem consultar origem). HTTP → HTTPS (301) e www → apex (308) verificados com curl, preservando caminho/query. O conteúdo real ainda responde 404 na origem GitHub enquanto o workflow aguarda runner. Isso não é um teste de publicação bem-sucedida. Detalhes em `CLOUDFLARE.md`.
- Logotipos de Itaú, Johnson & Johnson, Compass UOL e TCS fornecidos pelo titular foram integrados à timeline. Logo da Fatec e badges continuam opcionais e omitidos. Procedência e transformações em `ASSETS.md`.
- Formação sem período/situação confirmados; credenciais sem datas/status; nenhum projeto público documentado. Essas lacunas são omitidas sem conteúdo fictício.
- Teste com leitor de tela em sessão interativa, revisão humana independente de contraste/zoom e teste em hardware móvel físico não foram concluídos. Axe, teclado e Lighthouse são evidências complementares; não certificam WCAG 2.2 AA.

## Revisão final

Instalação limpa e `npm run validate` aprovados em uma cópia temporária somente com fontes públicas, lockfile e documentação, sem `.ignore/`, `.git/` ou dependências previamente instaladas. `npm ci --offline` usou o cache npm para instalar as dependências bloqueadas; o build gerou HTML, imagens e PDFs, e os sete testes unitários e 12 testes de navegador passaram. Isso confirma que os originais privados não são necessários para reproduzir o projeto. A cópia temporária não foi publicada.

## Verificação dos logotipos corporativos

Quatro imagens conferidas por navegador em desktop e mobile, nos temas claro e escuro: carregamento concluído, proporções intrínsecas preservadas e fundo branco consistente. Os 12 cenários E2E, axe, tipos, lint, build, PDFs e validação de artefatos passaram após a integração. SVGs permanecem vetoriais e PNGs fornecidos foram convertidos para WebP lossless; nenhum original privado entrou no build.
