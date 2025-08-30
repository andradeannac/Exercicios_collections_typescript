"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlinesync = require("readline-sync");
var cores = new Array();
for (var i = 0; i < 5; i++) {
    var cor = readlinesync.question("Escreva uma cor: ");
    cores.push(cor);
}
for (var _i = 0, cores_1 = cores; _i < cores_1.length; _i++) {
    var cor = cores_1[_i];
    console.log("As cores adicionadas foram: ".concat(cor));
}
console.log("As cores em ordem crescente s\u00E3o: ".concat(cores.sort()));
