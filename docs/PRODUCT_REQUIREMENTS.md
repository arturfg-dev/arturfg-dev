# Requisitos do produto

Status: planejamento aprovado e implementação concluída em 30/12/2026. Validação local registrada em `QUALITY.md`; Cloudflare configurada; publicação do conteúdo depende do deploy do GitHub.

## Objetivo e público

Website profissional de Artur Guimarães, Engenheiro de Dados, em `https://arturfg.dev`. Deve permitir que recrutadores, gestores e profissionais de tecnologia compreendam rapidamente sua atuação e aprofundem a leitura de sua trajetória, competências e credenciais. A apresentação deve transmitir cuidado visual e domínio técnico por meio de fatos verificáveis.

Produto inteiramente estático, bilíngue, acessível e mantido por conteúdo versionado. Hospedagem gratuita no GitHub Pages, respeitadas suas condições; a renovação do domínio é um custo separado da hospedagem.

## Estado inicial observado na inspeção

| Item                        | Constatação                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------ |
| Branch e remoto             | `main`; `https://github.com/arturfg-dev/arturfg-dev.git`                                               |
| Arquivos versionados atuais | `.gitignore` e `README.md`; README vazio                                                               |
| Aplicação existente         | Sem código, manifestos, lockfile, testes ou workflows no estado atual                                  |
| Instruções locais           | Nenhum `AGENTS.md` aplicável encontrado no projeto ou ancestrais inspecionados                         |
| Fonte principal             | Currículo integral em Markdown, sob `.ignore/`; não existe DOCX/PDF original no diretório inspecionado |
| Outros arquivos privados    | Cópia do briefing e cinco assets em `.ignore/IMAGENS/`                                                 |
| Proteção atual              | `.ignore/` já consta no `.gitignore`; nenhum arquivo desse diretório está rastreado                    |
| Ambiente observado          | Node `24.24.0`, npm `11.21.3`; versões do projeto serão fixadas na implementação                       |

Não será recuperado código histórico como base sem justificativa. O produto será organizado a partir do estado atual. Credenciais, configurações de conta e diretórios reservados não são fontes de conteúdo.

## Inventário editorial completo

As informações abaixo são fatos declarados no currículo ou no briefing. Não representam verificação independente de credenciais ou autorização para revelar detalhes internos de empregadores.

| Área                       | Informações disponíveis                                                                                                                                                                                                                                                                       | Tratamento proposto                                                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identidade                 | Artur Guimarães; currículo com foco em Plataforma de Dados                                                                                                                                                                                                                                    | Apresentação principal como Engenheiro de Dados; plataforma de dados como parte da trajetória                                                           |
| Atual                      | Itaú Unibanco, Engenheiro de Dados Pleno, full-time, híbrido, São Paulo, Brasil                                                                                                                                                                                                               | Destaque atual; início em novembro de 2026, confirmado pelo titular                                                                                     |
| Atividades no Itaú         | Glue, Step Functions, Lambda; democratização de dados em Data Mesh; Terraform; GitHub Actions; Devin, Claude e GitHub Copilot                                                                                                                                                                 | Descrição objetiva, sem métricas ou responsabilidades adicionais                                                                                        |
| TCS                        | Analista de Sistemas Pleno / Data Platform Engineer, remoto, janeiro–outubro de 2026, conforme atualização do titular                                                                                                                                                                         | Cargo preservado; encerramento em outubro de 2026 confirmado pelo titular                                                                               |
| Atividades na TCS          | Engenharia de plataforma AWS; iniciativa FinOps com Spark/Lambda; solução self-service; FastAPI, Kubernetes, metadados, linhagem e integrações; workflows de IA e SQL; operação de EKS, JupyterHub, Grafana, ArgoCD e SparkOperator; diagnóstico, manutenção, onboarding; Terraform e Jenkins | Redigir síntese pública de alto nível; não reproduzir topologia interna, fluxos operacionais ou informações proprietárias                               |
| Resultado declarado na TCS | Métrica de otimização de custos declarada na fonte privada, não reproduzida no conteúdo público                                                                                                                                                                                               | Única métrica fornecida; manter fora dos destaques até esclarecer possibilidade de divulgação pública; nunca generalizar para economia total da empresa |
| Contexto TCS/J&J           | Atuação no Data Lake comercial da Johnson & Johnson MedTech LATAM                                                                                                                                                                                                                             | TCS é empregadora; J&J é contexto de cliente nessa experiência, sem criar um segundo vínculo                                                            |
| Johnson & Johnson          | Estagiário em Dados & Analytics; São José dos Campos; janeiro de 2024–dezembro de 2025                                                                                                                                                                                                        | Pipelines ETL em Glue/Lambda/EventBridge/Step Functions; automação de configurações com IA generativa; colaboração em framework Python com Delta Tables |
| Compass UOL                | Estagiário em IA & Machine Learning, remoto; julho–dezembro de 2023                                                                                                                                                                                                                           | Foco em ML, computação cognitiva e AWS; texto menciona cinco meses, portanto exibir apenas os meses informados e não calcular duração                   |
| Formação                   | Tecnólogo em Análise e Desenvolvimento de Sistemas, FATEC Taubaté                                                                                                                                                                                                                             | Sem período ou situação de conclusão informados; não declarar graduação concluída nem em andamento                                                      |
| Credenciais                | AWS Certified Cloud Practitioner; Cisco IT Essentials; Devin Fundamentals                                                                                                                                                                                                                     | Três registros com links fornecidos; distinguir certificação AWS de credenciais de curso; emissão, validade e status não confirmados                    |
| Idiomas                    | Português nativo; inglês C1 (avançado)                                                                                                                                                                                                                                                        | Nível autodeclarado; não atribuir exame ou certificação de proficiência                                                                                 |
| Projetos públicos          | Nenhum documentado                                                                                                                                                                                                                                                                            | Coleção preparada; seção e item do menu ausentes enquanto vazia                                                                                         |
| Perfis                     | GitHub `arturfg-dev`; LinkedIn `arturguimaraes`; domínio próprio                                                                                                                                                                                                                              | Canais públicos de contato e identificação                                                                                                              |
| Localização pessoal        | Taubaté, SP, no currículo                                                                                                                                                                                                                                                                     | Usar inicialmente “São Paulo, Brasil” como região de atuação; não confundir cidade de trabalho com residência                                           |
| Dados de contato privados  | Currículo contém telefone e e-mail pessoal                                                                                                                                                                                                                                                    | Não transcrever telefone. Proposta inicial de contato por LinkedIn/GitHub; e-mail público é opcional, mediante indicação do titular                     |

### Competências fundamentadas e categorias

- **Engenharia e arquitetura de dados:** ETL, Apache Spark, Delta Tables, data lakes, Data Mesh, democratização de dados, metadados e linhagem.
- **Programação e APIs:** Python, FastAPI, integrações com APIs e Salesforce; SQL fundamentado pela atividade descrita no Redshift, sem atribuir nível de domínio.
- **AWS:** EKS, Glue, Lambda, S3, Redshift, DynamoDB, SNS, Step Functions, EventBridge, ECR e IAM.
- **Plataforma e infraestrutura:** Kubernetes, Docker, Terraform, JupyterHub, Grafana, ArgoCD e SparkOperator.
- **Entrega e automação:** Git, Jenkins e GitHub Actions.
- **IA:** IA generativa, agentes e workflows agênticos; desenvolvimento assistido por Devin, Claude e GitHub Copilot; estágio em ML e computação cognitiva.

As tecnologias de construção deste website, como Astro, Tailwind e TypeScript, não serão automaticamente apresentadas como competências profissionais. Nenhuma barra de proficiência, contagem de anos ou classificação de especialista será inferida.

### Proposta de apresentação

**PT-BR:** “Engenheiro de Dados com atuação em soluções e plataformas de dados na AWS. Atualmente no Itaú Unibanco, trabalho com pipelines, democratização de dados em Data Mesh, infraestrutura como código e automação.”

**EN:** “Data Engineer working on AWS data solutions and platforms. At Itaú Unibanco, my work covers data pipelines, data democratization in a Data Mesh environment, infrastructure as code, and automation.”

Cargo atual em inglês: “Mid-level Data Engineer”. Não utilizar “Senior” ou “Data Architect” como cargo. O resumo ampliado conectará a evolução dos estágios à plataforma de dados e ao cargo atual, sem alegar resultados inéditos.

## Escopo funcional e navegação

| ID   | Requisito                                                             | Critério verificável                                                                                                       |
| ---- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| RF01 | Hero com foto, nome, foco técnico, cargo, região, perfis e três ações | Links funcionais para trajetória, contato e PDF do idioma ativo; sem arquivo original privado                              |
| RF02 | Sobre com trajetória e especializações                                | Texto factual, curto e disponível nos dois idiomas                                                                         |
| RF03 | Timeline com Itaú em destaque                                         | Cargo, empresa, período conhecido, local/modelo quando disponíveis, atividades e tecnologias; data ausente nunca fabricada |
| RF04 | Competências agrupadas                                                | Categorias e itens editáveis via Markdown, sem porcentagens                                                                |
| RF05 | Formação e credenciais                                                | Dados conhecidos e links de credenciais; sem datas/status inferidos                                                        |
| RF06 | Projetos extensíveis                                                  | Nenhum card fictício ou espaço “em breve” em produção; projeto só aparece quando publicado                                 |
| RF07 | Contato e rodapé                                                      | Canais públicos e referência opcional ao código; sem formulário com backend                                                |
| RF08 | Tema e idioma                                                         | Tema claro/escuro persistido; rotas `/pt-br/` e `/en/`; seletor acessível com links reais                                  |
| RF09 | Currículo                                                             | Página de impressão e PDFs PT-BR/EN gerados das mesmas coleções, texto selecionável                                        |
| RF10 | SEO                                                                   | Metadata localizada, canonical, hreflang, sitemap, robots, OG/Twitter, favicon e JSON-LD coerentes                         |
| RF11 | Conteúdo desacoplado                                                  | Adicionar/editar experiência, competência, formação, credencial ou projeto sem alterar componentes                         |
| RF12 | Entrega contínua                                                      | PR valida sem publicar; push aprovado em `main` publica somente após todos os checks                                       |

Navegação principal compacta: Sobre, Experiência, Competências, Contato. Formação e Certificações são seções próprias acessíveis pela leitura e links contextuais. Projetos entra no menu somente com conteúdo publicado. Hero oferece currículo; rodapé mantém acesso a idioma, perfis e fonte.

## Qualidade e restrições

- WCAG 2.2 AA como referência; foco visível, teclado, semântica, contraste, reflow e redução de movimento serão verificados.
- Lighthouse: meta **mínima de 96** nas quatro categorias, mobile e desktop, com relatório e ambiente registrados. Resultados medidos e seus limites estão em `QUALITY.md`.
- Orçamentos iniciais: JS próprio comprimido até 15 KiB por rota principal; CSS até 35 KiB gzip; foto hero até 180 KiB na variante principal; fontes até 120 KiB transferidos; transferência inicial até 600 KiB. Ajustar apenas com evidência documentada.
- Metas de laboratório: LCP até 2,5 s e CLS até 0,1; comportamento responsivo sem overflow horizontal de 320 a 1440 px e além. INP até 200 ms é objetivo de experiência; Lighthouse não comprova dados reais de campo.
- Conteúdo legível e links navegáveis sem JavaScript; animações nunca condicionam a disponibilidade do texto.
- Sem backend, CMS remoto, analytics, cookies de rastreamento, bibliotecas 3D, feed de GitHub no cliente ou dependência de imagens/fontes externas.
- `.ignore/` permanece privado e não rastreado. Somente texto editorial revisado e derivados de assets aprovados entram no código público. Build não lê `.ignore/`.
- Ações e artefatos não devem conter segredos ou dados pessoais desnecessários. Logs de validação evitam imprimir a fonte privada.

## Pendências e decisões de conteúdo

| ID  | Pendência                                                   | Regra enquanto pendente                                                                           | Impacto                                                     |
| --- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| P01 | Aprovação do planejamento                                   | Resolvida: aprovação explícita do titular                                                         | Implementação autorizada                                    |
| P02 | Cronologia Itaú/TCS                                         | Resolvida: TCS jan.–out. 2026; Itaú nov. 2026–atual                                               | Aplicada em PT-BR, EN e PDFs                                |
| P03 | Período e situação da formação                              | Omitir campos desconhecidos                                                                       | Não bloqueia lançamento                                     |
| P04 | Emissão, validade, emissor exato e situação das credenciais | Links como fornecidos; sem selo de validade ativa                                                 | Não bloqueia estrutura; verificar antes de afirmar validade |
| P05 | Disponibilidade pública de detalhes e métrica TCS/J&J       | Usar síntese técnica de alto nível; omitir métrica e detalhes internos                            | Não bloqueia lançamento com texto reduzido                  |
| P06 | Logo da Fatec e badges opcionais                            | Quatro logos corporativos fornecidos pelo titular integrados; demais imagens permanecem opcionais | Não bloqueia lançamento; ver `ASSETS.md`                    |
| P07 | E-mail a ser publicado                                      | Resolvida: professional@arturfg.dev, informado pelo titular                                       | Publicado em PT-BR, EN e currículo                          |
| P08 | Publicação do Pages e certificado nativo                    | DNS/proxy/TLS/WAF Cloudflare configurados pela CLI; workflow em fila                              | Disponibilidade do conteúdo ainda não confirmada            |
| P09 | Projetos divulgáveis                                        | Coleção vazia e seção oculta                                                                      | Não bloqueia lançamento                                     |

As pendências são acompanhadas nesta tabela. P01 e P02 foram resolvidas pelo titular; as demais possuem tratamentos definidos. Os critérios por fase e a distinção entre validação local e publicação estão em [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md).

## Referências

- Briefing do proprietário e currículo local integral, consultados em 30/12/2026; originais não distribuídos.
- [Limites e disponibilidade do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- Referências técnicas e visuais documentadas em [ARCHITECTURE.md](ARCHITECTURE.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) e [DEPLOYMENT.md](DEPLOYMENT.md).
