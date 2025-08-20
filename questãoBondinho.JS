// Lendo a entrada do exercício
const fs = require("fs");
const input = fs.readFileSync(0, "utf8");

let A = parseInt(input.split("\n")[0])
let M = parseInt(input.split("\n")[1])

// Seu código vai aqui
let resultado = (A + M === 50 ||A + M <= 50 ); // calcula se a soma é 50

if (resultado) {
    console.log('S');
} else {
    console.log('N');
}