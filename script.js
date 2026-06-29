const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const botao = document.getElementById("botao");
const particles = document.getElementById("particles");

let fase = 0;

// Cria corações subindo na tela
setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "💚";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    particles.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}, 400);

function proximaFase(){

    fase++;

    switch(fase){

        case 1:

        titulo.innerHTML="📖 Capítulo 1";

        texto.innerHTML=`
        <p>
        Eu me lembro exatamente do começo...
        </p>

        <br>

        <p>
        Você estava conversando com os meninos...
        </p>

        <br>

        <p>
        E eu decidi olhar as mochilas com você.
        </p>
        `;

        break;


        case 2:

        titulo.innerHTML="🎒 As Mochilas";

        texto.innerHTML=`
        <p>
        Pode parecer um detalhe simples...
        </p>

        <br>

        <p>
        Mas foi justamente naquele momento
        que algo diferente aconteceu comigo.
        </p>

        <br>

        <p>
        Sem perceber...
        eu começava a gostar de você.
        </p>
        `;

        break;

        case 3:

        titulo.innerHTML="💚 Os Pequenos Detalhes";

        texto.innerHTML=`
        <p>
        Depois vieram as conversas...
        </p>

        <br>

        <p>
        Os sorrisos...
        </p>

        <br>

        <p>
        O jeito como você cuida das pessoas...
        </p>

        <br>

        <p>
        E foi impossível não me apaixonar.
        </p>
        `;

        break;

    }

}