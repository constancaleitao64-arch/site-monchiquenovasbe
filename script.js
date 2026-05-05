let menuOpen = false;

function toggleMenu() {
    const menu = document.getElementById("menu");

    if (menuOpen) {
        menu.style.right = "-300px";
        menuOpen = false;
    } else {
        menu.style.right = "0px";
        menuOpen = true;
    }
}

/* FECHAR MENU AO CLICAR FORA */
document.addEventListener("click", function(event) {
    const menu = document.getElementById("menu");
    const button = document.querySelector(".menu-icon");

    if (menuOpen && 
        !menu.contains(event.target) && 
        !button.contains(event.target)) {
        
        menu.style.right = "-300px";
        menuOpen = false;
    }
});

/* VOLTAR */
function goBack() {
    window.location.href = "index.html";
}
function mostrarDistrito(distrito) {

    const titulo = document.getElementById("titulo");

    const descricao = document.getElementById("descricao");

    const mapa = document.getElementById("mapa-distrito");

    if (distrito === "lisboa") {

        titulo.innerText = "Lisboa";

        descricao.innerText = "5 fontes disponíveis";

        mapa.src = "lisboa.png";

    }

    if (distrito === "porto") {

        titulo.innerText = "Porto";

        descricao.innerText = "4 fontes disponíveis";

        mapa.src = "porto.png";

    }

    if (distrito === "coimbra") {

        titulo.innerText = "Coimbra";

        descricao.innerText = "3 fontes disponíveis";

        mapa.src = "coimbra.png";

    }

    if (distrito === "braga") {

        titulo.innerText = "Braga";

        descricao.innerText = "2 fontes disponíveis";

        mapa.src = "braga.png";

    }

}