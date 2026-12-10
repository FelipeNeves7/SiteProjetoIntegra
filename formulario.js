/* ------- CARREGAR TEMA DO SITE ------- */
const temaSalvo = localStorage.getItem("temaLoop");

if (temaSalvo === "white") {

    document.body.classList.add("light-mode");

} else {

    document.body.classList.remove("light-mode");
}


/* ------- SELETOR DE SERVIÇOS ------- */
const formularioSeletor = document.getElementById("formularioSeletor");

const seletorServico = document.getElementById("seletorServico");

const textoServico = document.getElementById("textoServico");

const listaServicos = document.getElementById("listaServicos");

const opcoesServicos = document.querySelectorAll(".seletor-opcoes button");

const campoServico = document.getElementById("servico");

const erroServico = document.getElementById("erroServico");


/* ------- ABRIR SELETOR ------- */
function abrirSeletor() {

    formularioSeletor.classList.add("aberto");

    seletorServico.setAttribute("aria-expanded", "true");

    listaServicos.inert = false;
}


/* ------- FECHAR SELETOR ------- */
function fecharSeletor() {

    formularioSeletor.classList.remove("aberto");

    seletorServico.setAttribute("aria-expanded", "false");

    listaServicos.inert = true;
}


/* ------- CLIQUE NO SELETOR ------- */
seletorServico.addEventListener("click", () => {

    if (formularioSeletor.classList.contains("aberto")) {

        fecharSeletor();

    } else {

        abrirSeletor();
    }
});


/* ------- SELECIONAR UMA OPÇÃO ------- */
opcoesServicos.forEach(opcao => {

    opcao.addEventListener("click", () => {

        textoServico.textContent = opcao.textContent.trim();

        campoServico.value = opcao.dataset.valor;

        opcoesServicos.forEach(item => {

            item.classList.remove("selecionado");
        });

        opcao.classList.add("selecionado");

        erroServico.textContent = "";

        seletorServico.removeAttribute("aria-invalid");

        fecharSeletor();

        seletorServico.focus();
    });
});


/* ------- FECHAR AO CLICAR FORA ------- */
document.addEventListener("click", evento => {

    if (!formularioSeletor.contains(evento.target)) {

        fecharSeletor();
    }
});


/* ------- FECHAR COM A TECLA ESC ------- */
document.addEventListener("keydown", evento => {

    if (
        evento.key === "Escape" &&
        formularioSeletor.classList.contains("aberto")
    ) {

        fecharSeletor();

        seletorServico.focus();
    }
});


/* ------- VALIDAÇÃO DO FORMULÁRIO ------- */
const formularioContato = document.getElementById("formularioContato");

const formularioStatus = document.getElementById("formularioStatus");

formularioContato.addEventListener("submit", evento => {

    evento.preventDefault();

    formularioStatus.textContent = "";

    if (campoServico.value === "") {

        erroServico.textContent = "Selecione uma opção.";

        seletorServico.setAttribute("aria-invalid", "true");

        seletorServico.focus();

        abrirSeletor();

        return;
    }


    /* ------- SALVAR TEMA ATUAL ------- */
    const temaAtual = document.body.classList.contains("light-mode")
        ? "white"
        : "black";

    localStorage.setItem("temaLoop", temaAtual);


    /* ------- VOLTAR PARA A PÁGINA INICIAL ------- */

    window.location.href = "./index.html";
});