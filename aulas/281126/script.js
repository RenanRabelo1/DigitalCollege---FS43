// Dados iniciais
let itens = [
  { id: 1, nome: "Bruschetta de tomate", categoria: "Entradas", preco: 24, descricao: "Pão italiano, tomate e manjericão", foto: "bruschetta.jpg", disponivel: true },
  { id: 2, nome: "Salada caprese", categoria: "Entradas", preco: 32, descricao: "Mussarela de búfala e pesto", foto: "caprese.jpg", disponivel: true },
  { id: 3, nome: "Risotto de funghi", categoria: "Pratos", preco: 58, descricao: "Arroz arbóreo, mix de cogumelos, parmesão e azeite de trufas. Serve uma pessoa.", foto: "risoto-funghi.jpg", disponivel: true },
  { id: 4, nome: "Hambúrguer da casa", categoria: "Pratos", preco: 46, descricao: "180 g, queijo prato e maionese defumada", foto: "hamburguer.jpg", disponivel: true },
  { id: 5, nome: "Pizza margherita", categoria: "Pratos", preco: 52, descricao: "Molho artesanal e mussarela", foto: "pizza.jpg", disponivel: false },
  { id: 6, nome: "Tiramisù", categoria: "Sobremesas", preco: 28, descricao: "Mascarpone, café e cacau", foto: "tiramisu.jpg", disponivel: true },
  { id: 7, nome: "Pudim de leite", categoria: "Sobremesas", preco: 16, descricao: "Calda de caramelo", foto: "pudim.jpg", disponivel: true },
  { id: 8, nome: "Suco de laranja", categoria: "Bebidas", preco: 12, descricao: "Natural, 400 ml", foto: "suco.jpg", disponivel: true },
];

let selecionadoId = 3;
let categoriaAtual = "Todos";
let proximoId = 9;

const $ = (id) => document.getElementById(id);
const formatar = (n) => "R$ " + n.toFixed(2).replace(".", ",");

// ---------- Lista ----------
function renderLista() {
  const busca = $("busca").value.toLowerCase();
  const filtrados = itens.filter((i) =>
    (categoriaAtual === "Todos" || i.categoria === categoriaAtual) &&
    i.nome.toLowerCase().includes(busca)
  );

  $("tabela").innerHTML = filtrados.map((i) => `
    <tr data-id="${i.id}" class="${i.id === selecionadoId ? "selecionado" : ""}">
      <td>
        <div class="item">
          <div class="avatar ${i.categoria}">${i.nome[0]}</div>
          <div><strong>${i.nome}</strong><small>${i.descricao}</small></div>
        </div>
      </td>
      <td>${i.categoria}</td>
      <td class="preco">${formatar(i.preco)}</td>
      <td><span class="status ${i.disponivel ? "" : "off"}">${i.disponivel ? "Disponível" : "Indisponível"}</span></td>
      <td>
        <button class="icone" data-editar="${i.id}">✎</button>
        <button class="icone del" data-excluir="${i.id}">🗑</button>
      </td>
    </tr>`).join("");

  const disp = itens.filter((i) => i.disponivel).length;
  $("contagem").textContent = `${itens.length} itens cadastrados · ${disp} disponíveis`;
}

// ---------- Formulário ----------
function preencherForm(item) {
  $("tituloForm").textContent = item ? "Editar item" : "Novo item";
  $("subForm").textContent = item ? `${item.nome} · selecionado na lista` : "Preencha os dados do novo item";
  $("nome").value = item ? item.nome : "";
  $("categoria").value = item ? item.categoria : "Entradas";
  $("preco").value = item ? item.preco.toFixed(2).replace(".", ",") : "";
  $("descricao").value = item ? item.descricao : "";
  $("fotoNome").textContent = item && item.foto ? item.foto : "sem foto";
  $("disponivel").checked = item ? item.disponivel : true;
}

function lerForm() {
  return {
    nome: $("nome").value.trim(),
    categoria: $("categoria").value,
    preco: parseFloat($("preco").value.replace(",", ".")) || 0,
    descricao: $("descricao").value.trim(),
    foto: $("fotoNome").textContent === "sem foto" ? "" : $("fotoNome").textContent,
    disponivel: $("disponivel").checked,
  };
}

function selecionar(id) {
  selecionadoId = id;
  preencherForm(itens.find((i) => i.id === id));
  renderLista();
}

function atualizarHora() {
  const h = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  $("publicado").textContent = `Cardápio publicado · atualizado hoje às ${h}`;
}

// ---------- Ações ----------
$("btnSalvar").onclick = () => {
  const dados = lerForm();
  if (!dados.nome) return alert("Informe o nome do item.");
  if (selecionadoId === null) return $("btnCriar").click();
  Object.assign(itens.find((i) => i.id === selecionadoId), dados);
  atualizarHora();
  selecionar(selecionadoId);
};

$("btnCriar").onclick = () => {
  const dados = lerForm();
  if (!dados.nome) return alert("Informe o nome do item.");
  const novo = { id: proximoId++, ...dados };
  itens.push(novo);
  atualizarHora();
  selecionar(novo.id);
};

function excluir(id) {
  if (id === null || !confirm("Excluir este item?")) return;
  itens = itens.filter((i) => i.id !== id);
  if (selecionadoId === id) {
    selecionadoId = null;
    preencherForm(null);
  }
  atualizarHora();
  renderLista();
}

$("btnExcluir").onclick = () => excluir(selecionadoId);

$("btnNovo").onclick = () => {
  selecionadoId = null;
  preencherForm(null);
  renderLista();
  $("nome").focus();
};

$("btnFoto").onclick = () => {
  const nome = prompt("Nome do arquivo da foto:", "foto.jpg");
  if (nome) $("fotoNome").textContent = nome;
};

$("busca").oninput = renderLista;

document.querySelectorAll(".chip").forEach((chip) => {
  chip.onclick = () => {
    document.querySelector(".chip.ativo").classList.remove("ativo");
    chip.classList.add("ativo");
    categoriaAtual = chip.dataset.cat;
    renderLista();
  };
});

$("tabela").onclick = (e) => {
  const del = e.target.closest("[data-excluir]");
  if (del) return excluir(Number(del.dataset.excluir));
  const linha = e.target.closest("tr[data-id]");
  if (linha) selecionar(Number(linha.dataset.id));
};

// ---------- Início ----------
atualizarHora();
selecionar(selecionadoId);
