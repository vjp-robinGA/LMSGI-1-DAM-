'use strict';


/**
* Pausa la ejecución del programa por un tiempo
* Muestra información de tiempo en consola
*
* @param {int} ms tiempo de espera en milisegundos
*/
function trabajoIntensivo(ms=5000) {
   let inicio = Date.now();
   console.log(`Inicio del trabajo intensivo en ${new Date(inicio).toLocaleTimeString()}`)
   console.log (`Comenzando trabajo intensivo, tardará ${ms} ms ...`)
   while (Date.now() - inicio < ms) {
       // Realizar trabajo intensivo
   }
   console.log("Trabajo intensivo completado. Hora: ", (new Date()).toLocaleTimeString())
}


// Llamar a la función de trabajo intensivo
trabajoIntensivo(10000);


document.addEventListener("DOMContentLoaded", (e) => {
   console.log ("El DOM ha sido cargado completamente")
   console.log (e)
});

