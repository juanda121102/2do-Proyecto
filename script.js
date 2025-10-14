let pantalla = document.getElementById("pantalla");

function agregar(valor) {
  pantalla.value += valor;
}

function limpiar() {
  pantalla.value = "";
}

function borrar() {
  pantalla.value = pantalla.value.slice(0, -1);
}

function calcular() {
  try {

    let expresion = pantalla.value.replace(/x/g, "*");

    let resultado = eval(expresion);

    pantalla.value = parseFloat(resultado.toFixed(4));
  } catch {
    pantalla.value = "Error";
  }
}
