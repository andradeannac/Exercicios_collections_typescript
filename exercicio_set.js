"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlinesync = require("readline-sync");
var numbers = new Set();
for (var i = 0; i < 10; i++) {
    var number = readlinesync.questionInt("Escreva um numero: ");
    numbers.add(number);
}
for (var _i = 0, numbers_1 = numbers; _i < numbers_1.length; _i++) {
    var show_number = numbers_1[_i];
    console.log(show_number);
}
