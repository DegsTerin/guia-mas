const textos = {
  pt: {
    htmlLang: "pt-BR",
    documentTitle: "Guia Mas",
    nextLanguage: "EN",
    languageAria: "Mudar idioma para ingles",
    eyebrow: "Guia Mas",
    title: "Encontre servicos e lojas perto de voce",
    subtitle: "Busque por nome ou categoria e fale direto com o atendimento.",
    searchLabel: "O que voce procura?",
    searchPrefix: "Buscar",
    searchPlaceholder: "Ex: farmacia, mecanico, restaurante...",
    clearFilters: "Limpar filtros",
    emptyTitle: "Nenhuma empresa encontrada",
    emptyText: "Tente buscar por outro nome, categoria ou limpe os filtros.",
    loading: "Carregando empresas...",
    all: "Todas",
    schedule: "Horario",
    phone: "Telefone",
    phoneUnavailable: "Telefone indisponivel",
    address: "Endereco",
    call: "Ligar",
    whatsapp: "WhatsApp",
    whatsappUnavailable: "WhatsApp indisponivel",
    directions: "Rotas",
    foundNone: "Nenhuma empresa encontrada",
    foundOne: "1 empresa encontrada",
    foundMany: "empresas encontradas",
    message: (nome) => `Ola, encontrei ${nome} no Guia Mas e gostaria de atendimento.`,
    callAria: (nome) => `Ligar para ${nome}`,
    whatsappAria: (nome) => `Abrir WhatsApp de ${nome}`,
    directionsAria: (nome) => `Ver rota para ${nome}`
  },
  en: {
    htmlLang: "en",
    documentTitle: "Guia Mas",
    nextLanguage: "PT",
    languageAria: "Change language to Portuguese",
    eyebrow: "Guia Mas",
    title: "Find services and shops near you",
    subtitle: "Search by name or category and contact businesses directly.",
    searchLabel: "What are you looking for?",
    searchPrefix: "Search",
    searchPlaceholder: "Ex: pharmacy, mechanic, restaurant...",
    clearFilters: "Clear filters",
    emptyTitle: "No businesses found",
    emptyText: "Try another name, category, or clear the filters.",
    loading: "Loading businesses...",
    all: "All",
    schedule: "Hours",
    phone: "Phone",
    phoneUnavailable: "Phone unavailable",
    address: "Address",
    call: "Call",
    whatsapp: "WhatsApp",
    whatsappUnavailable: "WhatsApp unavailable",
    directions: "Directions",
    foundNone: "No businesses found",
    foundOne: "1 business found",
    foundMany: "businesses found",
    message: (nome) => `Hello, I found ${nome} on Guia Mas and would like assistance.`,
    callAria: (nome) => `Call ${nome}`,
    whatsappAria: (nome) => `Open ${nome} on WhatsApp`,
    directionsAria: (nome) => `Get directions to ${nome}`
  }
};

const categoriasTraduzidas = {
  Eletricista: { pt: "Eletricista", en: "Electrician" },
  Mecanico: { pt: "Mecanico", en: "Mechanic" },
  Restaurante: { pt: "Restaurante", en: "Restaurant" },
  Farmacia: { pt: "Farmacia", en: "Pharmacy" },
  Padaria: { pt: "Padaria", en: "Bakery" },
  Ferramentas: { pt: "Ferramentas", en: "Tools" },
  "Material de Construcao": { pt: "Material de Construcao", en: "Building Supplies" },
  Papelaria: { pt: "Papelaria", en: "Stationery" },
  Clinica: { pt: "Clinica", en: "Clinic" },
  Mercado: { pt: "Mercado", en: "Market" },
  Chaveiro: { pt: "Chaveiro", en: "Locksmith" },
  Lanchonete: { pt: "Lanchonete", en: "Snack Bar" },
  Quitanda: { pt: "Quitanda", en: "Greengrocer" },
  Roupas: { pt: "Roupas", en: "Clothing" },
  Piscinas: { pt: "Piscinas", en: "Pools" },
  Serralheria: { pt: "Serralheria", en: "Metalwork" },
  "Industria Alimenticia": { pt: "Industria Alimenticia", en: "Food Industry" }
};

const keywordMap = {
  pao: "Padaria",
  paes: "Padaria",
  padaria: "Padaria",
  bolo: "Padaria",
  cafe: "Padaria",
  doce: "Padaria",
  salgado: "Padaria",
  baguete: "Padaria",

  parafuso: "Ferramentas",
  ferramenta: "Ferramentas",
  ferramentas: "Ferramentas",
  furadeira: "Ferramentas",
  martelo: "Ferramentas",
  chave: "Ferramentas",
  alicate: "Ferramentas",
  broca: "Ferramentas",

  cimento: "Material de Construcao",
  areia: "Material de Construcao",
  tijolo: "Material de Construcao",
  tinta: "Material de Construcao",
  argamassa: "Material de Construcao",
  telha: "Material de Construcao",

  lapis: "Papelaria",
  caderno: "Papelaria",
  caneta: "Papelaria",
  borracha: "Papelaria",
  mochila: "Papelaria",
  papel: "Papelaria",
  cartolina: "Papelaria",

  remedio: "Farmacia",
  remedios: "Farmacia",
  medicamento: "Farmacia",
  medicamentos: "Farmacia",
  farmacia: "Farmacia",

  eletricista: "Eletricista",
  tomada: "Eletricista",
  energia: "Eletricista",
  fiacao: "Eletricista",
  instalacao: "Eletricista",

  mecanico: "Mecanico",
  mecanica: "Mecanico",
  carro: "Mecanico",
  pneu: "Mecanico",
  oleo: "Mecanico",
  motor: "Mecanico",

  comida: "Restaurante",
  almoco: "Restaurante",
  jantar: "Restaurante",
  restaurante: "Restaurante",
  marmita: "Restaurante",
  lanche: "Lanchonete",
  lanchonete: "Lanchonete",
  hamburguer: "Lanchonete",
  sushi: "Lanchonete",
  pizza: "Lanchonete",

  mercado: "Mercado",
  supermercado: "Mercado",
  compra: "Mercado",
  compras: "Mercado",
  alimento: "Mercado",
  fruta: "Quitanda",
  frutas: "Quitanda",
  verdura: "Quitanda",
  verduras: "Quitanda",

  chaveiro: "Chaveiro",
  fechadura: "Chaveiro",
  cadeado: "Chaveiro",
  copia: "Chaveiro",

  clinica: "Clinica",
  consulta: "Clinica",
  medico: "Clinica",
  exame: "Clinica"
};

const horariosTraduzidos = {
  "Segunda a sexta, 06:30 as 20:00; sabado, 06:30 as 18:00; domingo, 07:00 as 11:00 e 14:00 as 18:00": "Monday to Friday, 6:30 AM to 8 PM; Saturday, 6:30 AM to 6 PM; Sunday, 7 AM to 11 AM and 2 PM to 6 PM",
  "Segunda a sexta, 06:30 as 19:30; sabado, 06:30 as 17:00; domingo, 07:00 as 12:00": "Monday to Friday, 6:30 AM to 7:30 PM; Saturday, 6:30 AM to 5 PM; Sunday, 7 AM to 12 PM",
  "Segunda a sabado, 07:00 as 19:00": "Monday to Saturday, 7 AM to 7 PM",
  "Segunda a sabado, 10:30 as 14:00; exceto feriados": "Monday to Saturday, 10:30 AM to 2 PM; except public holidays",
  "Quarta a sexta, 10:00 as 22:00; sabado, 09:00 as 22:00; domingo, 09:00 as 17:00": "Wednesday to Friday, 10 AM to 10 PM; Saturday, 9 AM to 10 PM; Sunday, 9 AM to 5 PM",
  "Segunda a sexta, 09:00 as 18:00": "Monday to Friday, 9 AM to 6 PM",
  "Quarta a domingo, 18:00 as 22:00": "Wednesday to Sunday, 6 PM to 10 PM",
  "Todos os dias, 05:00 as 18:00": "Every day, 5 AM to 6 PM",
  "Consulte o estabelecimento": "Check with the business"
};

const icones = {
  telefone: `
    <svg class="icone-acao" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.59 2.5a2 2 0 0 1-.45 2.11L9 10.57a16 16 0 0 0 4.43 4.43l1.24-1.24a2 2 0 0 1 2.11-.45c.8.27 1.64.47 2.5.59A2 2 0 0 1 22 16.92z"></path>
    </svg>
  `,
  whatsapp: `
    <svg class="icone-acao" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.56 0 .24 5.31.24 11.85c0 2.09.55 4.14 1.59 5.94L.15 24l6.35-1.66a11.84 11.84 0 0 0 5.6 1.43h.01c6.54 0 11.86-5.31 11.86-11.85 0-3.17-1.23-6.15-3.45-8.44zM12.1 21.77h-.01a9.84 9.84 0 0 1-5.02-1.37l-.36-.21-3.77.99 1-3.67-.24-.38a9.86 9.86 0 0 1-1.5-5.28C2.2 6.42 6.64 2 12.11 2a9.78 9.78 0 0 1 6.99 2.9 9.85 9.85 0 0 1 2.89 7.02c0 5.43-4.44 9.85-9.89 9.85zm5.42-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"></path>
    </svg>
  `
};

const dadosLocais = [
  {
    nome: "Padaria e Confeitaria da Oma",
    categoria: "Padaria",
    telefone: "+554733780942",
    whatsapp: "",
    endereco: "Rua Campinas, 615, Patrimonio, Massaranduba - SC",
    horario: "Segunda a sexta, 06:30 as 20:00; sabado, 06:30 as 18:00; domingo, 07:00 as 11:00 e 14:00 as 18:00"
  },
  {
    nome: "Panificadora Bauer",
    categoria: "Padaria",
    telefone: "+554733791699",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 4838, Centro, Massaranduba - SC",
    horario: "Segunda a sexta, 06:30 as 19:30; sabado, 06:30 as 17:00; domingo, 07:00 as 12:00"
  },
  {
    nome: "Padaria, Confeitaria e Restaurante Bublitz",
    categoria: "Padaria",
    telefone: "+554733791556",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 367, Centro, Massaranduba - SC",
    horario: "Segunda a sabado, 07:00 as 19:00"
  },
  {
    nome: "Farmacia Santo Antonio",
    categoria: "Farmacia",
    telefone: "+554733791951",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 2306, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Restaurante e Lanchonete do Vanto",
    categoria: "Restaurante",
    telefone: "+554733790144",
    whatsapp: "",
    endereco: "Rua 25 de Julho, 1055, Centro, Massaranduba - SC",
    horario: "Segunda a sabado, 10:30 as 14:00; exceto feriados"
  },
  {
    nome: "Pesque Pague Restaurante Dori",
    categoria: "Restaurante",
    telefone: "+554733791848",
    whatsapp: "",
    endereco: "Rua Padre Silvio Micheluzzi, 731, Guarani Mirim, Massaranduba - SC",
    horario: "Quarta a sexta, 10:00 as 22:00; sabado, 09:00 as 22:00; domingo, 09:00 as 17:00"
  },
  {
    nome: "Comercio de Material de Construcao Micar",
    categoria: "Material de Construcao",
    telefone: "+554733791060",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 3567, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Meyer Comercio e Servicos",
    categoria: "Ferramentas",
    telefone: "+554733795120",
    whatsapp: "",
    endereco: "Rua Helga Guesser, 247, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Fisioclinica Reabilitacao Massaranduba",
    categoria: "Clinica",
    telefone: "+554733791208",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 4745, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Mercado Ideal",
    categoria: "Mercado",
    telefone: "+554733794943",
    whatsapp: "",
    endereco: "Rua, s/n, Ribeirao da Lagoa, Massaranduba - SC",
    horario: "Segunda a sexta, 09:00 as 18:00"
  },
  {
    nome: "Aloha Sushi E Burger",
    categoria: "Lanchonete",
    telefone: "+5547996534163",
    whatsapp: "+5547996534163",
    endereco: "Rua 11 de Novembro, 2558, Massaranduba - SC",
    horario: "Quarta a domingo, 18:00 as 22:00"
  },
  {
    nome: "Trio Delicia",
    categoria: "Lanchonete",
    telefone: "+554733791179",
    whatsapp: "",
    endereco: "Centro, Massaranduba - SC",
    horario: "Todos os dias, 05:00 as 18:00"
  },
  {
    nome: "Agro-Massaranduba",
    categoria: "Quitanda",
    telefone: "",
    whatsapp: "",
    endereco: "Estrada Sete de Janeiro, s/n, Sete de Janeiro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Farmacia e Drogaria Essencialfarma",
    categoria: "Farmacia",
    telefone: "",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 3511, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Logus Auto Eletrica e Pecas",
    categoria: "Mecanico",
    telefone: "",
    whatsapp: "",
    endereco: "Rua Campinas, 320, Campinha, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Supermercado MH",
    categoria: "Mercado",
    telefone: "",
    whatsapp: "",
    endereco: "Rua 7 de Setembro, 981, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Mercado MG",
    categoria: "Mercado",
    telefone: "",
    whatsapp: "",
    endereco: "Rua Ribeirao da Lagoa, s/n, Ribeirao da Lagoa, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Padaria e Mercearia Winter",
    categoria: "Mercado",
    telefone: "",
    whatsapp: "",
    endereco: "Rua Primeiro Braco do Norte, s/n, Braco do Norte, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Valmir Lazzaris",
    categoria: "Mercado",
    telefone: "",
    whatsapp: "",
    endereco: "Rua Geral Braco Seco, 66, Area Rural, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Loja Central",
    categoria: "Roupas",
    telefone: "",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 2590, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Massaranduba Piscinas",
    categoria: "Piscinas",
    telefone: "",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 3193, Sala 02, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Mecanica Ronchi",
    categoria: "Serralheria",
    telefone: "",
    whatsapp: "",
    endereco: "Rua 11 de Novembro, 302, Sala 01 B, Centro, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  },
  {
    nome: "Multsoy Industria e Comercio de Alimentos",
    categoria: "Industria Alimenticia",
    telefone: "",
    whatsapp: "",
    endereco: "Rodovia SC 108, 9911, Industrial Zeferino Kuklinski, Massaranduba - SC",
    horario: "Consulte o estabelecimento"
  }
];

const idiomaInicial = obterIdiomaInicial();

const estado = {
  empresas: [],
  busca: "",
  categoria: textos[idiomaInicial].all,
  idioma: idiomaInicial
};

const elementos = {
  busca: document.querySelector("#busca"),
  categorias: document.querySelector("#categorias"),
  lista: document.querySelector("#listaEmpresas"),
  contador: document.querySelector("#contador"),
  semResultados: document.querySelector("#semResultados"),
  limparFiltros: document.querySelector("#limparFiltros"),
  alternarIdioma: document.querySelector("#alternarIdioma")
};

document.addEventListener("DOMContentLoaded", iniciar);

async function iniciar() {
  aplicarIdioma();
  estado.empresas = await carregarEmpresas();
  criarCategorias();
  adicionarEventos();
  renderizar();
}

async function carregarEmpresas() {
  if (window.location.protocol === "file:") {
    return dadosLocais;
  }

  try {
    const resposta = await fetch("data.json", { cache: "no-store" });

    if (!resposta.ok) {
      throw new Error("Nao foi possivel carregar data.json");
    }

    return await resposta.json();
  } catch (erro) {
    console.warn(erro);
    return dadosLocais;
  }
}

function adicionarEventos() {
  elementos.busca.addEventListener("input", (evento) => {
    estado.busca = evento.target.value.trim().toLowerCase();
    renderizar();
  });

  elementos.limparFiltros.addEventListener("click", () => {
    estado.busca = "";
    estado.categoria = textos[estado.idioma].all;
    elementos.busca.value = "";
    criarCategorias();
    renderizar();
    elementos.busca.focus();
  });

  elementos.alternarIdioma.addEventListener("click", () => {
    estado.idioma = estado.idioma === "pt" ? "en" : "pt";
    estado.categoria = textos[estado.idioma].all;
    localStorage.setItem("guia-idioma", estado.idioma);
    aplicarIdioma();
    criarCategorias();
    renderizar();
  });
}

function criarCategorias() {
  const categorias = [
    textos[estado.idioma].all,
    ...new Set(estado.empresas.map((empresa) => traduzirCategoria(empresa.categoria)))
  ];

  elementos.categorias.innerHTML = categorias
    .map((categoria) => {
      const ativo = categoria === estado.categoria ? "ativo" : "";
      return `<button class="categoria-botao ${ativo}" type="button" data-categoria="${escapeHtml(categoria)}">${escapeHtml(categoria)}</button>`;
    })
    .join("");

  document.querySelectorAll(".categoria-botao").forEach((botao) => {
    botao.addEventListener("click", () => {
      estado.categoria = botao.dataset.categoria;
      criarCategorias();
      renderizar();
    });
  });
}

function renderizar() {
  const empresasFiltradas = buscarEmpresas();

  elementos.lista.innerHTML = empresasFiltradas.map(criarCartao).join("");
  elementos.semResultados.hidden = empresasFiltradas.length > 0;
  elementos.contador.textContent = criarTextoContador(empresasFiltradas.length);
}

function buscarEmpresas() {
  const termoBusca = normalizarTexto(estado.busca);

  if (termoBusca) {
    return buscarPorTexto(termoBusca);
  }

  return estado.empresas.filter((empresa) => {
    const categoriaVisivel = traduzirCategoria(empresa.categoria);
    return estado.categoria === textos[estado.idioma].all || categoriaVisivel === estado.categoria;
  });
}

function buscarPorTexto(termoBusca) {
  const resultadoPorNome = estado.empresas.filter((empresa) => {
    return normalizarTexto(empresa.nome).includes(termoBusca);
  });

  if (resultadoPorNome.length > 0) {
    return resultadoPorNome;
  }

  const categoriaMapeada = obterCategoriaPorPalavraChave(termoBusca);

  if (categoriaMapeada) {
    return estado.empresas.filter((empresa) => {
      return normalizarTexto(empresa.categoria) === normalizarTexto(categoriaMapeada);
    });
  }

  return estado.empresas.filter((empresa) => {
    const categoriaVisivel = traduzirCategoria(empresa.categoria);
    const textoBusca = [
      empresa.nome,
      empresa.categoria,
      categoriaVisivel,
      empresa.endereco
    ].map(normalizarTexto).join(" ");

    return textoBusca.includes(termoBusca);
  });
}

function obterCategoriaPorPalavraChave(termoBusca) {
  if (keywordMap[termoBusca]) {
    return keywordMap[termoBusca];
  }

  const palavras = termoBusca.split(/\s+/).filter(Boolean);
  const palavraEncontrada = palavras.find((palavra) => keywordMap[palavra]);

  return palavraEncontrada ? keywordMap[palavraEncontrada] : null;
}

function criarCartao(empresa) {
  const t = textos[estado.idioma];
  const telefone = limparNumero(empresa.telefone);
  const whatsapp = limparNumero(empresa.whatsapp);
  const enderecoMaps = encodeURIComponent(empresa.endereco);
  const mensagem = encodeURIComponent(t.message(empresa.nome));
  const botaoTelefone = telefone
    ? `
        <a class="acao ligar" href="tel:+${telefone}" aria-label="${escapeHtml(t.callAria(empresa.nome))}">
          ${icones.telefone}
          <span>${escapeHtml(t.call)}</span>
        </a>
      `
    : `
        <button class="acao ligar desativado" type="button" disabled aria-label="${escapeHtml(t.phoneUnavailable)}">
          ${icones.telefone}
          <span>${escapeHtml(t.call)}</span>
        </button>
      `;
  const botaoWhatsapp = whatsapp
    ? `
        <a class="acao whatsapp" href="https://wa.me/${whatsapp}?text=${mensagem}" target="_blank" rel="noopener" aria-label="${escapeHtml(t.whatsappAria(empresa.nome))}">
          ${icones.whatsapp}
          <span>${escapeHtml(t.whatsapp)}</span>
        </a>
      `
    : `
        <button class="acao whatsapp desativado" type="button" disabled aria-label="${escapeHtml(t.whatsappUnavailable)}">
          ${icones.whatsapp}
          <span>${escapeHtml(t.whatsapp)}</span>
        </button>
      `;

  return `
    <article class="cartao">
      <div class="cartao-topo">
        <h3>${escapeHtml(empresa.nome)}</h3>
        <span class="categoria-tag">${escapeHtml(traduzirCategoria(empresa.categoria))}</span>
      </div>

      <dl class="detalhes">
        <div class="detalhe">
          <dt><strong>${escapeHtml(t.schedule)}</strong></dt>
          <dd>${escapeHtml(traduzirHorario(empresa.horario))}</dd>
        </div>
        <div class="detalhe">
          <dt><strong>${escapeHtml(t.phone)}</strong></dt>
          <dd>${escapeHtml(formatarTelefone(empresa.telefone))}</dd>
        </div>
        <div class="detalhe">
          <dt><strong>${escapeHtml(t.address)}</strong></dt>
          <dd>${escapeHtml(empresa.endereco)}</dd>
        </div>
      </dl>

      <div class="acoes">
        ${botaoTelefone}
        ${botaoWhatsapp}
        <a class="acao mapa" href="https://www.google.com/maps/search/?api=1&query=${enderecoMaps}" target="_blank" rel="noopener" aria-label="${escapeHtml(t.directionsAria(empresa.nome))}">${escapeHtml(t.directions)}</a>
      </div>
    </article>
  `;
}

function criarTextoContador(total) {
  const t = textos[estado.idioma];

  if (total === 0) {
    return t.foundNone;
  }

  if (total === 1) {
    return t.foundOne;
  }

  return `${total} ${t.foundMany}`;
}

function aplicarIdioma() {
  const t = textos[estado.idioma];

  document.documentElement.lang = t.htmlLang;
  document.title = t.documentTitle;
  elementos.busca.placeholder = t.searchPlaceholder;
  elementos.contador.textContent = t.loading;
  elementos.alternarIdioma.textContent = t.nextLanguage;
  elementos.alternarIdioma.setAttribute("aria-label", t.languageAria);

  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const chave = elemento.dataset.i18n;
    elemento.textContent = t[chave];
  });
}

function traduzirCategoria(categoria) {
  return categoriasTraduzidas[categoria]?.[estado.idioma] || categoria;
}

function traduzirHorario(horario) {
  if (estado.idioma === "pt") {
    return horario;
  }

  return horariosTraduzidos[horario] || horario;
}

function obterIdiomaInicial() {
  const idiomaUrl = new URLSearchParams(window.location.search).get("lang");

  if (idiomaUrl === "en" || idiomaUrl === "pt") {
    return idiomaUrl;
  }

  return localStorage.getItem("guia-idioma") || "pt";
}

function normalizarTexto(texto) {
  return String(texto)
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function limparNumero(numero) {
  return String(numero).replace(/\D/g, "");
}

function formatarTelefone(numero) {
  const limpo = limparNumero(numero);

  if (limpo.length === 13) {
    return `+${limpo.slice(0, 2)} (${limpo.slice(2, 4)}) ${limpo.slice(4, 9)}-${limpo.slice(9)}`;
  }

  if (limpo.length === 12) {
    return `+${limpo.slice(0, 2)} (${limpo.slice(2, 4)}) ${limpo.slice(4, 8)}-${limpo.slice(8)}`;
  }

  return numero;
}

function escapeHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
