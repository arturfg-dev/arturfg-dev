# Cloudflare: DNS, HTTPS e proteção gratuita

Configuração realizada via Cloudflare CLI 1.4.0 em 30/12/2026, com autorização do titular. A zona foi consultada antes e depois: plano **Free Website**, preço **0 USD**, sem alteração de assinatura ou contratação de produtos.

## Estado aplicado

A política sem credenciais e sem IDs de conta está versionada em [cloudflare-policy.json](../ops/cloudflare-policy.json). Ela é uma referência declarativa para revisão; não deve ser usada para substituir indiscriminadamente a zona ou apagar regras criadas por outros administradores.

| Recurso                   | Configuração                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------- |
| Apex                      | CNAME `arturfg.dev` → `arturfg-dev.github.io`, proxy ligado, TTL automático         |
| Alias                     | CNAME `www.arturfg.dev` → `arturfg-dev.github.io`, proxy ligado, TTL automático     |
| Certificado do edge       | Universal SSL existente, ativo e gratuito para apex e wildcard                      |
| Criptografia até a origem | Full (strict), valor API `strict`                                                   |
| HTTPS                     | Always Use HTTPS ligado; teste HTTP retornou 301 para HTTPS                         |
| TLS mínimo no edge        | 1.2                                                                                 |
| Host canônico             | Regra Single Redirect com 308 para `https://arturfg.dev`, preservando caminho/query |
| WAF                       | Uma regra customizada, ação Block, países RU e VN, limitada ao apex e `www`         |

O apex já possuía CNAME para uma distribuição antiga. Foi atualizado no mesmo registro; a Cloudflare faz CNAME flattening e resolve o destino GitHub. Não foram adicionados registros A conflitantes. MX, SPF, DKIM e o CNAME de validação preexistente foram preservados: seis registros fora do apontamento do site comparados antes/depois, sem alteração.

Não foram criados Workers, armazenamento, banco de dados, certificados avançados, rate limiting pago ou assinatura de Bot Management. A configuração usa um dos cinco slots gratuitos de WAF customizado e um dos dez de Single Redirects. Bot Fight Mode continua desligado: a regra escolhida permite exceções explícitas, sem injetar desafios globais ou JavaScript adicional no site.

## Regra geográfica

```text
(http.host in {"arturfg.dev" "www.arturfg.dev"}
 and ip.src.country in {"RU" "VN"}
 and not cf.client.bot
 and not starts_with(http.request.uri.path, "/.well-known/acme-challenge/"))
```

Referência da regra: `portfolio_geo_block_ru_vn`. A seleção contém somente Rússia e Vietnã, países mencionados pelo titular. Não foi criada uma classificação de países “com mais bots” sem dados de tráfego do site.

Bots reconhecidos pela Cloudflare ficam fora deste bloqueio, para preservar descoberta e indexação. A rota ACME fica fora para evitar interferência na validação de certificados. O bloqueio usa geolocalização de IP, não nacionalidade: também afeta visitantes legítimos desses locais e não impede bots que utilizem proxies de outros países.

O proxy deve permanecer ligado nos registros web para que WAF e Single Redirects sejam aplicados. O GitHub Pages não permite configurar um firewall de origem exclusivo da Cloudflare: a regra protege o tráfego que passa pelo edge, sem garantir impedir todo acesso direto à origem.

## Validação executada

| Verificação                          | Resultado observado                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------------------- |
| Zona e plano após alterações         | Active, Free Website, preço 0                                                         |
| DNS autoritativo inicial             | Destino GitHub resolvido corretamente antes de ligar o proxy                          |
| DNS após proxy                       | IPs do edge Cloudflare, dois registros web proxied                                    |
| Integridade dos registros existentes | Seis registros não relacionados ao apontamento do site preservados                    |
| TLS público                          | Certificado aceito pelo curl sem ignorar validação, resposta com `server: cloudflare` |
| HTTP → HTTPS                         | 301, preserva caminho                                                                 |
| `www` → apex                         | 308, preserva caminho e parâmetros                                                    |
| Trace: RU, `/pt-br/`                 | Regra casou; Block; 403                                                               |
| Trace: VN, `/pt-br/`                 | Regra casou; Block; 403                                                               |
| Trace: BR, `/pt-br/`                 | Regra não bloqueou; 200 no simulador                                                  |
| Trace: RU, rota ACME                 | Regra não bloqueou; 200 no simulador                                                  |

Trace é simulação oficial, com `skip_response: true`: os resultados 200 indicam passagem pela política simulada, não conteúdo 200 na origem. Não foi contratado VPN/VPS nem gerado tráfego pago para os testes.

## Publicação ainda pendente

O GitHub Pages já tem o domínio associado, mas o workflow de publicação ficou aguardando runner. A checagem real de `https://arturfg.dev/en/` retornou **404 da origem GitHub**, encaminhado pela Cloudflare, sem erro TLS 526. A infraestrutura de edge funcional não comprova que a aplicação foi publicada.

O certificado nativo do Pages e seu indicador `https_enforced` ainda não estavam disponíveis na última consulta; o Universal SSL no edge está ativo e Full (strict) foi mantido. Após o deploy, verificar as duas páginas, assets, PDFs, sitemap e 404 real; habilitar HTTPS nativo do Pages quando disponível. Não mudar para Flexible nem remover validação TLS para contornar falhas.

A verificação de propriedade do domínio na conta GitHub exige o desafio TXT correto fornecido pelo GitHub. Nenhum valor foi inventado e nenhum TXT arbitrário foi adicionado. Manter a associação do domínio ao repositório e concluir a verificação na conta quando o desafio estiver disponível.

## Operação e rollback

Consultar a configuração autenticada com a CLI; não colocar tokens no repositório, em argumentos públicos ou no workflow. A sessão local já possuía autenticação. Snapshots anteriores foram mantidos somente em arquivos locais restritos em `/tmp/`, sem versionar registros de e-mail ou configuração da conta. Para manutenção futura, gerar novo backup antes de editar.

```sh
cloudflare zones list --name arturfg.dev
cloudflare dns records list --zone arturfg.dev --proxied=true
cloudflare dns records list --zone arturfg.dev --proxied=false
cloudflare zones settings get ssl --zone arturfg.dev
cloudflare zones settings get always_use_https --zone arturfg.dev
cloudflare zones settings get min_tls_version --zone arturfg.dev
cloudflare rulesets entrypoint get http_request_firewall_custom --zone arturfg.dev
cloudflare rulesets entrypoint get http_request_dynamic_redirect --zone arturfg.dev
```

Para desfazer o bloqueio, localizar **somente** a regra com referência `portfolio_geo_block_ru_vn` e definir `enabled: false`; não remover regras de terceiros. Para o redirect, usar a referência `portfolio_www_to_apex`. Se for necessário desligar proxy durante manutenção, manter os mesmos destinos DNS e lembrar que isso desativa as proteções do edge. Só oferecer acesso direto depois de validar o certificado da origem. Não reverter TLS para Flexible.

Revisar eventos de segurança antes de ampliar países. Não aumentar o plano nem habilitar add-ons para ultrapassar cotas sem autorização explícita do titular. O preço zero verificado refere-se às configurações feitas na Cloudflare; não altera renovação do domínio ou serviços preexistentes em outros provedores.

## Referências oficiais

- [WAF custom rules: planos e limites](https://developers.cloudflare.com/waf/custom-rules/).
- [Bots reconhecidos: cf.client.bot](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.client.bot/).
- [CNAME flattening](https://developers.cloudflare.com/dns/cname-flattening/).
- [Full (strict)](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/).
- [Redirects e cotas por plano](https://developers.cloudflare.com/rules/url-forwarding/).
