/*Vamos utilizar nuestros conocimientos de manipulación de cadenas en javascript, para crear un algoritmo de 
compresión de cadenas. El algoritmo consiste en sustituir rachas de caracteres repetidos por el número 
de repeticiones seguido del carácter. El algoritmo sólo actúa con cadenas de caracteres del alfabeto, 
por lo que arrojará un mensaje de error en caso de que la cadena contenga números. Si admite espacios, 
en cuyo caso se sustituirá el espacio por una interrogación "?".

Ejemplos de prueba:

Cadena de entrada: "holaaaa mundo" se transforma en "hol4a? mundo"

Cadena de entrada: "aaabbcaaaa" se transforma en "3a2bc4a"

 a). Crea una función de compresión que recibe la cadena y devuelve la cadena comprimida.

 b). Crea una función de descompresión que recibe una cadena en formato comprimido y devuelve la cadena 
 original.

 Implementa una interfaz con dos botones que permita codificar y decodificar cadenas introducidas por 
 el usuario.*/

 window.onload = function () {
    let cadenaEntrada = document.getElementById('cad');
    let botonComprimir = document.getElementById('comprimir');
    let botonDescomprimir = document.getElementById('descomprimir');

    botonComprimir.addEventListener('click', function () {
        alert(comprimir(cadenaEntrada.value));
    });

    botonDescomprimir.addEventListener('click', function () {
        alert(descomprimir(cadenaEntrada.value));
    });
};


//FUNCIÓN PARA COMPRIMIR
function comprimir(cadena) {
    let i, caracter, caracterActual, caracterSiguiente;
    let resultado = '';
    let contador = 1;

    for (i = 0; i < cadena.length; i++) {
        caracter = cadena.charAt(i);
        if (caracter >= '0' && caracter <= '9') {
            return 'Error: La cadena contiene números.';
        }
    }

    for (i = 0; i < cadena.length; i++) {
        caracterActual = cadena.charAt(i);
        caracterSiguiente = cadena.charAt(i + 1);

        if (caracterActual === ' ') {
            resultado += '?';
            continue;
        }

        else if (caracterActual === caracterSiguiente) {
            contador++;
        }

        else {
            if (contador > 1) {
                resultado += contador + caracterActual;
            }
            else {
                resultado += caracterActual;
            }
            contador = 1;
        }
    }
    return resultado;
}

//FUNCIÓN PARA DESCOMPRIMIR
function descomprimir(cadena) {
    let resultado = '';
    let numeroRepeticiones = '';
    let i, caracter, contador;

    for (i = 0; i < cadena.length; i++) {
        caracter = cadena.charAt(i);

        if (caracter === '?') {
            resultado += ' ';
        }
        else if (caracter >= '0' && caracter <= '9') {
            numeroRepeticiones += caracter;
        }
        else {
            if (numeroRepeticiones.length > 0) {
                contador = parseInt(numeroRepeticiones);
            }
            else {
                contador = 1;
            }

            resultado += caracter.repeat(contador);
            numeroRepeticiones = '';
        }
    }
    return resultado;
}

