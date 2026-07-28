const titulos = document.querySelectorAll(".titulo");

titulos.forEach(titulo => {

    titulo.addEventListener("mouseenter", ()=>{

        titulo.style.cursor="pointer";

    });

});

// ==============================
// CAMBIO DE IDIOMA
// ==============================

const idiomas = {
    es: {
        titulo: "Sobre mí",
        descripcion: "Soy una diseñadora multidisciplinar especializada en dirección de arte, diseño editorial, modelado 3D y producción audiovisual. Mi trabajo combina la experimentación visual con un enfoque conceptual, buscando crear proyectos con una identidad propia."
    },

    en: {
        titulo: "About me",
        descripcion: "I am a multidisciplinary designer specialized in art direction, editorial design, 3D modeling and audiovisual production. My work combines visual experimentation with a conceptual approach, creating projects with a unique identity."
    }
};

const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");

const botonES = document.getElementById("es");
const botonEN = document.getElementById("en");

botonES.addEventListener("click", () => {

    titulo.textContent = idiomas.es.titulo;
    descripcion.textContent = idiomas.es.descripcion;

    botonES.classList.add("activo");
    botonEN.classList.remove("activo");

});

botonEN.addEventListener("click", () => {

    titulo.textContent = idiomas.en.titulo;
    descripcion.textContent = idiomas.en.descripcion;

    botonEN.classList.add("activo");
    botonES.classList.remove("activo");

});


// AUDIOVISUALES

// ================================
// EFECTO POSTALES
// ================================

VanillaTilt.init(document.querySelectorAll(".postal"), {

    max: 8,
    speed: 500,
    scale: 1.03,

    glare: true,
    "max-glare": 0.15,

    perspective: 1000

});


// ================================
// EFECTO APARICIÓN SUAVE
// ================================

const postales = document.querySelectorAll(".postal");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{
    threshold:0.15
});

postales.forEach(postal=>{

    observer.observe(postal);

});

// Actualización de traducciones en script.js
const idiomasEditorial = {
    es: {
        titulo: "Diseño Editorial",
        descripcion: "Selección de proyectos de maquetación, publicaciones independientes, tipografía y diseño de libros."
    },
    en: {
        titulo: "Editorial Design",
        descripcion: "Selection of layout projects, independent publications, typography, and book design."
    }
};

// ==============================
// CAMBIO DE IDIOMA PARA EDITORIAL
// ==============================

const idiomasEditorial = {
    es: {
        titulo: "Editorial",
        descripcion: "Selección de proyectos de maquetación, publicaciones y diseño tipográfico."
    },
    en: {
        titulo: "Editorial",
        descripcion: "Selection of layout projects, publications, and typographic design."
    }
};

const tituloEl = document.getElementById("titulo");
const descripcionEl = document.getElementById("descripcion");
const botonES = document.getElementById("es");
const botonEN = document.getElementById("en");

if (botonES && botonEN) {
    botonES.addEventListener("click", () => {
        if (tituloEl) tituloEl.textContent = idiomasEditorial.es.titulo;
        if (descripcionEl) descripcionEl.textContent = idiomasEditorial.es.descripcion;
        botonES.classList.add("activo");
        botonEN.classList.remove("activo");
    });

    botonEN.addEventListener("click", () => {
        if (tituloEl) tituloEl.textContent = idiomasEditorial.en.titulo;
        if (descripcionEl) descripcionEl.textContent = idiomasEditorial.en.descripcion;
        botonEN.classList.add("activo");
        botonES.classList.remove("activo");
    });
}