const fs = require("fs");
const input = fs.readFileSync(0, "utf8");

// Seu código vai aqui
const N = Number(input[0]); // número de dias
const acessos = input.slice(1).map(Number); // acessos diários

let total = 0;
let dias = 0;

for (let i = 0; i < N; i++) {
    total += acessos[i];
    dias++;

    if (total >= 1000000) {
        break;
    }
}

console.log(dias);