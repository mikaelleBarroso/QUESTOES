// Lendo a entrada do exercício
const fs = require("fs");
const input = fs.readFileSync(0, "utf8");

let lines = input.split(" ")

let P1 = parseInt(lines[0])
let C1 = parseInt(lines[1])
let P2 = parseInt(lines[2])
let C2 = parseInt(lines[3])

// Seu código vai aqui
let L1 = (P1*C1);
let L2 = (P2*C2);


if (L1===L2) {
    console.log(0);
}
if (L1>L2) {
    console.log(-1);
}
if (L2>L1) {
    console.log(1);
}