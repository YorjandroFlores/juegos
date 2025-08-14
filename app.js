let numeroSecreto = 0;
let intentos = 0;
let numerosSorteados = [];
let numeroMaximo =10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(intentos);
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('P', `Acertaste el numero en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //el usuario no acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('P', 'El numero secreto es menor, intenta de nuevo');
    }
    else{
        asignarTextoElemento('P', 'El numero secreto es mayor, intenta de nuevo');
    }
    intentos++;
    limpiarCaja();
    } 
    return;
}
function limpiarCaja(){
    document.getElementById('valorUsuario').value = '';
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Adivina el numero secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function reiniciarJuego(){
    //limpiar la caja de texto
    limpiarCaja();
    //mostar mensajes de intervalo de numero
    //Generar un nuevo numero secreto
    //reiniciar los intentos
    condicionesIniciales();
    //desabilitar el boton de reiniciar
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}
function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    //si el numero ya fue sorteado, generar otro
    if (numerosSorteados.length === numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    }else{
        if(numerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
    }else{
        numerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
    
}
    
}

condicionesIniciales();