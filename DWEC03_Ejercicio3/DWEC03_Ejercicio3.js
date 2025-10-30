/*Crea una pequeña interfaz con un botón que cada vez que el usuario hace click haya un contador en pantalla con 
el número de clicks acumulado. 

a) Utiliza la propiedad de window localStorage para almacenar el número de clicks realizados y que cuando vuelva 
a entrar otra vez en la web posteriormente continúe desde el número en que se quedó.

b) Si utilizamos una variable de tipo number para manipular el contador, llegará un momento en el que alcancemos 
el mayor entero con el que javascript es capaz de realizar operaciones de forma segura, alcanzado este número ya 
no aumentará el contador y aparecerá un mensaje de alerta "Ya no se pueden realizar más clicks".*/

window.onload = function () {
    const maximo = Number.MAX_SAFE_INTEGER;

    let botonSumar = document.getElementById('sumar');
    let mostrarContador = document.getElementById('cont');

    let contadorClicks = parseInt(localStorage.getItem('contadorClicks')) || 0;
    mostrarContador.textContent = contadorClicks;

    botonSumar.addEventListener('click', function () {
        if (contadorClicks < maximo) {
            contadorClicks++;
            mostrarContador.textContent = contadorClicks;
            localStorage.setItem('contadorClicks', contadorClicks);
        }
        else {
            alert('Ya no se pueden realizar más clicks.');
        }
    });
};