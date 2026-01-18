document.addEventListener("DOMContentLoaded", () => {

    let num = document.querySelector("input");
    let btn = document.querySelector("button");
    let resultado = document.querySelector("#resultado")

    btn.addEventListener("click", () => {
        alert(tablaMultiplicar(num.value));
    });

    num.addEventListener("input", () => {
        resultado.innerHTML = `<pre> ${tablaMultiplicar(num.value)} </pre>`;
    });

});