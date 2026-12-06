const fs = require('fs');

function dia_1_parte_2() {
    const valores = fs.readFileSync("input2.txt", "utf8").trim().split("\r\n");
    const diccionario = new Map();
    
    for(const valor of valores){
        let cantidad = valores.filter((item)=> item === valor).length;
        diccionario.set(valor, cantidad);
    }

    const ordenoMayorAMenor = new Map([...diccionario.entries()].sort((a,b) => b[1] - a[1])); //Ordeno el diccionario de mayor a menor

    const ultimasTresClaves = [...ordenoMayorAMenor.keys()].slice(-3);

    let resultado_parte_2 = 1;

    for(const clave of ultimasTresClaves){
        resultado_parte_2*=clave;
    }

    console.log(resultado_parte_2);
}

dia_1_parte_2();