import readlinesync = require("readline-sync");

const cores: Array<string> = new Array<string>();

for(let i = 0; i < 5; i++){

    let cor = readlinesync.question("Escreva uma cor: ");
    cores.push(cor);
}

for(let cor of cores){

    console.log(`As cores adicionadas foram: ${cor}`);
}

console.log(`As cores em ordem crescente são: ${cores.sort()}`);