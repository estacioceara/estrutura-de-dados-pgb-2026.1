const numeros = [8, 5, 1, 12, 47];

let numerosOrdenados = [];



console.log("Numeros originais" + numeros)
console.log("Numeros ordenados" + numerosOrdenados)

let numeroMenor = 0;
for (let i = 0; i <= 4; i++) {
    //qual é o numero menor
    numeroMenor = Math.min(...numeros);
    
    // bora esse numeroMenor lá no outro array
    numerosOrdenados.push(numeroMenor)

    // saber qual a posicao do menor numero encontrado
    posicao = numeros.indexOf(numeroMenor);

    //remove esse numeroMenor do array original
    numeros.splice(posicao, 1);
}

console.log("Numeros originais" + numeros)
console.log("Numeros ordenados" + numerosOrdenados)