const fs = require('fs');

function proxima_letra(letra){
    let proxima_posicion = "";
    switch (letra) {
        case "r":
            proxima_posicion = "o";            
            break;
        case "o":
            proxima_posicion = "y";
            break;
        case "y":
            proxima_posicion = "g";
            break;
        case "g":
            proxima_posicion = "b";
            break;
        case "b":
            proxima_posicion = "v";
            break;
        default: //asumo que la posición actual es "v"
            proxima_posicion = "r";
            break;
    }
    return proxima_posicion;
}

function distancia(desde, hasta) {
    desde = proxima_letra(desde); //el robot siempre se tiene que mover
    let pasos = 1; //inicializo en 1 ya que el robot dio 1 paso
    while (desde !== hasta) {
        pasos+=1;
        desde = proxima_letra(desde);        
    }
    return pasos;
}

function letra_y_aparicion(programa){
    const diccionario = new Map();
    for (const letra of programa) {
        let cantidad = programa.split("").filter((item) => item === letra).length;
        diccionario.set(letra, cantidad);
    }
    return diccionario;
}

function dia_2_parte_2() {
    const programa = fs.readFileSync("input.txt", "utf8").trim();
    let longitud_programa = programa.length;
    let diccionario = letra_y_aparicion(programa);
    let distancia_total = 0;
    let posicion_actual = "r";
    let mayor_distancia = 0;
    let letra_mas_distancia = "";
    while(longitud_programa > 0){
        for (let [letra, cantidad] of diccionario){
            if(cantidad > 0 && distancia(posicion_actual, letra) > mayor_distancia){
                mayor_distancia = distancia(posicion_actual, letra);
                letra_mas_distancia = letra;
            }
        }
        posicion_actual = letra_mas_distancia;
        diccionario.set(letra_mas_distancia, diccionario.get(letra_mas_distancia)-1);
        distancia_total+=mayor_distancia;
        mayor_distancia = 0;
        longitud_programa--;        
    }
    console.log(distancia_total);
} 

dia_2_parte_2();