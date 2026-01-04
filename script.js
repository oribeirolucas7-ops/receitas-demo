function esconderAbas() {
  document.querySelectorAll(".aba").forEach(aba => {
    aba.style.display = "none";
  });
}

function voltarHome() {
  esconderAbas();
  document.getElementById("home").style.display = "block";
}

// Abertura das abas
function abrirCategoria() {
  esconderAbas();
  document.getElementById("categoria").style.display = "block";
}

function abrirTempo() {
  esconderAbas();
  document.getElementById("tempo").style.display = "block";
}

function abrirDificuldade() {
  esconderAbas();
  document.getElementById("dificuldade").style.display = "block";
}

// Banco de receitas
const receitas = {
  "Omelete Fit": {
    descricao: "Uma omelete proteica, rápida e ideal para quem busca uma refeição fitness e prática.",
    ingredientes: [
      "2 ovos",
      "Sal a gosto",
      "Cheiro verde",
      "Azeite",
      "Legumes picados"
    ],
    preparo: [
      "Bata os ovos com sal.",
      "Aqueça a frigideira com azeite.",
      "Adicione os legumes.",
      "Despeje os ovos.",
      "Cozinhe até dourar."
    ]
  },

  "Lasanha Caseira": {
    descricao: "Lasanha clássica, perfeita para almoços de domingo.",
    ingredientes: [
      "Massa de lasanha",
      "Carne moída",
      "Molho de tomate",
      "Queijo",
      "Presunto"
    ],
    preparo: [
      "Monte camadas de massa, molho e queijo.",
      "Leve ao forno por 40 minutos."
    ]
  },

  "Bolo de Cenoura": {
    descricao: "Bolo fofinho com cobertura de chocolate.",
    ingredientes: [
      "Cenouras",
      "Farinha",
      "Açúcar",
      "Ovos",
      "Chocolate"
    ],
    preparo: [
      "Bata tudo no liquidificador.",
      "Asse por 40 minutos."
    ]
  },

  "Arroz à Grega": {
    descricao: "Arroz colorido com legumes, simples e rápido.",
    ingredientes: [
      "Arroz",
      "Cenoura",
      "Ervilha",
      "Milho",
      "Temperos"
    ],
    preparo: [
      "Cozinhe o arroz.",
      "Refogue os legumes.",
      "Misture tudo."
    ]
  }
};

// Exibir receita completa
function mostrarReceita(nome) {
  const r = receitas[nome];

  document.getElementById("tituloReceita").innerText = nome;
  document.getElementById("descricaoReceita").innerText = r.descricao;

  const ing = document.getElementById("ingredientesLista");
  ing.innerHTML = "";
  r.ingredientes.forEach(i => {
    ing.innerHTML += `<li>${i}</li>`;
  });

  const prep = document.getElementById("preparoLista");
  prep.innerHTML = "";
  r.preparo.forEach(p => {
    prep.innerHTML += `<li>${p}</li>`;
  });

  esconderAbas();
  document.getElementById("receita").style.display = "block";
}
