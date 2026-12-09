const fs = require('fs');

function orden_inverso(cadena, desde, hasta) {
    return [...cadena].slice(desde, hasta).reverse().join("");
}

function dia_8_parte_1(){
    const situacion = fs.readFileSync("input.txt", "utf-8").trim().split("\r\n");
    let semilla = situacion[0].slice(6);
    const inicio_contraseña = Number(situacion[1].slice(16));
    const longitud_contraseña = Number(situacion[2].slice(17));
    let pasos = 1;    
    let longitud_semilla = semilla.length;
    while(longitud_semilla < inicio_contraseña+longitud_contraseña-1){
        let nueva_semilla = semilla.concat(orden_inverso(semilla,pasos-1,2*pasos-1));
        semilla = nueva_semilla;
        longitud_semilla+=pasos;
        pasos++;
    }
    console.log(semilla.slice(inicio_contraseña-1, inicio_contraseña+longitud_contraseña-1));
}

dia_8_parte_1();