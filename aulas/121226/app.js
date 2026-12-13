// let h1 = document.getElementById()
// let texto = document.getElementsByClassName()
// let paragrafo = document.getElementsByTagName()

//Capturando elementos com querySelector
let h1 = document.querySelector("h1")

//Escrevendo texto dentro de tags
h1.innerText += " Oi som"
console.log(h1);

//escrevendo tag dentro de tag
h1.innerHTML += "<i> Teste inner HTML</i>"

//Escrevendo na tag h1
// h1.innerText = "Olá mundo"

//Adicionando classes CSS
h1.classList.add("vermelho")

//Remover classe CSS
h1.classList.remove("vermelho")

//Eventos
function toggle() {
    //Toggle Alternando classes
    h1.classList.toggle("vermelho")
}


function gerarModalCadastro() {
    let body = document.querySelector("body")

    body.innerHTML += `
        <div class="modal" id="modalCadastro">
        <div class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="tituloModal">
            <div class="modal-topo">
            <h2 id="tituloModal">Novo usuário</h2>
            <button type="button" class="fechar" id="btnFechar" aria-label="Fechar" onclick="removerModalCadastro()">×</button>
            </div>

            <form id="formCadastro">
            <label>Nome
                <input type="text" name="nome" required>
            </label>
            <label>E-mail
                <input type="email" name="email" required>
            </label>
            <div class="linha">
                <label>Perfil
                <select name="perfil">
                    <option>Administrador</option>
                    <option>Operador</option>
                    <option>Consulta</option>
                </select>
                </label>
                <label>Status
                <select name="status">
                    <option>Ativo</option>
                    <option>Inativo</option>
                </select>
                </label>
            </div>
            <div class="acoes">
                <button type="button" class="btn" id="btnCancelar">Cancelar</button>
                <button type="submit" class="btn btn-primario">Salvar usuário</button>
            </div>
            </form>
        </div>
        </div>
    `
}

function removerModalCadastro(params) {
    let modal = document.querySelector("#modalCadastro")
    let body = document.querySelector("body")

    //Remove elementos de dentro do HTML
    body.removeChild(modal)
} 