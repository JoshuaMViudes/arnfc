const sectorContent={
  food:{plan:'Menu leve · R$ 39,90/mês',copy:'Cardápio de até 20 itens, categorias, fotos, preços e botão de WhatsApp. No começo, a equipe confirma pedidos manualmente; não há checkout ou tela de cozinha.',card:'[data-general-plan="catalogo"]'},
  retail:{plan:'Vitrine inicial · R$ 39,90/mês',copy:'Até 20 produtos com fotos, preço, categorias e contato. Tamanhos e cores são informativos; a disponibilidade é atualizada manualmente.',card:'[data-general-plan="catalogo"]'},
  services:{plan:'Perfil de serviço · R$ 29,90/mês',copy:'Até 10 serviços, informações, localização e solicitação de horário pelo WhatsApp. Não é agenda automática.',card:'[data-general-plan="presenca"]'},
  mixed:{plan:'Expansão · R$ 79,90/mês',copy:'Até 80 fichas no total e duas áreas no mesmo site. Conteúdo, áreas e carga de atualização devem ser combinados antes do piloto.',card:'[data-general-plan="expansao"]'}
};
const areaPackages={
  food:[
    {name:'Menu leve',price:'R$ 39,90',cap:'20 itens no cardápio',description:'Categorias, descrição/preço, fotos e botão de WhatsApp. Bom para lanchonete ou café enxuto.',more:'Pedido e confirmação manuais; sem taxa de pedido e sem integração com cozinha.'},
    {name:'Menu completo',price:'R$ 69,90',cap:'60 itens no cardápio',description:'Tudo do Menu leve, mais categorias ampliadas, combos/destaques e notas de ingredientes/alergênicos informadas pelo próprio negócio.',more:'Disponibilidade é atualizada manualmente; checkout, estoque e KDS não entram.'}
  ],
  retail:[
    {name:'Vitrine inicial',price:'R$ 39,90',cap:'20 produtos',description:'Categorias, foto, descrição, preço e contato para pedir pelo WhatsApp.',more:'Tamanhos/cores aparecem como informação; sem estoque integrado.'},
    {name:'Vitrine ampliada',price:'R$ 69,90',cap:'70 produtos',description:'Tudo da inicial, mais catálogo maior, destaques e variações simples de tamanho/cor.',more:'Atualização manual de disponibilidade; pagamento e entrega ficam combinados pelo negócio.'}
  ],
  services:[
    {name:'Perfil profissional',price:'R$ 29,90',cap:'10 serviços',description:'Serviços, descrição, preço inicial, horário, localização e contato direto.',more:'A solicitação de horário segue pelo WhatsApp, sem agenda que confirme automaticamente.'},
    {name:'Portfólio',price:'R$ 49,90',cap:'40 serviços/destaques',description:'Tudo do Perfil, mais seções, fotos de portfólio e botão de pedido de orçamento/horário.',more:'Confirmação manual evita dupla marcação; calendário online fica para uma fase futura.'}
  ],
  mixed:[
    {name:'Duas frentes',price:'R$ 59,90',cap:'40 fichas · 2 áreas',description:'Duas seções independentes, com páginas e categorias, mas contato, horário e mapa compartilhados.',more:'Faz sentido para salão + loja ou café + empório pequenos.'},
    {name:'Duas frentes ampliadas',price:'R$ 79,90',cap:'80 fichas · 2 áreas',description:'Tudo do pacote Duas frentes, com mais cotas e destaques separados por área.',more:'Revisar volume real de atualização e suporte antes de oferecer.'}
  ]
};
const $=(selector,root=document)=>root.querySelector(selector);const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
function renderAreaPackages(key='food'){
  const grid=$('#area-package-grid');if(!grid)return;
  grid.innerHTML=areaPackages[key].map((item,index)=>`<article class="area-package-card${index===1?' area-package-featured':''}"><div class="area-package-top"><span>${index===0?'COMEÇAR LEVE':'MAIS COTA'}</span><strong>${item.price}<small>/ mês</small></strong></div><h4>${item.name}</h4><b class="area-cap">${item.cap}</b><p>${item.description}</p><small class="area-package-more">${item.more}</small></article>`).join('');
}
renderAreaPackages();
$$('.sector-package-tabs button').forEach(button=>button.addEventListener('click',()=>{
  $$('.sector-package-tabs button').forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-selected',String(selected))});
  renderAreaPackages(button.dataset.package);
}));
const sectorButtons=$$('.sector-buttons button');
sectorButtons.forEach(button=>button.addEventListener('click',()=>{
  sectorButtons.forEach(item=>item.classList.toggle('active',item===button));
  const content=sectorContent[button.dataset.sector];if(!content)return;
  const plan=$('#sector-plan'),copy=$('#sector-copy');if(plan)plan.textContent=content.plan;if(copy)copy.textContent=content.copy;
  $$('.plan-card').forEach(card=>card.classList.remove('sector-focus'));$(content.card)?.classList.add('sector-focus');
  const tab=$(`.sector-package-tabs [data-package="${button.dataset.sector}"]`);tab?.click();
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
    const monthlyRevenue=price*12*count,setupRevenue=chargeSetup?assistedSetupPrice*count:0,grossRevenue=monthlyRevenue+setupRevenue;
    const variableRecurring=(toolsMonthly+support+price*feeRate)*12*count;
    const setupLabor=(assistedSetupMinutes/60*workRate)*count;
    const setupFee=chargeSetup?assistedSetupPrice*feeRate*count:0;
    const serviceCost=variableRecurring+setupLabor+setupFee,totalCost=serviceCost+hostingAnnual,contribution=grossRevenue-totalCost;
    const setupContribution=(chargeSetup?assistedSetupPrice*(1-feeRate):0)-(assistedSetupMinutes/60*workRate);
    const perClientContribution=(price-(toolsMonthly+support+price*feeRate))*12+setupContribution;
    const breakEven=perClientContribution>0?Math.ceil(hostingAnnual/perClientContribution):'—';
    card.querySelector('[data-revenue]').textContent=brl.format(grossRevenue);
    card.querySelector('[data-service-cost]').textContent=brl.format(serviceCost);
    card.querySelector('[data-hosting-cost]').textContent=brl.format(hostingAnnual);
    card.querySelector('[data-cost]').textContent=brl.format(totalCost);
    card.querySelector('[data-profit]').textContent=brl.format(contribution);
    card.querySelector('[data-breakeven]').textContent=String(breakEven);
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
