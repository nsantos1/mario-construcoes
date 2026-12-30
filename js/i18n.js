/* Idiomas do site.
   - Português: fica no próprio HTML (e, para textos que mudam com o uso, em DINAMICOS.pt).
   - Inglês: fica em EN, usando a mesma chave do atributo data-i18n do HTML.
   Ao mudar um texto no HTML, ajuste aqui a tradução da mesma chave. */
(() => {
  const EN = {
    // Topo e menu
    'pular': 'Skip to content',
    'menu.quem': 'About Us',
    'menu.diferenciais': 'Why Us',
    'menu.produtos': 'Products',
    'menu.parceiros': 'Partners',
    'menu.contato': 'Contact Us',
    'menu.orcamento': 'Get a quote',
    // Hero
    'hero.selo': 'Serving Macaé and the region since 1990',
    'hero.titulo': 'Materials for people who really build.',
    'hero.texto': 'For <span data-anos>36</span> years we have supplied roof tiles and building materials with on-time delivery, fair prices and service from people who know construction.',
    'hero.produtos': 'See our products',
    'hero.anos': 'years in business',
    'hero.patio': 'of paved yard',
    'hero.area': '1,600 m²',
    'hero.juros': 'interest-free card installments',
    // Faixa
    'faixa.distribuidor': 'Authorized distributor',
    'faixa.marcas': 'Eternit and Cerâmica Majope',
    'faixa.outros': 'Plus other long-established suppliers.',
    'faixa.desconto': 'Discount for Pix, cash and debit',
    'faixa.empresas': 'Invoicing for businesses',
    // Quem somos
    'quem.olho': 'About us',
    'quem.titulo': 'A trusted name in <mark>roofing and construction</mark> since 1990.',
    'quem.texto': 'Mário Telhas was born in Macaé, when founder Mário Borsato began selling roof tiles at construction sites on his days off. Through hard work, the store became known for on-time delivery, great prices and quality products. Today it is one of the leading companies in its field in Macaé and the region.',
    'quem.1990': 'Foundation',
    'quem.1990.texto': 'Mário Borsato opens the store in Macaé.',
    'quem.2002': 'New store',
    'quem.2002.texto': 'Air-conditioned space and customer parking.',
    'quem.2008': 'New yard',
    'quem.2008.texto': 'Paved area, warehouse, forklifts and palletized materials.',
    'quem.entrega': 'Regional delivery',
    'quem.entrega.texto': 'Fast, with modern equipment, to keep your project moving.',
    'quem.anos': 'years supplying construction projects in Macaé and the region.',
    // Diferenciais
    'dif.olho': 'Why choose us',
    'dif.titulo': 'Three commitments behind every delivery.',
    'dif.1': 'Delivery across the region',
    'dif.1.texto': 'Fast, easy delivery with modern equipment to keep your project moving.',
    'dif.2': 'Top brands',
    'dif.2.texto': 'We work with the best brands on the market to offer quality products.',
    'dif.3': 'Personalized service',
    'dif.3.texto': 'First we understand your needs, then we recommend the right material for your project.',
    // Produtos
    'prod.titulo': 'Everything for your project.',
    'prod.texto': 'From foundation to roof, all from one supplier. Click a category to request a quote on WhatsApp.',
    'prod.telhas': 'Roof Tiles',
    'prod.telhas.texto': 'Fiber cement, glazed ceramic, concrete, colonial-style PVC, Galvalume, translucent and glass.',
    'prod.basico': 'Basic Materials',
    'prod.basico.texto': 'Cement, sand, gravel, rebar, pipes and fittings, electrical supplies and bathroom fixtures.',
    'prod.caixas': 'Water Tanks',
    'prod.caixas.texto': 'Fiberglass and polyethylene water tanks, plus utility tanks.',
    'prod.pisos': 'Flooring and Porcelain Tiles',
    'prod.pisos.texto': 'Flooring, wall tiles, porcelain tiles and grout.',
    'prod.tijolos': 'Bricks and Blocks',
    'prod.tijolos.texto': 'Hollow and solid bricks, concrete blocks and breeze blocks.',
    'prod.churrasqueiras': 'Barbecue Grills',
    'prod.churrasqueiras.texto': 'Grills, ovens, stoves, kettle-style models and accessories.',
    'prod.imper': 'Waterproofing',
    'prod.imper.texto': 'Sika, Viapol, Tecryl and Quartzolit product lines.',
    'prod.sub': 'Roof Underlayment',
    'prod.sub.texto': 'Underlayment for roofs.',
    'prod.ferramentas': 'Tools',
    'prod.ferramentas.texto': 'Hand and power tools.',
    'prod.jardinagem': 'Landscaping',
    'prod.jardinagem.texto': 'Decorative stones for gardens and outdoor areas.',
    'prod.epis': 'Safety Gear (PPE)',
    'prod.epis.texto': 'Protective equipment for your crew.',
    'prod.util': 'Hardware and Supplies',
    'prod.util.texto': 'Nails, wire, mesh, locks and LED bulbs.',
    // Parceiros e pagamento
    'parc.titulo': 'Brands that support your construction.',
    'parc.texto': 'We work with long-established suppliers and offer payment terms that fit your project.',
    'parc.fornecedores': 'Our suppliers',
    'parc.pisos': 'Floor and wall tiles',
    'pag.titulo': 'Payment methods',
    'pag.credito': 'Credit card',
    'pag.credito.texto': 'Up to 12 interest-free installments',
    'pag.desconto': 'With discount',
    'pag.dinheiro': 'Cash',
    'pag.debito': 'Debit card',
    'pag.faturado': 'Invoice',
    'pag.faturado.texto': 'For businesses',
    // Contato
    'cont.olho': 'Contact us',
    'cont.titulo': 'Ready to start your project?',
    'cont.texto': 'Tell us what you need and get a quote from our team. If you prefer, come and visit us.',
    'cont.telefone': 'Phone',
    'cont.loja': 'Store',
    'cont.semana': 'Monday to Friday',
    'cont.horario': '7:30 am to 6 pm',
    'cont.sabado': 'Saturday, 7:30 am to 12 pm',
    'cont.maps': 'Open in Maps',
    // Formulário
    'form.titulo': 'Request your quote here',
    'form.texto': 'The more details you give, the faster we can reply.',
    'form.nome': 'Full name',
    'form.bairro': 'Delivery neighborhood',
    'form.produto': 'Product',
    'form.selecione': 'Select',
    'form.outro': 'Other',
    'form.mensagem': 'Message',
    'form.enviar': 'Send via WhatsApp',
    // Rodapé
    'rod.texto': 'Roof tiles and building materials in Macaé and the region. A tradition since 1990.',
    'rod.navegacao': 'Navigation',
    'rod.inicio': 'Home',
    'rod.contato': 'Contact',
    'rod.horario': 'Monday to Friday, 7:30 am to 6 pm<br>Saturday, 7:30 am to 12 pm',
    'rod.direitos': '© <span data-ano>2026</span> Mário Telhas. All rights reserved.',
    'rod.dev': 'Developed by',
    // Acessibilidade, imagens e dicas dos campos
    'aria.inicio': 'Mário Telhas, home',
    'aria.principal': 'Main',
    'aria.apresentacao': 'Introduction',
    'aria.foto1': 'Show store photo',
    'aria.foto2': 'Show roof photo',
    'aria.rodape': 'Footer',
    'aria.zap': 'Chat on WhatsApp',
    'alt.logo': 'Mário Telhas Building Materials',
    'alt.patio': 'Yard with a truck loaded with cement, and palletized tiles and bricks',
    'mapa.titulo': 'Map of the Mário Telhas store in Macaé',
    'form.nome.dica': 'What should we call you?',
    'form.bairro.dica': 'Optional',
    'form.mensagem.dica': 'Describe the materials, sizes and quantities.',
  };

  const DINAMICOS = {
    pt: {
      'menu.abrir': 'Abrir menu',
      'menu.fechar': 'Fechar menu',
      'prod.mais': 'Ver linha completa',
      'prod.menos': 'Ver menos',
      'form.aviso': 'O WhatsApp abre com a mensagem pronta para você enviar.',
      'form.naoAbriu': 'Se o WhatsApp não abriu,',
      'form.reenviar': 'toque aqui para enviar a mensagem.',
      'zap.saudacao': 'Olá! Gostaria de um orçamento.',
      'zap.nome': 'Nome',
      'zap.telefone': 'Telefone',
      'zap.bairro': 'Bairro da entrega',
      'zap.produto': 'Produto',
    },
    en: {
      'menu.abrir': 'Open menu',
      'menu.fechar': 'Close menu',
      'prod.mais': 'See full range',
      'prod.menos': 'See less',
      'form.aviso': 'WhatsApp opens with the message ready for you to send.',
      'form.naoAbriu': 'If WhatsApp did not open,',
      'form.reenviar': 'tap here to send the message.',
      'zap.saudacao': 'Hello! I would like a quote.',
      'zap.nome': 'Name',
      'zap.telefone': 'Phone',
      'zap.bairro': 'Delivery neighborhood',
      'zap.produto': 'Product',
    },
  };

  const PAGINA_EN = {
    titulo: 'Mário Telhas | Roof tiles and building materials in Macaé, Brazil',
    descricao: 'Roof tiles, basic materials, flooring, water tanks and everything for your project in Macaé and the region. Fast delivery and up to 12 interest-free installments. Request your quote on WhatsApp.',
  };

  const $$ = (s) => [...document.querySelectorAll(s)];
  const descricao = document.querySelector('meta[name="description"]');
  const PAGINA_PT = { titulo: document.title, descricao: descricao.content };

  // Guarda o português original do HTML para poder voltar a ele
  const textos = $$('[data-i18n]').map((el) => ({ el, chave: el.dataset.i18n, pt: el.innerHTML }));
  const atributos = $$('[data-i18n-attr]').map((el) => {
    const [nome, chave] = el.dataset.i18nAttr.split(':');
    return { el, nome, chave, pt: el.getAttribute(nome) };
  });
  const linksZap = $$('a[href^="https://wa.me/"]').map((el) => ({ el, pt: el.href, produto: el.querySelector('h3[data-i18n]')?.dataset.i18n }));

  let idioma = 'pt';
  const t = (chave) => DINAMICOS[idioma][chave];

  const aplicar = (novo) => {
    idioma = novo;
    const en = idioma === 'en';
    document.documentElement.lang = en ? 'en' : 'pt-BR';
    const pagina = en ? PAGINA_EN : PAGINA_PT;
    document.title = pagina.titulo;
    descricao.content = pagina.descricao;

    textos.forEach(({ el, chave, pt }) => (el.innerHTML = en ? EN[chave] ?? pt : pt));
    atributos.forEach(({ el, nome, chave, pt }) => el.setAttribute(nome, en ? EN[chave] ?? pt : pt));

    // A mensagem pronta do WhatsApp acompanha o idioma
    linksZap.forEach(({ el, pt, produto }) => {
      const msg = produto ? `Hello! I would like a quote for: ${EN[produto]}.` : 'Hello! I would like to request a quote.';
      el.href = en ? `${pt.split('?')[0]}?text=${encodeURIComponent(msg)}` : pt;
    });

    $$('[data-idioma]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.idioma === idioma));
    document.dispatchEvent(new CustomEvent('idioma'));
  };

  // A escolha fica salva no navegador (pode falhar em aba anônima, sem problema)
  const ler = () => { try { return localStorage.getItem('idioma'); } catch { return null; } };
  const salvar = (v) => { try { localStorage.setItem('idioma', v); } catch { /* segue sem salvar */ } };

  $$('[data-idioma]').forEach((b) => b.addEventListener('click', () => { salvar(b.dataset.idioma); aplicar(b.dataset.idioma); }));

  window.I18N = { t };
  if (ler() === 'en') aplicar('en');
})();
