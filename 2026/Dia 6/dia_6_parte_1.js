const fs = require('fs');

function id_y_vecinos(manual_instrucciones){
    const diccionario_vecinos = new Map();
    for (const linea of manual_instrucciones) {
        const luces = linea.split("-");
        const id = luces[0];
        const vecinos = luces[1].split(",");
        if(!diccionario_vecinos.has(id)){
            diccionario_vecinos.set(id, []);
        }
        for (const vecino of vecinos) {
            if(!diccionario_vecinos.has(vecino)){
                diccionario_vecinos.set(vecino, []);
            }
            if(!diccionario_vecinos.get(id).includes(vecino)){
                diccionario_vecinos.get(id).push(vecino);
            }
            if(!diccionario_vecinos.get(vecino).includes(id)){
                diccionario_vecinos.get(vecino).push(id);
            }
        }        
    }
    return diccionario_vecinos;
}

function dia_6_parte_1(){
    const diccionario_vecinos = id_y_vecinos(fs.readFileSync("input.txt", "utf-8").trim().split("\r\n"));
    let id_centro = 0;    
    while (diccionario_vecinos.size > 1){
        let ids_a_eliminar = [];
        for (let [id, lista_vecinos] of diccionario_vecinos) {
            if (lista_vecinos.length < 4) { //En los bordes exteriores, los números pueden tener como mucho 3 vecinos.
                ids_a_eliminar.push(id);
            }
        }
        for (let id of ids_a_eliminar) {
            const vecinos = diccionario_vecinos.get(id);            
            for (const vecino of vecinos) {
                if (diccionario_vecinos.has(vecino)) {
                    const lista_nueva_vecinos = diccionario_vecinos.get(vecino).filter((item) => item !== id);
                    diccionario_vecinos.set(vecino, lista_nueva_vecinos);
                }
            }
            diccionario_vecinos.delete(id);
        }
    }
    id_centro = [...diccionario_vecinos.keys()][0];
    console.log(id_centro);
}

dia_6_parte_1();