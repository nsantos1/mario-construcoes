(() => {
  const ZAP = '5522992317984'; // WhatsApp que recebe os orçamentos
  const FUNDACAO = 1990;
  const { t } = window.I18N; // textos em js/i18n.js
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  // Anos de mercado e ano do copyright sempre atualizados
  const ano = new Date().getFullYear();
  const atualizarAnos = () => {
    $$('[data-anos]').forEach((e) => (e.textContent = ano - FUNDACAO));
    $$('[data-ano]').forEach((e) => (e.textContent = ano));
  };

  // Menu do celular
  const botao = $('.abre-menu');
  const menu = $('#menu');
  const rotuloMenu = () => botao.setAttribute('aria-label', t(menu.classList.contains('aberto') ? 'menu.fechar' : 'menu.abrir'));
  const abrir = (sim) => {
    menu.classList.toggle('aberto', sim);
    botao.setAttribute('aria-expanded', sim);
    rotuloMenu();
  };
  botao.addEventListener('click', () => abrir(!menu.classList.contains('aberto')));
  menu.addEventListener('click', (e) => e.target.closest('a') && abrir(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrir(false); botao.focus(); }
  });

  // Fotos do topo: trocam sozinhas até a pessoa escolher uma
  const slides = $$('.slide');
  const pontos = $$('.pontos button');
  let atual = 0;
  const mostrar = (n) => {
    atual = n;
    slides.forEach((s, i) => s.classList.toggle('on', i === n));
    pontos.forEach((p, i) => { p.classList.toggle('on', i === n); p.setAttribute('aria-pressed', i === n); });
  };
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timer = parado ? 0 : setInterval(() => mostrar((atual + 1) % slides.length), 7000);
  pontos.forEach((p, i) => p.addEventListener('click', () => { clearInterval(timer); mostrar(i); }));

  // Linha completa de produtos
  const mais = $('#ver-mais');
  const rotuloMais = () => (mais.querySelector('span').textContent = t($('#grade').classList.contains('tudo') ? 'prod.menos' : 'prod.mais'));
  mais.addEventListener('click', () => {
    mais.setAttribute('aria-expanded', $('#grade').classList.toggle('tudo'));
    rotuloMais();
  });

  // Orçamento: monta a mensagem e abre o WhatsApp
  let linkEnviado = '';
  const mostrarAviso = () => {
    const aviso = $('#aviso');
    if (!linkEnviado) { aviso.textContent = t('form.aviso'); return; }
    const a = Object.assign(document.createElement('a'), { href: linkEnviado, target: '_blank', rel: 'noopener', textContent: t('form.reenviar') });
    a.style.textDecoration = 'underline';
    aviso.replaceChildren(t('form.naoAbriu') + ' ', a);
  };
  $('#orcamento').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById(id).value.trim();
    const dados = [
      `${t('zap.nome')}: ${v('nome')}`,
      `${t('zap.telefone')}: ${v('tel')}`,
      v('bairro') && `${t('zap.bairro')}: ${v('bairro')}`,
      v('produto') && `${t('zap.produto')}: ${v('produto')}`,
    ].filter(Boolean).join('\n');
    const texto = `${t('zap.saudacao')}\n${dados}\n\n${v('msg')}`;
    linkEnviado = `https://wa.me/${ZAP}?text=${encodeURIComponent(texto)}`;
    mostrarAviso();
    window.open(linkEnviado, '_blank', 'noopener');
  });

  // Refaz os textos dinâmicos ao abrir a página e a cada troca de idioma
  const atualizarTextos = () => { atualizarAnos(); rotuloMenu(); rotuloMais(); mostrarAviso(); };
  document.addEventListener('idioma', atualizarTextos);
  atualizarTextos();
})();
