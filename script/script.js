// Ejemplo simple: cambiar título al hacer click
const title = document.querySelector("h1");

title.addEventListener("click", () => {
  title.style.transform = "scale(1.05)";
  setTimeout(() => {
    title.style.transform = "scale(1)";
  }, 200);
});