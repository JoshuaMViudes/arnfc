const sectorContent = {
  food: {
    plan: 'Menu AR ou Vitrine',
    copy: 'Comece com cardápio, categorias e WhatsApp. O AR pode ser testado no celular como extra demonstrativo; não é um sistema de pedidos pronto.',
    card: '.plan-ar'
  },
  retail: {
    plan: 'Vitrine',
    copy: 'Catálogo, fotos, variações e contato ajudam a apresentar produtos sem incluir delivery ou estoque integrado que talvez não façam sentido.',
    card: '.plan-card.recommended'
  },
  services: {
    plan: 'Essencial ou Vitrine',
    copy: 'Apresente serviços, portfólio, horário e localização. Agenda online pode ser considerada depois de validada e desenvolvida.',
    card: '.plan-card:first-child'
  },
  mixed: {
    plan: 'Multi',
    copy: 'Combine até duas áreas no mesmo site. Itens e ferramentas compartilhados contam uma vez; o escopo precisa ser revisado antes da contratação.',
    card: '.plan-card:nth-child(3)'
  }
};

const sectorButtons = [...document.querySelectorAll('.sector-buttons button')];
const sectorPlan = document.querySelector('#sector-plan');
const sectorCopy = document.querySelector('#sector-copy');
sectorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    sectorButtons.forEach((item) => item.classList.toggle('active', item === button));
    const content = sectorContent[button.dataset.sector];
    sectorPlan.textContent = content.plan;
    sectorCopy.textContent = content.copy;
    document.querySelectorAll('.plan-card').forEach((card) => card.classList.remove('sector-focus'));
    document.querySelector(content.card)?.classList.add('sector-focus');
  });
});

const menuButton = document.querySelector('.nav-menu');
const nav = document.querySelector('.topbar nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir navegação' : 'Fechar navegação');
  nav?.classList.toggle('nav-open', !isOpen);
  menuButton.textContent = isOpen ? '☰' : '×';
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('nav-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}));

const loopReel = document.querySelector('.loop-reel');
const loopToggle = document.querySelector('.loop-toggle');
loopToggle?.addEventListener('click', () => {
  const paused = loopReel.classList.toggle('loop-paused');
  loopToggle.setAttribute('aria-pressed', String(paused));
  loopToggle.innerHTML = paused ? 'Retomar movimento <span>▶</span>' : 'Pausar movimento <span>Ⅱ</span>';
});
