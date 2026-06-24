const pantalla = document.getElementById('pantalla');
const botones = document.querySelectorAll('.btn');
const igual = document.getElementById('igual');
const borrar = document.getElementById('borrar');
const retroceso = document.getElementById('retroceso');
const porcentaje = document.getElementById('porcentaje');
let operacion = '';

//seleccionar todos los botones
// for each in botones
botones.forEach(boton => {
  //evento en cada boton
 boton.addEventListener('click', () => {
  //creamos el valoor que resulta al precionar cada boton
  const valor = boton.textContent;
  // la operacion + osea que siempre se mantiene + + + y el numero que sigue
  operacion += valor;
// el resultado del valor obtenido mostrado en pantalla como texto
      pantalla.value = operacion;
    });
// evento para igual btn
});
igual.addEventListener('click', () => {
  const resultado = eval(operacion);
pantalla.value = resultado;
operacion = resultado.toString();
});

//limpiar todo
borrar.addEventListener('click', () => {
operacion = '';
pantalla.value = '';
});
//btn backspace
retroceso.addEventListener('click', () => {
// borrar el ultimo caracter
  operacion = operacion.slice(0, -1);
  pantalla.value = operacion;
});
//btn porcentaje
 porcentaje.addEventListener('click',() =>{
    operacion = Number(operacion) / 100;
    pantalla.value = operacion;
  })