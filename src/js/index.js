/*OBS: alert('Olá'); = Método - Fazem ações
console.log(botaoAlterarTema) Mostrar informações da variável no console do google. Em inspecionar*/



//Objetivo 1 - quando clicar no botão de troca de tema, adicionar a classe modo-escuro no body pra que os estilos do modo escuro sejam aplicados e mudar a imagem pra lua.

// ================== passo 1 - pegar no JS o elemento HTML correspondente ao botão de troca de tema.
/*Estrutura para criar uma variável*/
const botaoAlterarTema = document.getElementById("botao-alterar-tema");
/*getElementbyId Buscar o Elemento pelo id é um método*/
/* const = Valor da variável constante, botaoAlterarTema = nome da variável
Tudo que está depois do = ele vai jogar para dentro dessa variável*/




// ================== passo 2 - dar um jeito de pegar no JS o elemento HTML corresponde ao body.
const body = document.querySelector("body");
const imagemBotaoTrocaDeTema = document.querySelector(".imagem-botao")
// ================== passo 3 - dar um jeito de identificar o clique do usuário no botão de troca de tema.
botaoAlterarTema.addEventListener("click", () => {

    //Objetivo 2 - quando clicar no botão de troca de tema, caso o body já tenha a classe modo-escuro, remover a classe pra mudar pro modo claro e mudar a imagem pro sol

    // ================== passo 6 - verificar se o body já tem a classe modo-escuro
    const modoEscuroEstaAtivo = body.classList.contains("modo-escuro");
    if (modoEscuroEstaAtivo) {
        // ================== passo 7 -remover a classe do modo-escuro do body.
        body.classList.remove("modo-escuro");

        // ==================  passo 8 - trocar a imagem do botão de alterar tema pra sol
        imagemBotaoTrocaDeTema.setAttribute("src", "./src/imagens/sun.png")
    } else {
        // ================== passo 4 - adicionar a classe modo-escuro no body
        body.classList.add("modo-escuro")

        // ================== passo 5 - trocar a imagem do botão de alterar tema pra lua
        imagemBotaoTrocaDeTema.setAttribute("src", "./src/imagens/moon.png")

    }

});

