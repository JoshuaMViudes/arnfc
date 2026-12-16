const salesWhatsApp='5514988173958';
const sectorNames={food:'Alimentação',retail:'Varejo',services:'Beleza e serviços',mixed:'Negócio misto'};
const sectorContent={
  food:{copy:'Escolha o volume de cardápio e organização que combina com a operação. Todo pedido continua confirmado manualmente pelo estabelecimento.'},
  retail:{copy:'Compare o tamanho da vitrine e os recursos de apresentação. Variações e disponibilidade são informativas e atualizadas manualmente.'},
  services:{copy:'Selecione o espaço para serviços e portfólio. Pedidos de orçamento/horário vão ao WhatsApp; não há agenda automática.'},
  mixed:{copy:'Combine duas frentes no mesmo site, com limites crescentes de fichas. Contato e dados do negócio são compartilhados.'}
};
const areaPackages={
  food:{
    plans:[
      {name:'Menu Essencial',price:'R$ 39,90',tag:'COMEÇAR COM CLAREZA',cap:'Até 20 itens · 1 cardápio',fit:'Para cafés, lanchonetes e restaurantes pequenos que precisam apresentar o essencial.',features:['Página responsiva com nome e identidade visual escolhidos pelo estabelecimento; endereço web personalizado sujeito à disponibilidade do domínio','Perfil do negócio com horário, localização, contato e redes informadas','Até 20 pratos/bebidas com nome, descrição, preço e fotos enviadas','Itens organizados em categorias do cardápio','Atalho “Avaliar” em destaque, ligado diretamente ao perfil público','Botão para conversar e pedir pelo WhatsApp','Uma placa física NFC + QR obrigatória por parceria; cobrança única separada','Atualização de itens e confirmação de pedidos feitas manualmente']},
      {name:'Menu Completo',price:'R$ 69,90',tag:'MAIS VARIEDADE',cap:'Até 60 itens · 1 cardápio',fit:'Para casas com mais opções, seções e destaques para organizar.',features:['Tudo do Menu Essencial','Até 60 itens — mais 40 que o nível de entrada','Categorias ampliadas para separar refeições, bebidas e acompanhamentos','Área de destaques e combos sazonais, atualizados pelo negócio','Campo informativo para ingredientes e alergênicos preenchido pelo parceiro','Texto de WhatsApp pode incluir referência ao item escolhido','Mais espaço para descrições e apresentação do cardápio','Pedidos, disponibilidade e alterações ainda são confirmados manualmente'],future:[]},
      {name:'Menu Pro',price:'R$ 109,90',tag:'DUAS FRENTES DE CARDÁPIO',cap:'Até 120 itens · até 2 áreas',fit:'Para cardápios amplos ou duas frentes de alimentação no mesmo site.',features:['Tudo do Menu Completo','Até 120 itens — mais 60 que o nível intermediário','Até 2 áreas/cardápios com navegação separada','Destaques, combos e categorias organizados por área','Mais espaço para menus sazonais e informações de cada frente','Mensagem de WhatsApp com referência ao item e à área','Informações do negócio compartilhadas entre as duas áreas','Sem checkout, integração de cozinha, controle de estoque ou KDS'],planned:['Bot guiado sem IA previsto como benefício deste plano: configurável pelo estabelecimento (horários, cardápio, perguntas e respostas aprovadas), com encaminhamento humano. Limite proposto: 1.000 respostas automáticas enviadas pelo bot/mês; mensagens recebidas não contam. Painel futuro mostra o contador e permite programar horários/pausas. QR de conexão, quando aplicável, vem do fluxo oficial da Meta, separado do QR da placa. Como conceito, sem pressupor pedidos automáticos ativos.'],future:['Rascunhos de descrições com IA a partir de informações fornecidas pelo restaurante, sempre revisados pelo estabelecimento; IA não deve inventar preços, ingredientes ou alergênicos.','Visualização 3D/AR de alguns pratos selecionados, condicionada à produção de modelos e à validação de custo e compatibilidade.']}
    ],
    comparison:[['Limite de cardápio','Até 20 itens','Até 60 itens · +40','Até 120 itens · +60'],['Categorias e seções','Categorias essenciais','Categorias ampliadas + combos/destaques','Organização de até 2 áreas'],['Página e informações','Página responsiva, horário, mapa e contato','Inclui Essencial + mais espaço de apresentação','Inclui Completo + navegação por área'],['Fotos e conteúdo','Fotos por item, fornecidas pelo parceiro','Mais itens e campo informativo de ingredientes/alergênicos','Mais capacidade para fotos, menus e seções sazonais'],['WhatsApp','Contato direto; pedido confirmado manualmente','Referência ao item escolhido no texto','Referência ao item e à área no texto'],['Atalho “Avaliar”','Em destaque · link direto ao perfil público','Incluído · sem filtro de notas','Incluído · sem filtro de notas'],['Áreas no site','1 cardápio','1 cardápio','Até 2 cardápios/áreas'],['Placa física NFC + QR','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte'],['Assistente WhatsApp','Não incluído','Não incluído','Previsto neste plano: bot guiado, até 1.000 respostas automáticas/mês, contador, horários e encaminhamento humano; em uma possível versão futura'],['Operação que não está incluída','Checkout, estoque, pedido automático ou KDS','Checkout, estoque, pedido automático ou KDS','Checkout, estoque, pedido automático ou KDS']]
  },
  retail:{
    plans:[
      {name:'Vitrine Essencial',price:'R$ 39,90',tag:'COMEÇAR COM CLAREZA',cap:'Até 20 produtos · 1 vitrine',fit:'Para mostrar uma seleção enxuta e facilitar o primeiro contato.',features:['Vitrine mobile-first com layout editorial profissional, identidade visual combinada e apresentação de alto padrão','Perfil da loja com horário, localização, contato e redes informadas','Até 20 produtos com nome, descrição, preço e fotos enviadas','Produtos organizados em categorias essenciais','Atalho “Avaliar” em destaque, ligado diretamente ao perfil público','Botão de WhatsApp para dúvidas e consulta de disponibilidade','Uma placa física NFC + QR obrigatória por parceria; cobrança única separada','Estoque, tamanhos, cores e disponibilidade são informativos e manuais']},
      {name:'Vitrine Ampliada',price:'R$ 69,90',tag:'MAIS CATÁLOGO',cap:'Até 70 produtos · 1 vitrine',fit:'Para lojas com mais variedade, coleções e destaques.',features:['Tudo da Vitrine Essencial','Até 70 produtos — mais 50 que o nível de entrada','Mais categorias para organizar linhas e coleções','Variações simples de tamanho/cor apresentadas na ficha','Seção de coleção e produtos em destaque','Mensagem de WhatsApp pode citar o produto escolhido','Mais espaço para fotos e descrições enviadas pela loja','Estoque e disponibilidade seguem atualização manual'],future:[]},
      {name:'Vitrine Pro',price:'R$ 109,90',tag:'DUAS FRENTES DE VAREJO',cap:'Até 140 produtos · até 2 áreas',fit:'Para catálogos amplos ou duas linhas de produto no mesmo site.',features:['Tudo da Vitrine Ampliada','Até 140 produtos — mais 70 que o nível intermediário','Até 2 áreas/coleções com navegação separada','Destaques e coleções organizados por frente','Mais espaço para campanhas e coleções sazonais','Mensagem de WhatsApp pode identificar produto e área','Informações da loja compartilhadas entre as duas áreas','Sem checkout, pagamento, entrega ou controle de estoque'],planned:['Bot guiado sem IA previsto como benefício deste plano: até 1.000 respostas automáticas/mês, painel de contador, horário programável e encaminhamento humano. Mensagens recebidas dos clientes não contam; cada resposta enviada pelo bot conta. Catálogo/estoque integrado só em lojas compatíveis. Conceito para uma possível versão futura; custos a validar.'],future:['Guia de tamanho baseado nas medidas reais de cada peça; medidas da pessoa seriam opcionais — não pedir peso como requisito.','IA para rascunhar descrições e sugerir combinações usando apenas o catálogo da loja, com revisão humana antes de publicar.','Provador visual experimental por IA/AR, opcional e ilustrativo, com foto apenas mediante consentimento explícito, processamento e descarte definidos; sem promessa de caimento exato e sujeito a validação de privacidade e custo.','Filtros por tamanho, cor, categoria e preço, variações selecionadas na mensagem de WhatsApp e métricas agregadas de interesse, sem rastrear identidade do visitante.']}
    ],
    comparison:[['Limite de catálogo','Até 20 produtos','Até 70 produtos · +50','Até 140 produtos · +70'],['Categorias e seções','Categorias essenciais','Categorias ampliadas + coleções','Organização de até 2 áreas'],['Página e informações','Página responsiva, horário, mapa e contato','Inclui Essencial + mais espaço de apresentação','Inclui Ampliada + navegação por área'],['Fotos e destaques','Fotos por produto, fornecidas pela loja','Coleções e produtos em destaque','Destaques e campanhas por área'],['WhatsApp','Contato direto para dúvidas','Referência ao produto escolhido no texto','Referência ao produto e área no texto'],['Atalho “Avaliar”','Em destaque · link direto ao perfil público','Incluído · sem filtro de notas','Incluído · sem filtro de notas'],['Estoque e variações','Variações informativas · estoque manual','Tamanho/cor informativos · estoque manual','Sem estoque ou pagamento integrados'],['Placa física NFC + QR','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte'],['Assistente WhatsApp','Não incluído','Não incluído','Previsto neste plano: bot guiado, até 1.000 respostas automáticas/mês e painel; estoque online depende de integração compatível; em uma possível versão futura'],['Operação que não está incluída','Checkout, pagamento ou entrega','Checkout, pagamento ou entrega','Checkout, pagamento, entrega ou estoque']]
  },
  services:{
    plans:[
      {name:'Perfil Essencial',price:'R$ 29,90',tag:'COMEÇAR COM CLAREZA',cap:'Até 10 serviços · 1 perfil',fit:'Para profissionais que precisam explicar o básico e receber contatos.',features:['Página responsiva com nome e identidade visual escolhidos pelo estabelecimento; endereço web personalizado sujeito à disponibilidade do domínio','Perfil com horário, localização, contato e redes informadas','Até 10 serviços com descrição e preço inicial informado','Atalho “Avaliar” em destaque, ligado diretamente ao perfil público','Botão de WhatsApp para solicitar orçamento ou consultar horário','Espaço para orientações essenciais do atendimento','Uma placa física NFC + QR obrigatória por parceria; cobrança única separada','O profissional recebe e confirma cada solicitação manualmente']},
      {name:'Portfólio',price:'R$ 49,90',tag:'MAIS APRESENTAÇÃO',cap:'Até 40 serviços · portfólio',fit:'Para apresentar mais opções e exemplos do trabalho.',features:['Tudo do Perfil Essencial','Até 40 serviços ou destaques — mais 30 fichas','Seções para organizar tipos de serviço','Portfólio com fotos e descrições fornecidas pelo profissional','Atalhos de WhatsApp para orçamento e consulta de horário','Mais espaço para explicar etapas e diferenciais do atendimento','Atalho de avaliação permanece visível e sem filtro','Sem confirmação automática de horários'],future:[]},
      {name:'Estúdio Pro',price:'R$ 79,90',tag:'ESPECIALIDADES SEPARADAS',cap:'Até 80 serviços · até 2 áreas',fit:'Para profissionais com especialidades ou frentes de atendimento distintas.',features:['Tudo do Portfólio','Até 80 fichas — mais 40 que o nível intermediário','Até 2 áreas/especialidades no mesmo site','Portfólios e destaques organizados por especialidade','Mais espaço para perguntas frequentes e preparo pré-atendimento','Contato de WhatsApp pode indicar a área escolhida','Informações profissionais compartilhadas entre as áreas','Agenda e confirmação continuam manuais; sem reservas automáticas'],planned:['Bot guiado sem IA previsto como benefício deste plano: até 1.000 respostas automáticas/mês, contador e horários programáveis, com encaminhamento ao profissional. Mensagens recebidas não contam; respostas enviadas contam. Conceito para uma possível versão futura; custos a validar.'],future:['Rascunhos de textos de serviços com IA, revisados pelo profissional antes de qualquer publicação.','Simulação visual conceitual de estilos, cortes ou cores com IA a partir de foto, somente após avaliação técnica, privacidade e consentimento explícito; não é diagnóstico nem garantia de resultado.']}
    ],
    comparison:[['Limite de conteúdo','Até 10 serviços','Até 40 serviços · +30','Até 80 serviços · +40'],['Organização','1 perfil · seções essenciais','Seções por tipo de serviço','Navegação por até 2 especialidades'],['Página e informações','Página responsiva, horário, mapa e contato','Inclui Essencial + portfólio','Inclui Portfólio + navegação por área'],['Fotos e portfólio','Fotos fornecidas pelo profissional','Portfólio com fotos e descrições','Destaques organizados por especialidade'],['WhatsApp','Contato direto para orçamento/horário','Atalho por serviço · confirmação manual','Atalho por área · confirmação manual'],['Atalho “Avaliar”','Em destaque · link direto ao perfil público','Incluído · sem filtro de notas','Incluído · sem filtro de notas'],['Agenda','Solicitações confirmadas manualmente','Solicitações confirmadas manualmente','Sem agenda automática'],['Placa física NFC + QR','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte'],['Assistente WhatsApp','Não incluído','Não incluído','Previsto neste plano: bot guiado, até 1.000 respostas automáticas/mês, horários e encaminhamento humano; em uma possível versão futura'],['Operação que não está incluída','Agenda e confirmação automáticas','Agenda e confirmação automáticas','Agenda e confirmação automáticas']]
  },
  mixed:{
    plans:[
      {name:'Duas Frentes',price:'R$ 59,90',tag:'DUAS ÁREAS · ESSENCIAL',cap:'Até 40 fichas · 2 áreas',fit:'Para combinar duas atividades pequenas no mesmo site.',features:['Página responsiva com duas seções de negócio','Até 20 fichas para cada uma das duas frentes','Categorias separadas para manter cada atividade clara','Horário, localização e contatos compartilhados','Atalho “Avaliar” em destaque, ligado diretamente ao perfil público','Botão de WhatsApp para falar com o negócio','Uma placa física NFC + QR obrigatória por parceria; cobrança única separada','As duas frentes compartilham o site; operação e atualização manuais']},
      {name:'Duas Frentes Plus',price:'R$ 79,90',tag:'MAIS COTA · 2 ÁREAS',cap:'Até 80 fichas · 2 áreas',fit:'Para duas atividades com maior variedade de produtos ou serviços.',features:['Tudo de Duas Frentes','Até 40 fichas em cada área — mais 40 no total','Seções e destaques próprios para cada atividade','Mais espaço para fotos, categorias e descrições','Mensagens de WhatsApp podem indicar a frente escolhida','Atalho “Avaliar” permanece em destaque para o mesmo perfil público','Informações de horário, endereço e contato continuam compartilhadas','Atualização do conteúdo feita manualmente'],future:[]},
      {name:'Casa Completa',price:'R$ 109,90',tag:'MAIOR ESTRUTURA · 2 ÁREAS',cap:'Até 140 fichas · 2 áreas',fit:'Para operações mistas com duas frentes e catálogos maiores.',features:['Tudo de Duas Frentes Plus','Até 70 fichas em cada área — mais 60 no total','Organização ampliada de categorias e destaques por frente','Mais espaço para fotos, descrições e linhas sazonais','Contato de WhatsApp pode incluir referência a área e ficha','Navegação separada para facilitar a leitura das duas atividades','Mesmo perfil, localização e contato compartilhados','Confirmar volume de atualização e suporte antes de ofertar'],planned:['Bot guiado sem IA previsto como benefício deste plano: até 1.000 respostas automáticas/mês nas duas frentes, contador, horários programáveis e encaminhamento humano. Mensagens recebidas não contam. Conceito para uma possível versão futura; custos a validar.'],future:['Assistente de IA para rascunhar textos de cada frente a partir das informações do parceiro; revisão e aprovação do negócio seriam obrigatórias.','Recursos visuais 3D/AR apenas para produtos em que realmente agreguem valor, após avaliar o segmento escolhido e os custos.']}
    ],
    comparison:[['Limite de conteúdo','Até 40 fichas · 20 por área','Até 80 fichas · 40 por área','Até 140 fichas · 70 por área'],['Organização','Duas áreas e categorias básicas','Categorias e destaques por frente','Navegação e destaques ampliados'],['Página e informações','Página responsiva; contato e endereço compartilhados','Inclui Duas Frentes + mais espaço','Inclui Plus + mais organização'],['Fotos e conteúdo','Fotos por ficha, enviadas pelo parceiro','Mais fotos e descrições por frente','Mais espaço para linhas sazonais'],['WhatsApp','Contato direto e compartilhado','Mensagem pode indicar área','Mensagem pode indicar área e ficha'],['Atalho “Avaliar”','Em destaque · link direto ao perfil público','Incluído · sem filtro de notas','Incluído · sem filtro de notas'],['Áreas no site','2 áreas','2 áreas','2 áreas'],['Placa física NFC + QR','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte','Obrigatória · cobrança única estimada à parte'],['Assistente WhatsApp','Não incluído','Não incluído','Previsto neste plano: bot guiado para duas frentes, até 1.000 respostas automáticas/mês, contador e horários; em uma possível versão futura'],['Operação que não está incluída','Sistemas independentes, estoque ou checkout','Sistemas independentes, estoque ou checkout','Sistemas independentes, estoque ou checkout']]
  }
};
const supportByTier=[5,10,20];
const $=(selector,root=document)=>root.querySelector(selector);const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
function renderAreaComparison(key='food'){
  const table=$('#area-comparison');if(!table)return;
  const plans=areaPackages[key].plans;
  table.className='area-compare-table';
  const sectorLabel=sectorNames[key]||'negócios locais';
  table.innerHTML=`<caption class="sr-only">Comparação dos planos propostos para ${sectorLabel}</caption><thead><tr><th scope="col">Benefício / escopo</th>${plans.map(item=>`<th scope="col">${item.name}<small>${item.price}/mês</small></th>`).join('')}</tr></thead><tbody>${areaPackages[key].comparison.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map(value=>`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>`;
  const status=$('#area-comparison-status');if(status)status.textContent=`Comparação atualizada para ${sectorLabel}.`;
}
function updateProfitPlanLabels(key='food'){
  $$('.profit-card[data-profit-plan]').forEach((card,index)=>{
    const item=areaPackages[key].plans[index];if(!item)return;
    const numericPrice=Number(item.price.replace(/[^0-9,]/g,'').replace(',','.'));
    card.dataset.price=String(numericPrice);card.dataset.supportMinutes=String(supportByTier[index]);
    const tier=card.querySelector('[data-profit-tier]'),name=card.querySelector('[data-profit-name]'),price=card.querySelector('[data-profit-price]'),cap=card.querySelector('[data-profit-cap]');
    if(tier)tier.textContent=`NÍVEL ${index+1}`;if(name)name.textContent=item.name;if(price)price.textContent=`${item.price}/mês`;if(cap)cap.textContent=item.cap;
  });
  $$('[data-profit-sector]').forEach(button=>{const selected=button.dataset.profitSector===key;button.setAttribute('aria-pressed',String(selected))});
  const summary=$('#profit-sector-summary');if(summary)summary.textContent=`Estimativa para ${sectorNames[key]}: ${areaPackages[key].plans.map(item=>`${item.name} (${item.price}/mês)`).join(' · ')}. Os limites e o que cada pacote inclui variam por nicho.`;
}
function cumulativePackageFeatures(plans,index){
  const features=[],seen=new Set();
  for(let tier=0;tier<=index;tier++){
    for(const feature of plans[tier].features){
      if(/^Tudo (?:do|da|de) /i.test(feature)||/^Até \d+ (?:itens|produtos|serviços|fichas|pratos)/i.test(feature))continue;
      if(seen.has(feature))continue;
      seen.add(feature);features.push({text:feature,tier});
    }
  }
  return features;
}
function renderAreaPackages(key='food'){
  const plans=areaPackages[key].plans,grid=$('#area-package-grid');
  if(grid)grid.innerHTML=plans.map((item,index)=>{
    const features=cumulativePackageFeatures(plans,index),previousCount=index?cumulativePackageFeatures(plans,index-1).length:0;
    const list=features.map((feature,featureIndex)=>`${index>0&&featureIndex===previousCount?`<li class="area-package-divider">TUDO DO NÍVEL ANTERIOR +</li>`:''}<li class="${feature.tier<index?'area-package-inherited':'area-package-added'}">${feature.text}</li>`).join('');
    const message=`Olá! Vi a proposta da Áurea e gostaria de conversar sobre um possível piloto.\nSegmento: ${sectorNames[key]}\nPacote de interesse: ${item.name}\nMensalidade indicativa: ${item.price}\nSei que o escopo e os valores ainda serão confirmados antes de qualquer contratação.`;
    const whatsappUrl=`https://wa.me/${salesWhatsApp}?text=${encodeURIComponent(message)}`;
    const plannedBlock=item.planned?.length?`<aside class="area-package-future area-package-planned"><b>VISÃO PROPOSTA PARA O PLANO MAIS COMPLETO</b><ul>${item.planned.map(feature=>`<li>${feature}</li>`).join('')}</ul><small>Na simulação, o preço mensal do plano permanece o mesmo; implementação e custos operacionais são premissas para validação.</small></aside>`:'';
    const futureBlock=item.future?.length?`<aside class="area-package-future"><b>POSSIBILIDADES FUTURAS · APRESENTAÇÃO CONCEITUAL</b><ul>${item.future.map(feature=>`<li>${feature}</li>`).join('')}</ul><small>Ideias ilustrativas para uma possível evolução deste plano. Tecnologia, custos, privacidade e escopo precisariam ser validados.</small></aside>`:'';
    return `<article class="area-package-card area-package-card-${index+1}${index===1?' area-package-featured':''}"><div class="area-package-top"><span><b class="area-package-tier">NÍVEL 0${index+1}</b> · ${item.tag}</span><strong>${item.price}<small>/ mês</small></strong></div><h4>${item.name}</h4><b class="area-cap">${item.cap}</b><p class="area-package-fit">${item.fit}</p><ul class="area-package-features">${list}</ul>${plannedBlock}${futureBlock}<a class="area-package-cta" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp sobre ${item.name}">Conversar sobre este pacote <span aria-hidden="true">↗</span></a></article>`;
  }).join('');
  const plan=$('#sector-plan'),copy=$('#sector-copy');if(plan)plan.textContent=`${plans[0].name} · ${plans[0].price}/mês`;if(copy)copy.textContent=sectorContent[key].copy;
  renderAreaComparison(key);updateProfitPlanLabels(key);
}
renderAreaPackages();
const sectorButtons=$$('.sector-buttons button');
sectorButtons.forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.sector;if(!areaPackages[key])return;
  sectorButtons.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected))});
  renderAreaPackages(key);updateProfit();
}));
$$('[data-profit-sector]').forEach(button=>button.addEventListener('click',()=>{
  const sectorButton=sectorButtons.find(item=>item.dataset.sector===button.dataset.profitSector);
  sectorButton?.click();
}));
const menuButton=$('.nav-menu'),nav=$('.topbar nav');
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Abrir navegação':'Fechar navegação');nav?.classList.toggle('nav-open',!open);menuButton.textContent=open?'☰':'×'});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('nav-open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰'}));
// Three equal-width sets guarantee the horizontal reel always has another set entering the viewport.
const reel=$('.loop-reel'),track=$('.loop-track'),toggle=$('.loop-toggle');
if(track){const first=track.querySelector('.loop-group');while(track.querySelectorAll('.loop-group').length<3){const clone=first.cloneNode(true);clone.setAttribute('aria-hidden','true');track.append(clone)}}
toggle?.addEventListener('click',()=>{const paused=reel.classList.toggle('loop-paused');toggle.setAttribute('aria-pressed',String(paused));toggle.innerHTML=paused?'Retomar movimento <span>▶</span>':'Pausar movimento <span>Ⅱ</span>'});
// Cost simulator based on published market references plus editable, quote-dependent fields.
const profitButtons=$$('.profit-controls [data-client-count]'),setupButtons=$$('.profit-mode [data-setup-mode]');
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}),requiredPlatePrice=49.90,assistedSetupPrice=39.90,assistedSetupMinutes=20;
let selectedClients=1,chargeSetup=false;
function numericField(id,fallback=0){const el=$(`#${id}`),value=Number(el?.value);return Number.isFinite(value)&&value>=0?value:fallback}
function costAssumptions(){
  const payment=$('#cost-payment'),option=payment?.options?.[payment.selectedIndex];
  return{hosting:numericField('cost-hosting',64.99),domainYear:numericField('cost-domain-year',40),coverDomain:$('#cost-domain-payer')?.value==='aurea',
    feeRate:Number(option?.dataset?.rate??.0099),feeFixed:Number(option?.dataset?.fixed??0),serviceRate:numericField('cost-service-rate',.035),toolsPerClient:numericField('cost-tools-client'),waPerClient:numericField('cost-wa-client'),waFixed:numericField('cost-wa-fixed'),waSetup:numericField('cost-wa-setup'),
    hourly:numericField('cost-hour',50),supportMinutes:[1,2,3].map((n,i)=>numericField(`cost-support-${n}`,supportByTier[i])),humanOverage:numericField('cost-human-overage'),plateCost:numericField('cost-plate'),shipping:numericField('cost-shipping')};
}
function updateSetupEquivalent(){
  const output=$('#setup-equivalent');if(!output)return;
  const plateTotal=requiredPlatePrice*selectedClients,assistanceTotal=chargeSetup?assistedSetupPrice*selectedClients:0,oneTime=plateTotal+assistanceTotal;
  output.textContent=`${selectedClients} ${selectedClients===1?'cliente selecionado':'clientes selecionados'}: cobrança da placa NFC + QR estimada em ${brl.format(plateTotal)} uma vez${chargeSetup?` + implantação assistida ${brl.format(assistanceTotal)} uma vez`:''}; total inicial ${brl.format(oneTime)}, sem frete. O valor de venda da placa não é o custo de compra; preencha a cotação nos campos abaixo.`;
}
function updateProfit(){
  const a=costAssumptions();
  $$('.profit-card[data-profit-plan]').forEach(card=>{
    const price=Number(card.dataset.price),count=selectedClients,index=card.dataset.profitPlan==='entry'?0:card.dataset.profitPlan==='middle'?1:2;
    const supportMinutes=a.supportMinutes[index],supportPerClient=supportMinutes/60*a.hourly;
    const monthlyGross=price*count,boardInvoice=requiredPlatePrice*count,setupRevenue=chargeSetup?assistedSetupPrice*count:0;
    const firstCharge=monthlyGross+boardInvoice+setupRevenue,monthlyHosting=a.hosting;
    const monthlyToolsCost=a.toolsPerClient*count,monthlySupportCost=supportPerClient*count,monthlyDomainCost=a.coverDomain?a.domainYear/12*count:0;
    const monthlyProviderCost=a.waPerClient*count+a.waFixed;
    // Conservative premium-tier scenario: assumes each bot uses its full 1,000 service-message allowance.
    const monthlyMetaCost=index===2?a.humanOverage*a.serviceRate*count:0;
    const monthlyFeeCost=monthlyGross*a.feeRate+a.feeFixed*count;
    const monthlyKnownCost=monthlyToolsCost+monthlySupportCost+monthlyDomainCost+monthlyProviderCost+monthlyMetaCost+monthlyFeeCost+monthlyHosting;
    const monthlyContribution=monthlyGross-monthlyKnownCost;
    const annualRecurring=monthlyGross*12,annualToolsCost=monthlyToolsCost*12,annualSupportCost=monthlySupportCost*12;
    const setupLabor=assistedSetupMinutes/60*a.hourly*count,annualGross=annualRecurring+setupRevenue+boardInvoice;
    const annualFeeCost=annualGross*a.feeRate+a.feeFixed*count*12;
    const annualDomainCost=a.coverDomain?a.domainYear*count:0;
    const annualProviderCost=(a.waPerClient*count+a.waFixed)*12+a.waSetup*count;
    const annualMetaCost=index===2?a.humanOverage*a.serviceRate*count*12:0;
    const annualPlateCost=(a.plateCost+a.shipping)*count;
    const serviceCost=annualToolsCost+annualSupportCost+annualDomainCost+annualProviderCost+annualMetaCost+annualFeeCost+setupLabor+annualPlateCost;
    const hostingAnnual=a.hosting*12,totalCost=serviceCost+hostingAnnual;
    // Annual contribution includes plate collections and subtracts their processing fees and actual purchase/shipping cost when entered.
    const contribution=annualGross-totalCost;
    const perClientAnnual=(price*a.feeRate*-1+price-a.toolsPerClient-supportPerClient-(a.coverDomain?a.domainYear/12:0)-a.waPerClient-(index===2?a.humanOverage*a.serviceRate:0))*12-a.feeFixed*12-a.waSetup-a.plateCost-a.shipping-(assistedSetupMinutes/60*a.hourly)+(chargeSetup?assistedSetupPrice*(1-a.feeRate):0);
    const annualFixed=hostingAnnual+a.waFixed*12,breakEven=perClientAnnual>0?Math.ceil(annualFixed/perClientAnnual):'—';
    card.querySelectorAll('[data-monthly-revenue]').forEach(node=>node.textContent=brl.format(monthlyGross));
    card.querySelector('[data-plate-invoice]').textContent=brl.format(boardInvoice);card.querySelector('[data-setup-invoice]').textContent=brl.format(setupRevenue);card.querySelector('[data-first-charge]').textContent=brl.format(firstCharge);
    card.querySelector('[data-monthly-cost]').textContent=brl.format(monthlyKnownCost);card.querySelector('[data-monthly-hosting]').textContent=brl.format(monthlyHosting);
    card.querySelector('[data-monthly-domain]').textContent=brl.format(monthlyDomainCost);card.querySelector('[data-monthly-provider]').textContent=brl.format(monthlyProviderCost);card.querySelector('[data-monthly-meta]').textContent=brl.format(monthlyMetaCost);
    card.querySelector('[data-monthly-tools]').textContent=brl.format(monthlyToolsCost);card.querySelector('[data-monthly-support]').textContent=brl.format(monthlySupportCost);card.querySelector('[data-monthly-fee]').textContent=brl.format(monthlyFeeCost);card.querySelector('[data-monthly-profit]').textContent=brl.format(monthlyContribution);
    card.querySelector('[data-annual-billings]').textContent=brl.format(annualGross);card.querySelector('[data-service-cost]').textContent=brl.format(serviceCost);card.querySelector('[data-annual-tools]').textContent=brl.format(annualToolsCost);
    card.querySelector('[data-annual-domain]').textContent=brl.format(annualDomainCost);card.querySelector('[data-annual-provider]').textContent=brl.format(annualProviderCost);card.querySelector('[data-annual-meta]').textContent=brl.format(annualMetaCost);card.querySelector('[data-annual-plate]').textContent=brl.format(annualPlateCost);
    card.querySelector('[data-annual-support]').textContent=brl.format(annualSupportCost);card.querySelector('[data-annual-fees]').textContent=brl.format(annualFeeCost);card.querySelector('[data-setup-labor]').textContent=brl.format(setupLabor);
    card.querySelector('[data-hosting-detail]').textContent=brl.format(hostingAnnual);card.querySelector('[data-hosting-cost]').textContent=brl.format(hostingAnnual);card.querySelector('[data-cost]').textContent=brl.format(totalCost);
    card.querySelector('[data-profit]').textContent=brl.format(contribution);card.querySelector('[data-breakeven]').textContent=String(breakEven);card.querySelector('[data-scenario-clients]').textContent=`${count} ${count===1?'cliente':'clientes'}`;
    card.classList.toggle('is-negative',contribution<0);
  });
  updateSetupEquivalent();
}
profitButtons.forEach(button=>button.addEventListener('click',()=>{profitButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));selectedClients=Number(button.dataset.clientCount);updateProfit()}));
setupButtons.forEach(button=>button.addEventListener('click',()=>{setupButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));chargeSetup=button.dataset.setupMode==='on';updateProfit()}));
$$('.cost-assumptions input,.cost-assumptions select').forEach(input=>{input.addEventListener('input',updateProfit);input.addEventListener('change',updateProfit)});
updateProfit();

// Appearance preference is local to this browser; default to the refined light palette.
const themeToggle=$('.theme-toggle');
function setTheme(theme){
  const dark=theme==='dark';document.body.dataset.theme=dark?'dark':'light';
  if(themeToggle){themeToggle.setAttribute('aria-pressed',String(dark));themeToggle.setAttribute('aria-label',dark?'Ativar modo claro':'Ativar modo escuro');themeToggle.innerHTML=`<span aria-hidden="true">${dark?'☼':'◐'}</span><b>Modo ${dark?'claro':'escuro'}</b>`}
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#171B1C':'#F6F2EA');
}
let savedTheme='light';try{savedTheme=localStorage.getItem('aurea-theme')||'light'}catch{}
setTheme(savedTheme);themeToggle?.addEventListener('click',()=>{const next=document.body.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('aurea-theme',next)}catch{}});

// Choose one of the two logo studies and reflect that choice across the brand marks.
const logoChoices={classic:{src:'assets/aurea-logo-classico.svg',alt:'Áurea — ponte clássica de três arcos'},modern:{src:'assets/aurea-logo-moderno.svg',alt:'Áurea — monograma contemporâneo em forma de ponte'}};
function selectLogo(key,save=true){
  const choice=logoChoices[key]||logoChoices.classic;
  document.querySelectorAll('.brand-logo').forEach(img=>{img.src=choice.src;img.alt=choice.alt});
  document.querySelectorAll('.logo-option').forEach(card=>card.classList.toggle('is-selected',card.dataset.logoOption===key));
  document.querySelectorAll('[data-select-logo]').forEach(button=>{const selected=button.dataset.selectLogo===key;button.setAttribute('aria-pressed',String(selected));button.textContent=selected?'Selecionada · Usar esta':'Selecionar esta'});
  if(save){try{localStorage.setItem('aurea-logo-choice',key)}catch{}}
}
let savedLogo='classic';try{savedLogo=localStorage.getItem('aurea-logo-choice')||'classic'}catch{}
selectLogo(savedLogo,false);
document.querySelectorAll('[data-select-logo]').forEach(button=>button.addEventListener('click',()=>selectLogo(button.dataset.selectLogo)));

// Interactive fashion storefront concept: local-only demo, with no live inventory or checkout.
const luxStore=$('#lux-store-demo');
if(luxStore){
  const productGrid=$('#lux-product-grid'),searchInput=$('#lux-search-input'),sortSelect=$('#lux-sort');
  const products=$$('.lux-product-card',productGrid),filterButtons=$$('[data-lux-filter]',luxStore);
  const inquiryDialog=$('#lux-inquiry-dialog'),inquiryMessage=$('#lux-inquiry-message');
  const originalOrder=new Map(products.map((card,index)=>[card,index]));
  let activeFilter='all';
  let resultsStatus=$('#lux-results-status',luxStore);
  if(!resultsStatus){resultsStatus=document.createElement('p');resultsStatus.id='lux-results-status';resultsStatus.className='sr-only';resultsStatus.setAttribute('aria-live','polite');productGrid.before(resultsStatus)}
  function updateLuxProducts(){
    const query=(searchInput?.value||'').trim().toLocaleLowerCase('pt-BR');let visible=0;
    products.forEach(card=>{
      const matchesCategory=activeFilter==='all'||card.dataset.category===activeFilter;
      const matchesQuery=!query||card.dataset.name.toLocaleLowerCase('pt-BR').includes(query)||card.textContent.toLocaleLowerCase('pt-BR').includes(query);
      card.hidden=!(matchesCategory&&matchesQuery);if(!card.hidden)visible++;
    });
    resultsStatus.textContent=`${visible} ${visible===1?'produto encontrado':'produtos encontrados'} na demonstração.`;
  }
  filterButtons.forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.luxFilter;
    filterButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active))});
    updateLuxProducts();
  }));
  searchInput?.addEventListener('input',updateLuxProducts);
  sortSelect?.addEventListener('change',()=>{
    const sorted=[...products].sort((a,b)=>sortSelect.value==='low'?Number(a.dataset.price)-Number(b.dataset.price):sortSelect.value==='high'?Number(b.dataset.price)-Number(a.dataset.price):originalOrder.get(a)-originalOrder.get(b));
    sorted.forEach(card=>productGrid.append(card));
  });
  luxStore.addEventListener('click',event=>{
    const favorite=event.target.closest('.lux-favorite');
    if(favorite){const saved=favorite.getAttribute('aria-pressed')!=='true';favorite.setAttribute('aria-pressed',String(saved));favorite.textContent=saved?'♥':'♡';return}
    const inquire=event.target.closest('.lux-inquiry');
    if(inquire&&!inquireDialog)return;
    if(inquire){
      const card=inquire.closest('.lux-product-card'),option=card.querySelector('[data-lux-size]');
      const optionLabel=option?.closest('label')?.firstChild?.textContent.trim()||'Opção';
      inquiryMessage.textContent=`Olá! Tenho interesse em ${card.dataset.productName}${option?` · ${optionLabel}: ${option.value}`:''}. Pode me confirmar as informações e a disponibilidade?`;
      inquiryDialog.showModal();
    }
  });
  const closeInquiry=()=>inquiryDialog?.close();
  $('#lux-dialog-close')?.addEventListener('click',closeInquiry);$('#lux-dialog-ok')?.addEventListener('click',closeInquiry);
  inquiryDialog?.addEventListener('click',event=>{if(event.target===inquiryDialog)closeInquiry()});
}
