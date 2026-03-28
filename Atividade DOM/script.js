// CONTADOR
let contador = 0;

const spanContador = document.getElementById("contador");
const botaoMais = document.getElementById("botao Mais");
const botaoMenos = document.getElementById("botao Menos");

botaoMais.addEventListener("click", function () {
    contador++;
    spanContador.textContent = contador;
});

botaoMenos.addEventListener("click", function () {
    if (contador > 0) {
        contador--;
        spanContador.textContent = contador;
    } else {
        alert("O contador já está em zero!");
    }
});

// ÁREA DE TEXTO
const inputTexto = document.getElementById("inputTexto");
const areaTexto = document.getElementById("areaTexto");
const contadorCaracteres = document.getElementById("contadorCaracteres");

// Contador de caracteres (sem espaço)
inputTexto.addEventListener("input", function () {
    let texto = inputTexto.value.replace(/\s/g, ""); // remove espaços
    contadorCaracteres.textContent = texto.length;
});

// Adicionar texto ao pressionar ENTER
inputTexto.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        let p = document.createElement("p");
        p.textContent = inputTexto.value;

        areaTexto.appendChild(p);

        inputTexto.value = "";
        contadorCaracteres.textContent = 0;
    }
});

const botaoLista = document.getElementById("botao Lista");
const tipoLista = document.getElementById("tipoLista");
const areaLista = document.getElementById("areaLista");

botaoLista.addEventListener("click", function () {
    let tipo = tipoLista.value;

    let lista = document.createElement(tipo);

    // adiciona alguns itens de exemplo
    for (let i = 1; i <= 3; i++) {
        let item = document.createElement("li");
        item.textContent = "Item " + i;
        lista.appendChild(item);
    }

    areaLista.appendChild(lista);
});

const botaoReset = document.getElementById("reset");

botaoReset.addEventListener("click", function () {
    // zerar contador
    contador = 0;
    spanContador.textContent = 0;

    // limpar textos
    areaTexto.innerHTML = "";

    // limpar listas
    areaLista.innerHTML = "";

    // limpar input
    inputTexto.value = "";
    contadorCaracteres.textContent = 0;
});