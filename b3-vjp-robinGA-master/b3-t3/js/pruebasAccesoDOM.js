document.addEventListener("DOMContentLoaded", () => {

    let elH1 = document.querySelector("h1")
    let btnTxt = document.querySelector("input:nth-of-type(1)")
    let btnBorde = document.querySelector("input:nth-of-type(2)")

    btnTxt.addEventListener("click", (e) => {
        console.log(e)
        elH1.innerText = "Hola Mundo"
    })

    btnBorde.addEventListener("click", (e) => {
        elH1.style.border = "2px solid"
        elH1.style.borderColor = generarRGB();
    })

})