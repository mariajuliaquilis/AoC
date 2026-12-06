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

function dia_2_parte_1() {
    const programa = fs.readFileSync("input.txt", "utf8").trim();
    let distancia = 0;
    let distancia_total = 0;
    let posicion_actual = "r";
    for (const letra of programa) {
        posicion_actual = proxima_letra(posicion_actual); //el robot siempre tiene que moverse
        distancia+=1; 
        while (posicion_actual !== letra) {
            distancia+=1;
            posicion_actual = proxima_letra(posicion_actual);
        } 
        distancia_total+=distancia;
        distancia = 0;
    }
    console.log(distancia_total);
} 

dia_2_parte_1();