const sectorContent={
  food:{plan:'Menu Essencial · R$ 39,90/mês',copy:'Entrada para até 20 itens, com categorias, fotos, preço, botão de WhatsApp e avaliação em destaque. A cobrança da placa física obrigatória é única e separada.'},
  retail:{plan:'Vitrine Essencial · R$ 39,90/mês',copy:'Até 20 produtos, informações de variações e contato pelo WhatsApp; disponibilidade atualizada manualmente. A placa obrigatória é cobrada uma vez à parte.'},
  services:{plan:'Perfil Essencial · R$ 29,90/mês',copy:'Até 10 serviços, informações, localização e solicitação de orçamento/horário pelo WhatsApp — sem agenda automática. Placa obrigatória cobrada uma vez à parte.'},
  mixed:{plan:'Duas Frentes · R$ 59,90/mês',copy:'Duas áreas no mesmo site e até 40 fichas. As duas frentes compartilham os dados de contato. Placa obrigatória cobrada uma vez à parte.'}
};
const areaPackages={
  food:[
    {name:'Menu Essencial',price:'R$ 39,90',tag:'ENTRADA ACESSÍVEL',cap:'20 itens · 1 cardápio',fit:'Para café, lanchonete ou restaurante pequeno começar com o essencial.',features:['Página própria com horário, localização e contato','Categorias, fotos e preços informados pelo negócio','Atalho “Avaliar” em destaque + botão de WhatsApp','Pedidos confirmados manualmente pelo estabelecimento'],upgrade:'Cota inicial, sem checkout, estoque ou integração com cozinha.'},
    {name:'Menu Completo',price:'R$ 69,90',tag:'MAIS CATÁLOGO',cap:'60 itens · 1 cardápio',fit:'Mais variedade e espaço para organizar seções e destaques.',features:['Tudo do Menu Essencial','Até 60 itens e categorias ampliadas','Área de combos e destaques sazonais','Campo informativo de ingredientes/alergênicos preenchido pelo negócio'],upgrade:'Aumenta em 40 itens; disponibilidade e pedidos continuam manuais.'},
    {name:'Menu Pro',price:'R$ 109,90',tag:'MAIOR ESTRUTURA',cap:'120 itens · até 2 áreas',fit:'Para cardápios maiores ou duas frentes de alimentação.',features:['Tudo do Menu Completo','Até 120 itens distribuídos em até 2 cardápios/áreas','Destaques e informações organizados por área','Mais espaço para combos, seções especiais e menus sazonais'],upgrade:'Aumenta em 60 itens e acrescenta uma segunda área; sem KDS ou estoque integrado.'}
  ],
  retail:[
    {name:'Vitrine Essencial',price:'R$ 39,90',tag:'ENTRADA ACESSÍVEL',cap:'20 produtos · 1 vitrine',fit:'Para mostrar uma seleção enxuta e facilitar o primeiro contato.',features:['Página própria com horário, localização e contato','Até 20 produtos com foto, preço e descrição','Categorias e atalho “Avaliar” em destaque','Botão de WhatsApp para tirar dúvidas ou consultar disponibilidade'],upgrade:'Tamanhos e cores são informativos; não há controle de estoque.'},
    {name:'Vitrine Ampliada',price:'R$ 69,90',tag:'MAIS CATÁLOGO',cap:'70 produtos · 1 vitrine',fit:'Para lojas com mais variedade, coleções e destaques.',features:['Tudo da Vitrine Essencial','Até 70 produtos e mais categorias','Variações simples de tamanho/cor apresentadas na ficha','Espaço para coleção e produtos em destaque'],upgrade:'Aumenta em 50 produtos; estoque e disponibilidade ainda são atualizados manualmente.'},
    {name:'Vitrine Pro',price:'R$ 109,90',tag:'MAIOR ESTRUTURA',cap:'140 produtos · até 2 áreas',fit:'Para catálogos amplos ou duas linhas de produto.',features:['Tudo da Vitrine Ampliada','Até 140 produtos em até 2 áreas/coleções','Destaques separados por área e mais organização de navegação','Mais espaço para campanhas e coleções sazonais'],upgrade:'Aumenta em 70 produtos e acrescenta uma segunda área; sem checkout ou estoque integrado.'}
  ],
  services:[
    {name:'Perfil Essencial',price:'R$ 29,90',tag:'ENTRADA ACESSÍVEL',cap:'10 serviços · 1 perfil',fit:'Para profissionais que precisam explicar o básico e receber contatos.',features:['Página com serviços, horário, localização e contato','Até 10 serviços com descrição e preço inicial informado','Atalho “Avaliar” em destaque e contato pelo WhatsApp','Solicitação de orçamento ou horário encaminhada à equipe'],upgrade:'Sem agenda automática; o profissional confirma cada solicitação.'},
    {name:'Portfólio',price:'R$ 49,90',tag:'MAIS APRESENTAÇÃO',cap:'40 serviços · portfólio',fit:'Para mostrar variedade de serviços e exemplos de trabalho.',features:['Tudo do Perfil Essencial','Até 40 serviços ou destaques','Seções de portfólio com fotos e descrições','Atalhos para pedir orçamento ou consultar horários'],upgrade:'Aumenta em 30 fichas e acrescenta espaço de portfólio; pedidos continuam manuais.'},
    {name:'Estúdio Pro',price:'R$ 79,90',tag:'MAIOR ESTRUTURA',cap:'80 serviços · até 2 áreas',fit:'Para profissionais com especialidades ou frentes de atendimento distintas.',features:['Tudo do Portfólio','Até 80 fichas em até 2 áreas/especialidades','Destaques e portfólios organizados por área','Mais espaço para perguntas frequentes e orientações ao cliente'],upgrade:'Aumenta em 40 fichas e acrescenta uma segunda área; não confirma agendamentos automaticamente.'}
  ],
  mixed:[
    {name:'Duas Frentes',price:'R$ 59,90',tag:'ENTRADA · 2 ÁREAS',cap:'40 fichas · 2 áreas',fit:'Para combinar duas atividades pequenas no mesmo site.',features:['Até 20 fichas por área','Seções e categorias separadas','Página, contato, horário e localização compartilhados','Atalho “Avaliar” em destaque e WhatsApp'],upgrade:'Base para salão + loja, café + empório ou outras combinações; sem sistemas separados.'},
    {name:'Duas Frentes Plus',price:'R$ 79,90',tag:'MAIS COTA',cap:'80 fichas · 2 áreas',fit:'Para duas atividades com maior variedade de itens ou serviços.',features:['Tudo de Duas Frentes','Até 40 fichas por área','Destaques e seções próprias em cada frente','Mais espaço para fotos, categorias e descrições'],upgrade:'Aumenta em 40 fichas no total; as duas áreas continuam no mesmo site.'},
    {name:'Casa Completa',price:'R$ 109,90',tag:'MAIOR ESTRUTURA',cap:'140 fichas · 2 áreas',fit:'Para operação mista com duas frentes e catálogos maiores.',features:['Tudo de Duas Frentes Plus','Até 70 fichas por área','Organização ampliada de categorias e destaques por frente','Mais espaço para apresentar linhas ou serviços sazonais'],upgrade:'Aumenta em 60 fichas no total. Confirmar volume de atualização e suporte antes de ofertar.'}
  ]
};
const $=(selector,root=document)=>root.querySelector(selector);const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
function renderAreaPackages(key='food'){
  const grid=$('#area-package-grid');if(!grid)return;
  grid.innerHTML=areaPackages[key].map((item,index)=>`<article class="area-package-card${index===1?' area-package-featured':''}"><div class="area-package-top"><span>${item.tag}</span><strong>${item.price}<small>/ mês</small></strong></div><h4>${item.name}</h4><b class="area-cap">${item.cap}</b><p class="area-package-fit">${item.fit}</p><ul class="area-package-features">${item.features.map(feature=>`<li>${feature}</li>`).join('')}</ul><p class="area-package-more"><b>Escopo / limite:</b> ${item.upgrade}</p></article>`).join('');
}
renderAreaPackages();
const sectorButtons=$$('.sector-buttons button');
sectorButtons.forEach(button=>button.addEventListener('click',()=>{
  const content=sectorContent[button.dataset.sector];if(!content)return;
  sectorButtons.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected))});
  const plan=$('#sector-plan'),copy=$('#sector-copy');if(plan)plan.textContent=content.plan;if(copy)copy.textContent=content.copy;
  renderAreaPackages(button.dataset.sector);
}));
const menuButton=$('.nav-menu'),nav=$('.topbar nav');
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Abrir navegação':'Fechar navegação');nav?.classList.toggle('nav-open',!open);menuButton.textContent=open?'☰':'×'});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('nav-open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰'}));
// Three equal-width sets guarantee the horizontal reel always has another set entering the viewport.
const reel=$('.loop-reel'),track=$('.loop-track'),toggle=$('.loop-toggle');
if(track){const first=track.querySelector('.loop-group');while(track.querySelectorAll('.loop-group').length<3){const clone=first.cloneNode(true);clone.setAttribute('aria-hidden','true');track.append(clone)}}
toggle?.addEventListener('click',()=>{const paused=reel.classList.toggle('loop-paused');toggle.setAttribute('aria-pressed',String(paused));toggle.innerHTML=paused?'Retomar movimento <span>▶</span>':'Pausar movimento <span>Ⅱ</span>'});
// Annual contribution model: setup labor and its fee only enter when the optional service is charged.
const profitButtons=$$('.profit-controls [data-client-count]'),setupButtons=$$('.profit-mode [data-setup-mode]');
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}),hostingAnnual=64.99*12,toolsMonthly=10,feeRate=.04,requiredPlatePrice=49.90,assistedSetupPrice=39.90,assistedSetupMinutes=20,workRate=30;
let selectedClients=1,chargeSetup=false;
function updateSetupEquivalent(){
  const output=$('#setup-equivalent');if(!output)return;
  const plateTotal=requiredPlatePrice*selectedClients;
  const assistanceTotal=chargeSetup?assistedSetupPrice*selectedClients:0;
  const oneTime=plateTotal+assistanceTotal;
  const monthly=oneTime/12,perClient=monthly/selectedClients;
  output.textContent=`${selectedClients} ${selectedClients===1?'cliente selecionado':'clientes selecionados'}: placa NFC + QR obrigatória ${brl.format(plateTotal)} uma vez${chargeSetup?` + implantação assistida ${brl.format(assistanceTotal)} uma vez`:''}; total único estimado ${brl.format(oneTime)} (frete não incluído), equivalente a ${brl.format(monthly)}/mês no primeiro ano (${brl.format(perClient)} por cliente/mês). Valores da placa ainda sujeitos a cotação.`;
}
function updateProfit(){
  $$('.profit-card[data-profit-plan]').forEach(card=>{
    const price=Number(card.dataset.price),support=Number(card.dataset.support),count=selectedClients;
    const monthlyGross=price*count;
    const boardInvoice=requiredPlatePrice*count;
    const setupRevenue=chargeSetup?assistedSetupPrice*count:0;
    const firstCharge=monthlyGross+boardInvoice+setupRevenue;
    const monthlyHosting=64.99;
    const monthlyToolsCost=toolsMonthly*count;
    const monthlySupportCost=support*count;
    const monthlyFeeCost=price*feeRate*count;
    const monthlyKnownCost=monthlyToolsCost+monthlySupportCost+monthlyFeeCost+monthlyHosting;
    const monthlyContribution=monthlyGross-monthlyKnownCost;
    const annualRecurring=monthlyGross*12;
    const annualToolsCost=monthlyToolsCost*12;
    const annualSupportCost=monthlySupportCost*12;
    const setupLabor=chargeSetup?(assistedSetupMinutes/60*workRate)*count:0;
    const annualGross=annualRecurring+setupRevenue+boardInvoice;
    const annualFeeCost=annualGross*feeRate;
    const serviceCost=annualToolsCost+annualSupportCost+annualFeeCost+setupLabor;
    const totalCost=serviceCost+hostingAnnual;
    const contribution=annualGross-totalCost;
    const perClientContribution=(price-(toolsMonthly+support+price*feeRate))*12+(chargeSetup?assistedSetupPrice*(1-feeRate)-(assistedSetupMinutes/60*workRate):0);
    const breakEven=perClientContribution>0?Math.ceil(hostingAnnual/perClientContribution):'—';
    card.querySelectorAll('[data-monthly-revenue]').forEach(node=>node.textContent=brl.format(monthlyGross));
    card.querySelector('[data-plate-invoice]').textContent=brl.format(boardInvoice);
    card.querySelector('[data-setup-invoice]').textContent=brl.format(setupRevenue);
    card.querySelector('[data-first-charge]').textContent=brl.format(firstCharge);
    card.querySelector('[data-monthly-cost]').textContent=brl.format(monthlyKnownCost);
    card.querySelector('[data-monthly-hosting]').textContent=brl.format(monthlyHosting);
    card.querySelector('[data-monthly-tools]').textContent=brl.format(monthlyToolsCost);
    card.querySelector('[data-monthly-support]').textContent=brl.format(monthlySupportCost);
    card.querySelector('[data-monthly-fee]').textContent=brl.format(monthlyFeeCost);
    card.querySelector('[data-monthly-profit]').textContent=brl.format(monthlyContribution);
    card.querySelector('[data-annual-billings]').textContent=brl.format(annualGross);
    card.querySelector('[data-service-cost]').textContent=brl.format(serviceCost);
    card.querySelector('[data-annual-tools]').textContent=brl.format(annualToolsCost);
    card.querySelector('[data-annual-support]').textContent=brl.format(annualSupportCost);
    card.querySelector('[data-annual-fees]').textContent=brl.format(annualFeeCost);
    card.querySelector('[data-setup-labor]').textContent=brl.format(setupLabor);
    card.querySelector('[data-hosting-detail]').textContent=brl.format(hostingAnnual);
    card.querySelector('[data-hosting-cost]').textContent=brl.format(hostingAnnual);
    card.querySelector('[data-cost]').textContent=brl.format(totalCost);
    card.querySelector('[data-profit]').textContent=brl.format(contribution);
    card.querySelector('[data-breakeven]').textContent=String(breakEven);
    card.querySelector('[data-scenario-clients]').textContent=`${count} ${count===1?'cliente':'clientes'}`;
    card.classList.toggle('is-negative',contribution<0);
  });
  updateSetupEquivalent();
}
profitButtons.forEach(button=>button.addEventListener('click',()=>{profitButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));selectedClients=Number(button.dataset.clientCount);updateProfit()}));
setupButtons.forEach(button=>button.addEventListener('click',()=>{setupButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));chargeSetup=button.dataset.setupMode==='on';updateProfit()}));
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
