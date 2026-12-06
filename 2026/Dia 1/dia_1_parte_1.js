const fs = require('fs');

function dia_1() {
    const valores = fs.readFileSync("input2.txt", "utf8").trim().split("\r\n");
    const diccionario = new Map();
    
    for(const valor of valores){
        cantidad = valores.filter((item)=> item === valor).length
        diccionario.set(valor, cantidad)
    }

    const ordenoMayorAMenor = new Map([...diccionario.entries()].sort((a,b) => b[1] - a[1])) //Ordeno el diccionario de mayor a menor

    const primerasTresClaves = [...ordenoMayorAMenor.keys()].slice(0,3)
    const ultimasTresClaves = [...ordenoMayorAMenor.keys()].slice(-3)

    let resultado_parte_1 = 1
    let resultado_parte_2 = 1

    for(const clave of primerasTresClaves){
        resultado_parte_1*=clave;
    }

    for(const clave of ultimasTresClaves){
        resultado_parte_2*=clave;
    }

    console.log(primerasTresClaves)
    console.log(ultimasTresClaves)

    console.log(resultado_parte_1)
    console.log(resultado_parte_2)
}

dia_1();