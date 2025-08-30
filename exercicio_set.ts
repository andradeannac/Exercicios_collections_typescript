import readlinesync = require("readline-sync");

const numbers: Set<Number> = new Set<Number>();


for(let i = 0; i < 10; i++){

    let number = readlinesync.questionInt("Escreva um numero: ");
    numbers.add(number);
}

for(let show_number of numbers){

    console.log(show_number);
}