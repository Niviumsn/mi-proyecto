//Contador de clics
let contador = 0;

const numero = document.getElementById("numero");
const boton = document.getElementById("boton");
const reiniciar = document.getElementById("reiniciar");

function sumar() {
  contador++;
  numero.textContent = contador;
}

function reiniciarContador() {
  contador = 0;
  numero.textContent = contador;
}

boton.addEventListener("click", sumar);
reiniciar.addEventListener("click", reiniciarContador);
