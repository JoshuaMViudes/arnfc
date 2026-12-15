# Áurea — estúdio digital

Protótipo responsivo para apresentar uma solução de presença digital a pequenos negócios. O ponto de partida veio da ideia discutida no chat: não vender um plano chamado “Delivery” para todos, mas organizar as soluções por necessidade e adaptar a experiência para cada segmento.

## Rodar localmente

É um site estático, sem etapa de build ou dependências:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. Para hospedar como site estático, publique a raiz do repositório em um host compatível. O formulário e a prévia são demonstrações no navegador; ainda não há banco de dados, autenticação, publicação automática de sites, IA conectada, painel administrativo real, pedidos nem agendamentos persistidos.

## O que já dá para testar

- Site institucional da Áurea com navegação responsiva.
- Prévia de vitrine que muda entre moda, gastronomia, barbearia, serviços e outros negócios.
- Três composições visuais e cinco paletas de demonstração.
- Formulário local de briefing: nome, segmento, cidade, WhatsApp, objetivo e plano. Ao enviar, ele personaliza a prévia e mostra um botão para enviar o resumo ao WhatsApp.
- O destino do WhatsApp é configurado no começo de `app.js` (`config.whatsapp`). Está preenchido com o número informado anteriormente; confirme ou troque antes de publicar.

## Planos em revisão

A tabela visível é uma proposta inicial, não preço comercial final. O relatório estratégico atualizado, com custos, campanha de lançamento e análise do plano Hostinger, está em [`relatorio-oportunidade-familia.html`](relatorio-oportunidade-familia.html). Todas as opções propostas incluem uma placa NFC + QR por estabelecimento. O protótipo ainda não entrega painel, pedidos, publicação automática ou AR; essas funções não devem ser vendidas como prontas.

## Identidade e custos

**Descrição curta:** A Áurea é um estúdio digital de Marília que ajuda negócios locais a organizar sua presença online com clareza, cuidado visual e soluções acessíveis ao momento de cada um — do primeiro catálogo ao cardápio de um restaurante.

**Assinatura:** “A ponte entre negócios e pessoas”. A proposta cromática usa azul-marinho `#263746`, carvão `#282a2b`, marfim `#f6f0e6`, pedra `#c9b99f` e cobre `#b46c4b` (com uma variação escura para textos pequenos), sem verde. A logo foi simplificada para uma ponte de calçamento vista de cima, com um trecho em obra e o nome sobre o tabuleiro — ainda é uma direção visual proposta, não uma cor que a usuária confirmou ter escolhido. O azul comunica confiança e estrutura; o cobre traz calor humano e ofício; marfim e pedra mantêm o conjunto acessível e remetem à alvenaria da ponte. CTAs e benefícios são priorizados com hierarquia clara, sem inventar avaliações ou escassez. Os preços e os resultados da viabilidade são hipóteses para discussão; confira os detalhes e limites no próprio site antes de tratar como proposta comercial.

## Arquivos

- `index.html` — conteúdo, seções, apresentação de marca, comparação de custos e formulário.
- `styles.css` — visual responsivo, paleta e temas interativos da prévia.
- `app.js` — dados de segmentos e interações do protótipo.
- `public/aurea-logo-ponte.svg` — assinatura principal horizontal.
- `public/aurea-logo-ponte-inversa.svg` e `public/aurea-logo-ponte-monocromatica.svg` — versões para fundo escuro e impressão de uma cor.
- `public/aurea-simbolo-ponte.svg` e as versões inversa/monocromática — símbolo isolado para avatar, favicon ou marca d’água.
- `public/images/boutique-hero.jpg` — imagem editorial gerada para a demonstração visual.
- `aurea-apresentacao/` — versão detalhada dos planos, hipóteses de custo, mercado de Marília, cobrança e renovação provisória.
- `aurea-apresentacao/relatorio-mercado-marilia.md` — recorte de mercado, fontes, funil hipotético e riscos para a primeira prospecção local.
