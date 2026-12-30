# Direção visual e design system

Status: implementado em `src/styles/global.css` e componentes Astro. Screenshots de revisão em desktop, tablet e mobile são gerados pelos testes; resultados em `QUALITY.md`.

## Conceito

Direção editorial com precisão técnica: nome e especialização em primeiro plano, foto autêntica e linhas discretas de conexão evocando fluxos de dados. O caráter pessoal vem da tipografia, do enquadramento e da narrativa. As marcas dos empregadores funcionam como identificação secundária.

A proposta evita aparência de dashboard, terminal ou catálogo de badges. Não utiliza chuva de código, neon, percentual de habilidade, contadores inventados, fundo em vídeo, WebGL ou efeito de digitação.

## Referências consultadas

| Referência                     | Elemento a estudar                                                       | Aplicação própria                                                                       |
| ------------------------------ | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| [Linear](https://linear.app/)  | Hierarquia da apresentação e divisão clara entre mensagem e demonstração | Headline curta, espaço generoso e conteúdo com diferentes níveis de leitura             |
| [Vercel](https://vercel.com/)  | Comunicação de infraestrutura e composição modular de produto            | Linhas finas, tipografia forte e agrupamentos com propósito                             |
| [Dagster](https://dagster.io/) | Representação de dependências e fluxos de dados                          | Pequeno grafismo original de nós e conexões, sem reproduzir arquitetura de empregadores |

Consulta das páginas públicas em 30/12/2026. São referências de linguagem de produto e conteúdo, sem copiar telas, textos, marcas ou assets. A direção abaixo foi concretizada no website e revisada por screenshots de navegador; não houve teste em hardware móvel físico.

## Paleta semântica inicial

| Token               | Claro     | Escuro    | Uso                                              |
| ------------------- | --------- | --------- | ------------------------------------------------ |
| `background`        | `#F7F8FA` | `#10141C` | Fundo principal                                  |
| `surface`           | `#FFFFFF` | `#191F2B` | Planos e cards seletivos                         |
| `text`              | `#172033` | `#F1F4FA` | Texto principal                                  |
| `muted`             | `#526077` | `#B3BDD0` | Texto secundário legível                         |
| `accent`            | `#254FDB` | `#A3B7FF` | Links, foco e detalhes autorais                  |
| `accent-foreground` | `#FFFFFF` | `#10141C` | Texto sobre botão de acento                      |
| `border`            | `#D9DFEA` | `#354057` | Divisores decorativos                            |
| `control-border`    | `#68768D` | `#8C9AB3` | Limites necessários à identificação de controles |

Tokens CSS variables são a fonte; Tailwind referencia esses valores. Não usar a cor de borda decorativa para comunicar sozinha um controle ou estado. Cor de marca de empresa não altera o tema global. Verificar texto normal em pelo menos 4,5:1 e texto grande/controles em 3:1 nas combinações efetivamente usadas; não afirmar conformidade apenas pela tabela.

Tema inicial segue `prefers-color-scheme`. Escolha explícita fica em `localStorage`; exceções de acesso não quebram a página. Script pequeno no head evita flash quando disponível. Botão com nome acessível descreve a ação e expõe estado; com JS indisponível o tema do sistema continua funcional.

## Tipografia e medidas

- Família proposta: **Manrope**, auto-hospedada em WOFF2 variável, subset latino com acentos PT-BR, pesos 400–700; verificar licença OFL e preservar aviso. Fallback `system-ui, sans-serif`.
- Fonte mono apenas se necessária a metadados curtos, usando a pilha do sistema; corpo nunca em mono.
- Hero: `clamp(2.75rem, 6vw, 5.5rem)`, altura de linha próxima de 1,05, peso 650–700. Não forçar quebras que cortem o nome no celular.
- Títulos de seção: 2–3rem, ajustados por viewport; corpo: 1rem–1,125rem com altura de linha 1,65. Texto editorial limitado a aproximadamente 65 caracteres por linha.
- Escala de espaçamento em múltiplos de 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Containers até 1200 px; margens laterais de 20–24 px no mobile e 32–64 px no desktop.
- Bordas de 1 px, raios de 12–20 px em retrato/cards, botões de 10–12 px. Sombras discretas e restritas a superfícies interativas. Evitar transformar cada parágrafo em card.

## Composição das seções

### Header e hero

Header discreto com marca tipográfica “Artur Guimarães” ou iniciais, navegação, idiomas e controle de tema. Desktop: conteúdo editorial em aproximadamente 60% da largura e retrato em 40%; título à esquerda, descrição curta, indicação textual de posição atual e ações com hierarquia: trajetória primária, contato secundário, PDF como link claro.

Retrato em enquadramento de cabeça e ombros/torso, proporção aproximada 4:5. A fonte local é vertical e possui fundo movimentado; usar recorte por CSS e respiro ao redor, sem inventar cenário ou modificar traços. Uma moldura simples e poucas conexões fora da área do rosto integram a fotografia. No mobile, título e apresentação vêm antes da foto, com CTAs que não saem da tela.

Não afirmar “disponível para oportunidades” ou disponibilidade de contratação sem informação fornecida. A presença de um ponto de status será acompanhada de texto que identifica o cargo atual, sem piscar.

### Sobre e experiência

Sobre em duas colunas apenas quando houver largura: breve narrativa e lista curta de focos técnicos, sem duplicar a Hero.

Timeline com trilho fino e pontos, datas em coluna estreita e conteúdo em área ampla. Card do Itaú levemente destacado pelo acento autoral e rótulo “Atual”. Empregadores aparecem com logo pequeno, cargo e contexto. Cada experiência mostra uma síntese e atividades escaneáveis; detalhes adicionais podem usar `<details>` nativo, sem esconder o cargo ou o período. Toda a trajetória permanece disponível sem animação.

No celular, trilho lateral simples e texto em coluna única. Datas desconhecidas aparecem com rótulo localizado de confirmação pendente, nunca com um intervalo artificial. A TCS não será rotulada como atual automaticamente.

### Competências, formação e credenciais

Competências em grupos editoriais de 2–3 colunas no desktop e uma no mobile. Chips de texto com quebra natural e ícones pequenos opcionais, sem mural de logotipos. Nenhuma gradação arbitrária.

Formação e certificações em seções próprias, podendo compartilhar uma faixa visual no desktop. Badges discretos e somente com origem/uso estabelecidos. Nome, emissor e link de verificação continuam úteis sem imagem. Logos e badges com fundo claro obrigatório recebem placa clara também no tema escuro.

### Projetos, contato e rodapé

Projetos só existem visualmente após conteúdo real; futura grade com problema, abordagem, stack e links, sem imagens de preenchimento. Contato como bloco editorial amplo com convite profissional e links existentes. Rodapé compacto, ano gerado no build, idiomas e fonte.

## Responsividade e acessibilidade

- Layout fluido, com referências em 320, 375, 768, 1024 e 1440 px; breakpoints devem acompanhar o conteúdo.
- Menu mobile sem modal complexo: controles acessíveis com `aria-expanded` e `aria-controls`; Escape fecha, seleção fecha e foco permanece previsível. Sem JS, lista de links continua disponível.
- Link “Pular para o conteúdo”, landmarks, um `h1` por documento e hierarquia de títulos consistente.
- Foco com contorno de 2 px e offset, sem remoção global; header fixo considera `scroll-margin-top` para âncoras e foco não encoberto.
- Controles preferencialmente com 44 × 44 px de área acionável; mínimo normativo e exceções avaliados por contexto. Não depender apenas de hover.
- Estado de seção ativa com `aria-current="location"` e marcador além da cor. Indicador é melhoria progressiva, não requisito para ler ou navegar.
- Alt da foto: “Artur Guimarães” / equivalente contextual em inglês. Logo repetido junto ao nome pode ter alt vazio; imagem com informação exclusiva recebe descrição.
- Reflow/zoom em 200% e 400%, leitores de tela, ordem do DOM coerente, links descritivos e idioma correto.

## Movimento e microinterações

| Elemento          | Proposta                                                          | Redução de movimento          |
| ----------------- | ----------------------------------------------------------------- | ----------------------------- |
| Botões e links    | Cor/borda em 120–180 ms; deslocamento máximo de 2 px se útil      | Cor e borda, sem deslocamento |
| Seções e timeline | Entrada única com opacidade e translação de até 12 px, 300–450 ms | Sem reveal ou translação      |
| Tema              | Transições curtas de cores após interação                         | Troca imediata                |
| Grafismo do hero  | Pequena animação de entrada, finita, até 1,5 s; depois estático   | SVG estático                  |
| Navegação         | Rolagem suave por CSS                                             | Rolagem imediata              |

Conteúdo visível por padrão. Um erro em IntersectionObserver ou ausência de JS não pode deixar seções transparentes. Sem cursor personalizado, parallax, animação contínua decorativa ou bibliotecas de animação. SVG decorativo com `aria-hidden="true"` e sem receber foco.

## Aceite visual

Revisar screenshots claros/escuros em mobile e desktop, quebras de título, recorte da foto, alinhamento da timeline, densidade das experiências e ausência de overflow. A fase visual entrega uma página real para revisão antes de replicar as decisões em todas as seções. Performance e acessibilidade são auditadas depois, com possibilidade de corrigir o design antes do deploy.
