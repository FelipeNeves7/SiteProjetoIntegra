// ------- ELEMENTOS -------

const sol = document.getElementById("btn-sol");
const lua = document.getElementById("btn-lua");
const logo = document.getElementById("logo");


// ------- ALTERAR TEMA -------

function alterarTema(tema) {

    const modoClaro = tema === "white";

    document.body.classList.toggle("light-mode", modoClaro);

    // Alterar a logo
    logo.src = modoClaro
        ? "./Svg/LogoBlack.svg"
        : "./Svg/LogoWhite.svg";

    // Atualizar os botões
    sol.classList.toggle("ativo", modoClaro);
    lua.classList.toggle("ativo", !modoClaro);

    // Atualizar acessibilidade
    sol.setAttribute("aria-pressed", String(modoClaro));
    lua.setAttribute("aria-pressed", String(!modoClaro));

    // Salvar o tema escolhido
    localStorage.setItem("temaLoop", tema);
}


// ------- MODO CLARO -------

sol.addEventListener("click", function () {

    alterarTema("white");

});


// ------- MODO ESCURO -------

lua.addEventListener("click", function () {

    alterarTema("black");

});


// ------- RESTAURAR TEMA SALVO -------

alterarTema(localStorage.getItem("temaLoop") === "white"
    ? "white"
    : "black");


// ================= CHATBOT PURPLE =================
// ------- SELECIONAR ELEMENTOS -------
const abrirChatbot = document.getElementById("abrir-chatbot");
const fecharChatbot = document.getElementById("fechar-chatbot");
const janelaChatbot = document.getElementById("chatbot-janela");
const conversaChatbot = document.getElementById("chatbot-conversa");

let conversaIniciada = false;

// ------- ABRIR CHATBOT -------
abrirChatbot.addEventListener("click", function () {

    const aberto = janelaChatbot.classList.toggle("ativo");

    abrirChatbot.setAttribute("aria-expanded", aberto);

    if (aberto && !conversaIniciada) {

        iniciarConversa();

        conversaIniciada = true;
    }
});

// ------- FECHAR CHATBOT -------
fecharChatbot.addEventListener("click", function () {

    janelaChatbot.classList.remove("ativo");

    abrirChatbot.setAttribute("aria-expanded", "false");

    abrirChatbot.focus();
});

// ------- HORÁRIO REAL -------
function pegarHorario() {

    const agora = new Date();

    return agora.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
}

// ------- CRIAR MENSAGENS -------
function criarMensagem(texto, tipo) {

    const mensagem = document.createElement("div");

    mensagem.classList.add("mensagem-" + tipo);

    if (tipo === "purple") {

        const perfil = document.createElement("img");

        perfil.src = "./Img/PurplePerfil.png";
        perfil.alt = "Purple";
        perfil.classList.add("purple-perfil");

        mensagem.appendChild(perfil);
    }

    const conteudo = document.createElement("div");

    conteudo.classList.add("mensagem-conteudo");

    const paragrafo = document.createElement("p");

    paragrafo.classList.add("mensagem-texto");
    paragrafo.textContent = texto;

    const horario = document.createElement("span");

    horario.classList.add("mensagem-horario");
    horario.textContent = pegarHorario();

    conteudo.appendChild(paragrafo);
    conteudo.appendChild(horario);

    mensagem.appendChild(conteudo);

    conversaChatbot.appendChild(mensagem);

    rolarConversa();
}

// ------- ROLAGEM AUTOMÁTICA -------
function rolarConversa() {

    conversaChatbot.scrollTop =
        conversaChatbot.scrollHeight;
}

// ------- PERGUNTAS E RESPOSTAS -------
const perguntas = [

    {
        titulo: "Conhecer nossos serviços",

        icone: "./Svg/Servicos.svg",

        resposta: "A Loop une estratégia, soluções digitais e campanhas promocionais para conectar marcas e pessoas. Acesse nossa seção de Soluções e descubra como podemos impulsionar sua marca!"
    },

    {
        titulo: "Solicitar um orçamento",

        icone: "./Svg/Orcamento.svg",

        resposta: "Vamos transformar suas ideias em realidade! Entre em contato com nossa equipe para solicitar um orçamento personalizado."
    },

    {
        titulo: "Falar com nossa equipe",

        icone: "./Svg/Equipe.svg",

        resposta: "Nossa equipe está pronta para atender você! Acesse nossa seção de contato para conversar com um especialista."
    },

    {
        titulo: "Tirar uma dúvida",

        icone: "./Svg/Duvida.svg",

        resposta: "Será um prazer ajudar você! Para esclarecer suas dúvidas sobre a Loop e nossos serviços, acesse a seção de contato e converse com nossa equipe."
    }

];

// ------- MOSTRAR OPÇÕES -------
function mostrarOpcoes() {

    const opcoes = document.createElement("div");

    opcoes.classList.add("chatbot-opcoes");

    perguntas.forEach(function (pergunta) {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.classList.add("chatbot-opcao");

        const icone = document.createElement("img");

        icone.src = pergunta.icone;
        icone.alt = "";

        const titulo = document.createElement("span");

        titulo.textContent = pergunta.titulo;

        botao.appendChild(icone);
        botao.appendChild(titulo);

        botao.addEventListener("click", function () {

            opcoes.remove();

            criarMensagem(pergunta.titulo, "usuario");

            setTimeout(function () {

                criarMensagem(pergunta.resposta, "purple");

                mostrarBotaoVoltar();

            }, 800);

        });

        opcoes.appendChild(botao);

    });

    conversaChatbot.appendChild(opcoes);

    rolarConversa();
}

// ------- VOLTAR AO MENU PRINCIPAL -------
function mostrarBotaoVoltar() {

    const botao = document.createElement("button");

    botao.type = "button";
    botao.classList.add("chatbot-voltar");

    botao.textContent = "Voltar ao menu principal";

    botao.addEventListener("click", function () {

        botao.remove();

        criarMensagem(
            "Posso ajudar você com mais alguma coisa?",
            "purple"
        );

        mostrarOpcoes();

    });

    conversaChatbot.appendChild(botao);

    rolarConversa();
}

// ------- INICIAR CONVERSA -------
function iniciarConversa() {

    criarMensagem(
        "Oi 👋\nEu sou a Purple, a assistente virtual da Loop!\n\nComo posso te ajudar hoje?",
        "purple"
    );

    mostrarOpcoes();
}

/* ------- BALÃO DA PURPLE ------- */
const balaoPurple = document.getElementById("purple-balao");
const fecharBalao = document.getElementById("fechar-balao");

// Mostrar o balão ao passar o mouse
abrirChatbot.addEventListener("mouseenter", function () {
    if (!janelaChatbot.classList.contains("ativo")) {
        balaoPurple.classList.add("ativo");
    }
});

// Fechar o balão ao clicar no X
fecharBalao.addEventListener("click", function () {
    balaoPurple.classList.remove("ativo");
});

// Fechar o balão ao abrir o chatbot
abrirChatbot.addEventListener("click", function () {
    balaoPurple.classList.remove("ativo");
});

/* ------- CARROSSEL DE SOLUÇÕES ------- */
const slidesSolucoes = document.querySelectorAll(
    ".carrossel-slide"
);

const indicadoresSolucoes = document.querySelectorAll(
    ".carrossel-indicador"
);

const carrosselSolucoes = document.querySelector(
    ".carrossel-solucoes"
);

let slideAtual = 0;
let tempoCarrossel;

/* ------- MOSTRAR SLIDE ------- */
function mostrarSlide(indice) {

    slidesSolucoes.forEach(function (slide) {
        slide.classList.remove("ativo");
    });

    indicadoresSolucoes.forEach(function (indicador) {
        indicador.classList.remove("ativo");
        indicador.setAttribute("aria-pressed", "false");
    });

    slidesSolucoes[indice].classList.add("ativo");

    indicadoresSolucoes[indice].classList.add("ativo");
    indicadoresSolucoes[indice].setAttribute(
        "aria-pressed", "true"
    );

    slideAtual = indice;
}

/* ------- PRÓXIMO SLIDE ------- */
function proximoSlide() {

    slideAtual++;

    if (slideAtual >= slidesSolucoes.length) {
        slideAtual = 0;
    }

    mostrarSlide(slideAtual);
}

/* ------- CARROSSEL AUTOMÁTICO ------- */
function iniciarCarrossel() {

    clearInterval(tempoCarrossel);

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        carrosselSolucoes.matches(":hover") ||
        carrosselSolucoes.contains(document.activeElement)
    ) {
        return;
    }

    tempoCarrossel = setInterval(proximoSlide, 3000);
}

/* ------- PAUSAR CARROSSEL ------- */
carrosselSolucoes.addEventListener("mouseenter", function () {
    clearInterval(tempoCarrossel);
});

carrosselSolucoes.addEventListener("mouseleave", iniciarCarrossel);

carrosselSolucoes.addEventListener("focusin", function () {
    clearInterval(tempoCarrossel);
});

carrosselSolucoes.addEventListener("focusout", function () {
    setTimeout(iniciarCarrossel, 0);
});

/* ------- INICIAR ------- */
mostrarSlide(0);
iniciarCarrossel();

/* ------- CARROSSEL INFINITO DE PARCEIROS ------- */
function iniciarCarrosselParceiros() {

    const parceirosImagens = document.getElementById("parceirosImagens");
    const parceirosAnterior = document.getElementById("parceirosAnterior");
    const parceirosProximo = document.getElementById("parceirosProximo");

    if (!parceirosImagens || !parceirosAnterior || !parceirosProximo) {
        return;
    }

    const imagensOriginais = Array.from(parceirosImagens.children);

    if (imagensOriginais.length === 0) return;

    let larguraGrupo = 0;
    let inicioGrupo = 0;
    let animando = false;
    let quadroAnimacao = null;

    /* ------- CRIAR CÓPIAS ------- */
    function criarCopia(imagem) {

        const copia = imagem.cloneNode(true);

        copia.setAttribute("aria-hidden", "true");
        copia.setAttribute("alt", "");
        copia.dataset.copia = "true";

        return copia;
    }

    /* ------- AJUSTAR CARROSSEL ------- */
    function ajustarCarrossel() {

        cancelAnimationFrame(quadroAnimacao);

        animando = false;

        parceirosImagens
            .querySelectorAll('[data-copia="true"]')
            .forEach(copia => copia.remove());

        const espaco = parseFloat(
            getComputedStyle(parceirosImagens).columnGap
        ) || 0;

        larguraGrupo = imagensOriginais.reduce((total, imagem) => {

            return total + imagem.getBoundingClientRect().width + espaco;

        }, 0);

        if (larguraGrupo <= 0) return;

        const quantidadeCopias = Math.max(
            1,
            Math.ceil(
                (parceirosImagens.clientWidth + 250) / larguraGrupo
            )
        );

        for (let i = 0; i < quantidadeCopias; i++) {

            imagensOriginais.forEach(imagem => {

                parceirosImagens.appendChild(criarCopia(imagem));

            });

            [...imagensOriginais].reverse().forEach(imagem => {

                parceirosImagens.prepend(criarCopia(imagem));

            });
        }

        inicioGrupo =
            imagensOriginais[0].offsetLeft -
            parceirosImagens.children[0].offsetLeft;

        parceirosImagens.scrollLeft = inicioGrupo;
    }

    /* ------- MOVIMENTAÇÃO ------- */
    function moverCarrossel(direcao) {

        if (animando || larguraGrupo <= 0) return;

        animando = true;

        const inicio = parceirosImagens.scrollLeft;

        const distancia = 250 * direcao;

        const reduzirMovimento = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const duracao = reduzirMovimento ? 0 : 450;

        const tempoInicial = performance.now();

        function animar(tempoAtual) {

            const progresso = duracao === 0
                ? 1
                : Math.min(
                    (tempoAtual - tempoInicial) / duracao,
                    1
                );

            const suavidade =
                0.5 - Math.cos(progresso * Math.PI) / 2;

            parceirosImagens.scrollLeft =
                inicio + distancia * suavidade;

            if (progresso < 1) {

                quadroAnimacao = requestAnimationFrame(animar);

            } else {

                /* ------- LOOP INFINITO ------- */
                const posicao = parceirosImagens.scrollLeft;

                const deslocamento = posicao - inicioGrupo;

                const posicaoNormalizada =
                    ((deslocamento % larguraGrupo) + larguraGrupo)
                    % larguraGrupo;

                parceirosImagens.scrollLeft =
                    inicioGrupo + posicaoNormalizada;

                animando = false;
            }
        }

        quadroAnimacao = requestAnimationFrame(animar);
    }

    /* ------- SETA DIREITA ------- */
    parceirosProximo.addEventListener("click", () => {

        moverCarrossel(1);

    });

    /* ------- SETA ESQUERDA ------- */
    parceirosAnterior.addEventListener("click", () => {

        moverCarrossel(-1);

    });

    /* ------- CARREGAMENTO DAS IMAGENS ------- */
    Promise.all(
        imagensOriginais.map(imagem =>
            imagem.decode().catch(() => { })
        )
    ).then(ajustarCarrossel);

    /* ------- AJUSTE DE TELA ------- */
    window.addEventListener("resize", ajustarCarrossel);
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        iniciarCarrosselParceiros
    );

} else {

    iniciarCarrosselParceiros();
}

/* ------- DÚVIDAS FREQUENTES ------- */
function iniciarFAQ() {
    const cardsFAQ = document.querySelectorAll(".faq-card");
    cardsFAQ.forEach(card => {
        const pergunta = card.querySelector(".faq-pergunta");
        pergunta.addEventListener("click", () => {
            const estaAberto = card.classList.contains("ativo");

            /* ------- FECHAR TODAS AS PERGUNTAS ------- */
            cardsFAQ.forEach(outroCard => {

                outroCard.classList.remove("ativo");

                outroCard.querySelector(".faq-pergunta")
                    .setAttribute("aria-expanded", "false");

                outroCard.querySelector(".faq-resposta")
                    .setAttribute("aria-hidden", "true");

            });

            /* ------- ABRIR A PERGUNTA SELECIONADA ------- */
            if (!estaAberto) {

                card.classList.add("ativo");

                pergunta.setAttribute("aria-expanded", "true");

                card.querySelector(".faq-resposta")
                    .setAttribute("aria-hidden", "false");

            }

        });

    });

}

/* ------- INICIALIZAR FAQ ------- */
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", iniciarFAQ);

} else {

    iniciarFAQ();

}

/* ------- SALVAR TEMA DA PÁGINA INICIAL ------- */
function salvarTemaLoop() {

    const temaAtual = document.body.classList.contains("light-mode")
        ? "white"
        : "black";

    localStorage.setItem("temaLoop", temaAtual);
}


/* ------- SALVAR TEMA AO ABRIR FORMULÁRIO ------- */
document.querySelectorAll('a[href="./formulario.html"]').forEach(botao => {

    botao.addEventListener("click", salvarTemaLoop);
});


/* ------- RESTAURAR TEMA SALVO ------- */
const temaLoopSalvo = localStorage.getItem("temaLoop");

if (temaLoopSalvo === "white") {

    document.body.classList.add("light-mode");

} else if (temaLoopSalvo === "black") {

    document.body.classList.remove("light-mode");
}


/* ------- MONITORAR ALTERAÇÕES DE TEMA ------- */
const observadorTemaLoop = new MutationObserver(salvarTemaLoop);

observadorTemaLoop.observe(document.body, {

    attributes: true,

    attributeFilter: ["class"]
});