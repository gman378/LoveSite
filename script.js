const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");

const pergunta = document.getElementById("pergunta");
const resposta = document.getElementById("resposta");


// ==========================================
// BOTAO SIM (1.1)
// ==========================================

botaoSim.addEventListener("click", function () {

    // Esconde a pergunta
    pergunta.classList.add("escondido");

    // Mostra a resposta
    resposta.classList.remove("escondido");

});


// ==========================================
// BOTAO NÃO (1.1)
// ==========================================

function fugirDoBotao() {

    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    const larguraBotao = botaoNao.offsetWidth;
    const alturaBotao = botaoNao.offsetHeight;

    /*
     * Mantem o botão dentro da tela.
     *
     * O 20 é uma margem para ele não
     * ficar grudado na borda.
     */

    const margem = 20;

    const novaPosicaoX =
        Math.random() *
        (larguraTela - larguraBotao - margem * 2)
        + margem;

    const novaPosicaoY =
        Math.random() *
        (alturaTela - alturaBotao - margem * 2)
        + margem;


    /*
     * position: fixed faz o botão se posicionar
     * em relação à tela inteira
     */

    botaoNao.style.position = "fixed";

    botaoNao.style.left = novaPosicaoX + "px";

    botaoNao.style.top = novaPosicaoY + "px";
}


// Touchstart detecta o toque
botaoNao.addEventListener("touchstart", function (evento) {

    evento.preventDefault();

    fugirDoBotao();

});


// Testando no pc
botaoNao.addEventListener("mouseenter", function () {

    fugirDoBotao();

});
