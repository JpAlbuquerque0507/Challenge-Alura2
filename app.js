//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function adicionarAmigo() {
    let input = document.getElementById("amigo");

    if (input.value === "") {
        alert("Digite um nome válido!");
        input.value = "";

        input.focus();
        return;
    }
    amigos.push(input.value);
    atualizarLista();
    console.log("Lista atual:", amigos);
}

function atualizarLista() {
    let lista = document.getElementById("listaAmigos")
    lista.innerHTML = "";
    amigos.forEach(itens => {
        let li = document.createElement("li");
        li.textContent = itens
        lista.appendChild(li)
    })


}

function sortearAmigo() {
    if (amigos.length == 0) {
        alert("Não há nomes na lista!");
        return;

    }
    let index = Math.floor(Math.random() * amigos.length)
    let resultado = amigos[index]
    let sorteio = document.getElementById("resultado")
    sorteio.innerHTML = ""
    let ganhador = document.createElement("li")
    ganhador.textContent = "O amigo sorteado foi: " +resultado
    sorteio.appendChild(ganhador)
}