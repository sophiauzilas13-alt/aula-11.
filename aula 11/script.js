function criarBotaoMenu(texto, link){
    return` 
        <a href="${link}" class="botao-menu" >
            ${texto}
        </a>
    `;
}
const menu = document.getElementById("menu");

menu.innerHTML += criarBotaoMenu("home🏠","index.html");
menu.innerHTML += criarBotaoMenu("fale conosco!⬇️","contato.html");
menu.innerHTML += criarBotaoMenu("produtos","produtos.html");

function criarCard(titulo, texto){
    return`
        <div class="card">
            <h2>${titulo}</h2>
            <p>${texto}</p>
        </div>
    `;
}
const conteudo = document.getElementById("conteudo");
