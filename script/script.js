const titulos = document.querySelectorAll(".titulo");

titulos.forEach(titulo => {

    titulo.addEventListener("mouseenter", ()=>{

        titulo.style.cursor="pointer";

    });

});