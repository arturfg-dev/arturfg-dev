# Inventário e procedência de assets

Status: inventário atualizado em 30/12/2026. Fotografia, quatro logotipos fornecidos pelo titular, fonte local e identidade própria preparados. Os logotipos foram incluídos após solicitação explícita do titular; nenhum download externo foi necessário e nenhuma licença aberta foi atribuída.

## Recursos disponíveis

Inspeção recursiva de `.ignore/`: um currículo Markdown, o briefing e os cinco arquivos abaixo. Não há PDF/DOCX com foto embutida a extrair. A foto e os logotipos foram inspecionados visualmente. Os SVGs também foram renderizados para conferência e verificados quanto a scripts e referências externas.

| Arquivo local privado    | Dados observados                                                   | Finalidade proposta                         | Origem / responsável                                                                            | Situação e preparação                                                                                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `profile_photo.png`      | 1280 × 1920; 2.998.747 bytes; retrato vertical com fundo de evento | Hero; não usar no PDF ATS                   | Fornecida pelo proprietário do projeto como foto pessoal; URL externa não aplicável             | Candidata adequada com enquadramento fechado. PNG contém chunks `eXIf` e metadados textuais; presença não comprova geolocalização. Derivar WebP/AVIF sem metadados, manter fisionomia; não publicar original |
| `itau_unibanco_logo.svg` | 500 × 500; 11.250 bytes; sem raster embutido                       | Identificação do emprego atual              | Fornecido localmente; marca Itaú Unibanco; URL de origem não informada                          | Preparado para a timeline a pedido do titular; ver registro `company-itau` abaixo.                                                                                                                           |
| `tcs_logo.svg`           | viewBox 2000 × 2000; 6.929 bytes; sem raster embutido              | Timeline TCS                                | Fornecido localmente; Tata Consultancy Services; URL de origem não informada                    | Preparado com ajuste de área vazia e preservação do wordmark; ver `company-tcs`.                                                                                                                             |
| `jj_logo.png`            | 1710 × 1072; 31.818 bytes; marca vermelha “J&J”                    | Experiência de estágio na Johnson & Johnson | Fornecido localmente; Johnson & Johnson; URL de origem não informada                            | Preparado como WebP sem metadados; ver `company-johnson-johnson`.                                                                                                                                            |
| `compasso_uol_logo.png`  | 1491 × 365; 28.093 bytes; wordmark “compasso uol”                  | Experiência Compass UOL                     | Fornecido localmente; empresa citada como Compass UOL no currículo; URL de origem não informada | Versão histórica fornecida pelo titular preservada; ver `company-compass-uol`.                                                                                                                               |

Os SVGs inspecionados não contêm tags `script` nem URLs externas além de namespaces nas verificações iniciais. Isso não substitui sanitização e revisão visual. Não extrair nem registrar conteúdo EXIF privado na documentação.

## Recursos ainda necessários ou opcionais

| Recurso                      | Fonte oficial identificada                                                                                                                                                                                                           | Condição conhecida                                                                                                    | Decisão                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Logo FATEC Taubaté           | [Página da Fatec no Centro Paula Souza](https://www.cps.sp.gov.br/fatecs/fatec-taubate/) e [site institucional](https://fatectaubate.cps.sp.gov.br/sobre-a-fatec-taubate/)                                                           | Página do CPS oferece referência a logotipo PNG/PDF; condições específicas de reutilização ainda não verificadas      | Obter e registrar somente se uso estabelecido; caso contrário, nome textual                     |
| Badge AWS Cloud Practitioner | Credencial individual fornecida no currículo; [política oficial AWS](https://aws.amazon.com/certification/policies/general-policies/)                                                                                                | Diretrizes exigem marca sem alteração e fundo branco ou muito claro; uso depende de titularidade e regras do programa | Verificar badge individual/status e condições antes de baixar; não substituir por selo genérico |
| Badge Cisco IT Essentials    | Credencial individual; [badges Cisco](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/digital-badges/index.html) e [descrição oficial no Credly](https://www.credly.com/org/cisco/badge/it-essentials) | Há suporte ao compartilhamento de credenciais; isso não é licença irrestrita para qualquer artefato                   | Verificar badge do titular e condições de download/reutilização                                 |
| Badge Devin Fundamentals     | Credencial individual; [Devin University](https://learndevin.com/)                                                                                                                                                                   | Página do curso não basta para estabelecer licença de imagem                                                          | Manter nome e link até haver recurso e condições verificáveis                                   |
| Fotos de projetos            | Não disponíveis                                                                                                                                                                                                                      | Nenhum projeto público documentado                                                                                    | Não obter imagens genéricas; resolver quando houver projeto real                                |

Consulta em 30/12/2026: as duas URLs individuais do Credly e a credencial individual Devin não ficaram acessíveis na ferramenta web utilizada. Não foi possível confirmar emissão, expiração ou titularidade por essas páginas. Nenhuma autenticação foi contornada; os links do currículo permanecem referências declaradas, não verificações concluídas.

## Registro de cada derivado público

Antes de adicionar um recurso a `src/assets/` ou `public/`, preencher um registro aqui com:

| Campo               | Conteúdo esperado                                                                   |
| ------------------- | ----------------------------------------------------------------------------------- |
| Arquivo final       | Caminho exato no projeto, variante e dimensões                                      |
| Finalidade          | Seção, uso informativo/decorativo e idioma quando pertinente                        |
| Origem              | URL exata do arquivo/página oficial ou indicação de fornecimento pelo titular       |
| Organização/titular | Responsável pelo material e marca                                                   |
| Condições           | Licença ou termos específicos, link e data da consulta; não presumir licença aberta |
| Transformações      | Conversão, dimensionamento, sanitização e remoção de metadados realizadas           |
| Situação            | Liberado, pendente ou omitido; motivo e alternativa textual                         |

### Derivados liberados na implementação

| Arquivo final                             | Finalidade e origem                                                                                                                                                | Condições e transformações                                                                                                                                                                                             |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/assets/images/profile/artur.webp`    | Hero; fotografia fornecida pelo titular em `.ignore/IMAGENS/profile_photo.png`, sem URL externa                                                                    | Uso no website pessoal solicitado pelo titular. Derivado 960 × 1440, WebP qualidade 84 via Sharp; sem EXIF/XMP, sem alteração facial, original não publicado. Astro gera variantes responsivas; enquadramento por CSS. |
| `src/assets/fonts/manrope-latin.woff2`    | Tipografia local; pacote `@fontsource-variable/manrope@6.0.0`, arquivo `files/manrope-latin-wght-normal.woff2`; [Fontsource](https://fontsource.org/fonts/manrope) | SIL OFL 1.1; cópia da licença em `docs/licenses/MANROPE-OFL.txt`. Subset latino variável, sem modificar o desenho da fonte.                                                                                            |
| `public/favicon.svg`                      | Monograma AFG e conexões; desenho original criado para este projeto                                                                                                | Identidade própria do website, sem marcas externas.                                                                                                                                                                    |
| `public/og-pt-br.png`, `public/og-en.png` | Compartilhamento social; composição original com nome e grafismo do projeto                                                                                        | SVG autoral rasterizado no build por `scripts/generate-social.mjs`, sem fotografia ou logotipos de terceiros.                                                                                                          |

Os quatro logotipos corporativos fornecidos pelo titular estão publicados na timeline. Logo da Fatec e badges individuais continuam opcionais e não são publicados. Os nomes das instituições permanecem legíveis independentemente das imagens.

## Preparação dos recursos

1. Selecionar apenas recursos necessários. Não copiar `.ignore/` em lote nem usar links simbólicos.
2. Registrar origem e uso dos arquivos fornecidos pelo titular. Para futuros downloads externos, verificar correspondência e condições de reutilização. Foto e quatro logotipos locais dispensaram busca externa.
3. Gerar derivados locais: foto responsiva WebP/AVIF; marcas vetoriais sanitizadas quando disponíveis; PNGs convertidos sem recriar falsamente vetores oficiais.
4. Remover EXIF e metadados desnecessários dos derivados; conferir ausência. Não alterar cores de marca nem características físicas do retrato.
5. Revisar transparência, margens, dimensões, legibilidade em ambos os temas e textos alternativos.
6. Registrar caminhos finais e condições, associar via conteúdo e validar o artefato. Originais permanecem somente em `.ignore/`.

Consulta HTTP posterior em 30/12/2026: os dois links individuais Credly e a credencial Devin responderam HTTP 200. Isso confirma acessibilidade dos links, sem verificar datas, status, titularidade ou licença das imagens. Os badges permanecem omitidos.

## Logotipos corporativos fornecidos pelo titular

Uso solicitado expressamente pelo titular para identificar as experiências no portfólio. Os arquivos foram fornecidos localmente, sem URL externa informada; não foi atribuída licença aberta ou autorização corporativa adicional. Marcas e desenhos continuam pertencendo às respectivas organizações. Somente os derivados preparados abaixo entram no repositório e no build; originais permanecem em `.ignore/`.

| Registro                  | Derivado público                                   | Fonte fornecida / organização              | Preparação                                                                                                                                                             |
| ------------------------- | -------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `company-itau`            | `src/assets/images/companies/itau.svg`             | `itau_unibanco_logo.svg` / Itaú Unibanco   | SVG otimizado e sanitizado com SVGO; viewBox 0 0 500 500; cores e desenho preservados; 11.080 bytes.                                                                   |
| `company-tcs`             | `src/assets/images/companies/tcs.svg`              | `tcs_logo.svg` / Tata Consultancy Services | SVG otimizado e sanitizado; viewBox 38 717 1923 566 ajusta a área vazia ao redor do desenho, com margem adicional. Mantém o wordmark completo e as cores; 5.046 bytes. |
| `company-johnson-johnson` | `src/assets/images/companies/johnson-johnson.webp` | `jj_logo.png` / Johnson & Johnson          | Remove margem branca excedente, redimensiona proporcionalmente e acrescenta respiro branco. WebP lossless 432 × 211, 10.196 bytes, sem EXIF/XMP.                       |
| `company-compass-uol`     | `src/assets/images/companies/compass-uol.webp`     | `compasso_uol_logo.png` / Compass UOL      | Versão histórica fornecida pelo titular, sem redesenho. Redimensionamento proporcional para 384 × 94, WebP lossless, 9.288 bytes, sem EXIF/XMP.                        |

As quatro imagens usam fundo branco discreto em ambos os temas; não há filtros de inversão ou recoloração. A proporção intrínseca define automaticamente o tamanho da placa e da imagem, com dimensões explícitas e carregamento lazy. As entradas de `src/content/organizations/` associam `logo` e `assetRecord` às experiências; nenhum caminho de empresa está hardcoded no componente.

Na timeline, imagens têm alt vazio e ficam ocultas para leitores de tela porque o nome completo da empresa é exibido ao lado. O currículo ATS continua somente textual. A preparação foi executada uma única vez a partir dos arquivos privados; o build usa exclusivamente os derivados públicos.
