document.addEventListener("DOMContentLoaded", () => {

    let body = document.querySelector("body");
    let btnColorText = document.querySelector("#colorTxt + input");
    let txtColor = document.querySelector("#colorTxt");
    let btnColorFondo = document.querySelector("#colorFondo + input");
    let bgColor = document.querySelector("#colorFondo");
    let colorTxt1 = document.querySelector("#colorTxt1");
    let colorFondo1 = document.querySelector("#colorFondo1");

    body.style.backgroundColor = generarRGB();

    btnColorText.addEventListener("click", () => {
        body.style.color = txtColor.value;
    });

    btnColorFondo.addEventListener("click", () => {
        body.style.backgroundColor = bgColor.value;
    });

    colorTxt1.addEventListener("input", () => {
        body.style.color = colorTxt1.value;
    });

    colorFondo1.addEventListener("input", () => {
        body.style.backgroundColor = colorFondo1.value;
    });

});