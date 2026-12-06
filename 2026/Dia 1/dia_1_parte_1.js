const fs = require('fs');

function dia_1_parte_1() {
    const valores = fs.readFileSync("input2.txt", "utf8").trim().split("\r\n");
    const diccionario = new Map();
    
    for(const valor of valores){
        let cantidad = valores.filter((item)=> item === valor).length;
        diccionario.set(valor, cantidad);
    }

    const ordenoMayorAMenor = new Map([...diccionario.entries()].sort((a,b) => b[1] - a[1])); //Ordeno el diccionario de mayor a menor

    const primerasTresClaves = [...ordenoMayorAMenor.keys()].slice(0,3);

    let resultado_parte_1 = 1;

    for(const clave of primerasTresClaves){
        resultado_parte_1*=clave;
    }
    
    console.log(resultado_parte_1);
}

dia_1_parte_1();