/* Sítio Kixiki — scripts */
'use strict';

/* ---------- Configuração central: altere só aqui ---------- */
const CONFIG = {
  whatsapp: '5521964526853',   // DDI + DDD + número, sem símbolos
  instagram: 'sitiokixiki'     // usuário, sem @
};

const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const waLink = msg => `https://wa.me/${CONFIG.whatsapp}` + (msg ? `?text=${encodeURIComponent(msg)}` : '');

/* ---------- Links de WhatsApp e Instagram ---------- */
// data-wa="mensagem" (ou vazio) → link do WhatsApp com a mensagem pronta
$$('[data-wa]').forEach(a => {
  a.href = waLink(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});
$$('[data-ig]').forEach(a => {
  a.href = `https://www.instagram.com/${CONFIG.instagram}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

/* ---------- Ícones Lucide ---------- */
if (window.lucide) lucide.createIcons();

/* ---------- Imagens .webp ausentes: não quebram o layout ---------- */
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') e.target.classList.add('img-missing');
}, true);

/* ---------- Header e menu mobile ---------- */
const hd = $('header');
const onScroll = () => hd.classList.toggle('on', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const mn = $('#menu'), bg = $('#burger');
bg.onclick = () => {
  const open = mn.classList.toggle('open');
  bg.setAttribute('aria-expanded', open);
};
mn.onclick = e => {
  if (e.target.tagName === 'A') {
    mn.classList.remove('open');
    bg.setAttribute('aria-expanded', false);
  }
};

/* ---------- Abas de ocasiões ---------- */
$$('.tabs button').forEach(b => b.onclick = () => {
  $$('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
  $$('.panel').forEach((p, i) => p.classList.toggle('on', i == b.dataset.t));
});

/* ---------- Galeria com lightbox ---------- */
const items = $$('#grid button'), lb = $('#lb');
const li = lb.querySelector('img'), lp = lb.querySelector('p');
let cur = 0;
const show = i => {
  cur = (i + items.length) % items.length;
  const im = items[cur].querySelector('img');
  li.src = im.src; li.alt = im.alt;
  lp.textContent = items[cur].textContent;
  lb.classList.add('open');
};
const close = () => lb.classList.remove('open');
items.forEach((b, i) => b.onclick = () => show(i));
lb.querySelector('.x').onclick = close;
lb.querySelector('.p').onclick = () => show(cur - 1);
lb.querySelector('.n').onclick = () => show(cur + 1);
lb.onclick = e => { if (e.target === lb) close(); };
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(cur - 1);
  if (e.key === 'ArrowRight') show(cur + 1);
});

/* ---------- Formulário → WhatsApp ---------- */
$('#f').onsubmit = e => {
  e.preventDefault();
  const f = e.target, v = n => f[n].value.trim();
  let m = `Olá! Meu nome é ${v('n')}. Quero um orçamento para: ${v('t')}.`;
  if (v('d')) m += ` Data prevista: ${v('d').split('-').reverse().join('/')}.`;
  if (v('q')) m += ` Aproximadamente ${v('q')} pessoas.`;
  if (v('m')) m += ` ${v('m')}`;
  open(waLink(m), '_blank', 'noopener');
};