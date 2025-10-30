/*Crea la siguiente aplicación JavaScript: Una página con un botón que al hacer click abre una ventana de tamaño 600 X 400, 
en la ventana se escribirá la frase "Hoy es dia/mes/año y faltan XX días para fin de año", siendo día, mes, y año , 
los actuales obtenidos a partir del objeto Date.*/

window.onload = function () {
    let boton = document.getElementById('boton');

    boton.addEventListener('click', () => {
        let hoy = new Date();
        let dia = hoy.getDate();
        let mes = hoy.getMonth() + 1;
        let anio = hoy.getFullYear();

        let finDeAnio = new Date(anio, 11, 31);

        let diferenciaMiliseg = finDeAnio.getTime() - hoy.getTime();
        let diasRestantes = Math.ceil(diferenciaMiliseg / (1000 * 60 * 60 * 24));

        let nuevaVentana = window.open('', '', 'width=600, height=400');

        nuevaVentana.document.write(`Hoy es ${dia}/${mes}/${anio} y faltan ${diasRestantes} días para fin de año.`)
    });
};

