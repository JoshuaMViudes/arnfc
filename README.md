# Áurea — estúdio digital

Projeto Áurea: proposta de estúdio digital para pequenos negócios, começando por uma placa física NFC + QR obrigatória que conduz a uma vitrine própria e ao contato direto. A intenção é gerar receita com a implantação da placa e mensalidades acessíveis de sites/catálogos por segmento, ampliadas por funções úteis; o retorno precisa ser validado em pilotos, sem prometer mais vendas. O site atual é uma apresentação e protótipo estático — não é ainda um construtor multiempresa operacional.

## Rodar localmente

É um site estático, sem etapa de build ou dependências:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. Para hospedar como site estático, publique a raiz do repositório em um host compatível. O formulário e a prévia são demonstrações no navegador; ainda não há banco de dados, autenticação, publicação automática de sites, IA conectada, chatbot automático no WhatsApp, painel administrativo real, pedidos nem agendamentos persistidos.

## O que já dá para testar

- Site institucional da Áurea com navegação responsiva.
- Prévia de vitrine que muda entre moda, gastronomia, barbearia, serviços e outros negócios.
- Três composições visuais e cinco paletas de demonstração.
- Formulário local de briefing: nome, segmento, cidade, WhatsApp, objetivo e plano. Ao enviar, ele personaliza a prévia e mostra um botão para enviar o resumo ao WhatsApp.
- O destino do WhatsApp é configurado no começo de `app.js` (`config.whatsapp`). Está preenchido com o número informado anteriormente; confirme ou troque antes de publicar.

## Planos em revisão

A apresentação detalhada em `aurea-apresentacao/` compara somente três pacotes progressivos por segmento; os planos gerais foram removidos para evitar duplicidade. Cada nicho — alimentação, varejo, beleza/serviços e misto — tem três preços e cotas próprios. Os cards listam mais entregáveis e uma tabela compara benefícios por nicho. A experiência deve ser mobile-first em todos os nichos; o padrão visual profissional vale para todos os níveis. A seção de exemplos inclui uma loja-conceito de moda com visual editorial premium, busca, filtros, ordenação, favoritos e simulação local de consulta; é um protótipo, sem catálogo real, estoque conectado ou checkout. Todos são escopos propostos, ainda não lançados. Nova direção de planejamento: uma placa física NFC + QR passa a ser obrigatória por site parceiro (estimativa provisória de R$49,90 + frete; custo de fornecedor ainda não cotado), e “Avaliar” deve aparecer entre as primeiras opções de cada site, abrindo diretamente o perfil público do parceiro. Cada nicho agora tem três níveis propostos, com cotas/benefícios progressivos; o simulador acompanha os três níveis do nicho escolhido e mostra faturamento mensal, cobrança inicial, custos e saldo parcial anual para 1–100 clientes ativos; a configuração assistida opcional não cobrada ainda conserva seu custo de trabalho estimado. A assistência de configuração segue opcional. Está prevista uma experiência guiada de criação, inspirada na facilidade de escolha do Wix, com pelo menos 20 layouts distintos para cada nicho inicial; ainda não foi implementada. Checkout, painel, chatbot de WhatsApp, agenda automática e KDS continuam futuros. A proposta do bot fica somente no plano mais completo, sem adicional mensal na hipótese atual: versão guiada sem IA, limite futuro de até 1.000 respostas automáticas enviadas pelo bot/mês; mensagens recebidas dos clientes não contam, painel de contador e horários programáveis. Respostas enviadas pela empresa podem gerar tarifa da plataforma. Catálogo/estoque só será conectado em lojas compatíveis. Nada disso está implementado. Provador virtual, guias assistidos de tamanho e recursos de IA/3D/AR também são explorações futuras, sinalizadas como não incluídas e sem prazo ou preço definido; a simulação de roupas requer consentimento e validação de privacidade. As ideias em estudo dos cards compõem o roadmap do plano mais completo de cada segmento, sem torná-las funções ativas ou garantidas; custos, prazo e viabilidade ainda precisam ser validados. Os valores e a viabilidade são hipóteses, não oferta aprovada; a margem não inclui ainda o custo real da placa.

O relatório estratégico anterior está em [`relatorio-oportunidade-familia.html`](relatorio-oportunidade-familia.html). A pesquisa e as premissas atualizadas para Marília estão em [`aurea-apresentacao/relatorio-mercado-marilia.md`](aurea-apresentacao/relatorio-mercado-marilia.md).

## Identidade e custos

**Descrição curta:** A Áurea é um estúdio digital de Marília que parte de uma placa NFC + QR obrigatória e cria uma vitrine própria para cada parceiro, com link de avaliação em destaque, catálogo e contato. Mensalidades e funções complementares são a receita recorrente planejada; isso ainda precisa ser validado com comerciantes e custos reais.

**Assinatura:** “A ponte entre negócios e pessoas”. Paleta definida para o protótipo: marfim `#F6F2EA`, branco quente `#FFFCF6`, carvão `#252A2B`, azul-petróleo `#26363A`, dourado fosco `#AE9365` e terracota `#A65F46`, com modo claro/escuro. O portal planejado terá no mínimo 20 layouts por nicho e avaliação em destaque; hierarquia, legibilidade, acessibilidade e confiança serão critérios de design a testar — não alegações comprovadas de conversão. Preços e viabilidade continuam hipóteses.

## Arquivos

- `index.html` — conteúdo, seções, apresentação de marca, comparação de custos e formulário.
- `styles.css` — visual responsivo, paleta e temas interativos da prévia.
- `app.js` — dados de segmentos e interações do protótipo.
- `public/aurea-logo-ponte.svg` — assinatura principal horizontal.
- `public/aurea-logo-ponte-inversa.svg` e `public/aurea-logo-ponte-monocromatica.svg` — versões para fundo escuro e impressão de uma cor.
- `public/aurea-simbolo-ponte.svg` e as versões inversa/monocromática — símbolo isolado para avatar, favicon ou marca d’água.
- `public/images/boutique-hero.jpg` — imagem editorial gerada para a demonstração visual.
- `aurea-apresentacao/` — apresentação de planejamento detalhada, pacotes específicos por área, cálculo com/sem implantação, ideias de funções úteis e estudos vetoriais de logo.
- `aurea-apresentacao/assets/aurea-logo-ponte.svg`, `aurea-logo-selo.svg` e `aurea-logo-arco.svg` — caminhos de identidade em SVG, com links de download na seção Logo da apresentação.
- `aurea-apresentacao/assets/shop-product-*.jpg` — imagens conceituais geradas para a demonstração visual da loja premium; não representam produtos reais.
- `aurea-apresentacao/relatorio-mercado-marilia.md` — recorte de mercado, fontes, funil hipotético, preços propostos, pagamentos, renovação e prioridades de produto.
