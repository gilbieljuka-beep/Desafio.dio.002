// 1. Função que calcula a subtração
function calcularNivel(vitoria, derrota) {
    let saldo = vitoria - derrota;
    return saldo;
}

// 2. AQUI ESTÁ O SEGREDO: coloquei 110 vitórias e 5 derrotas
// 110 - 5 = 105. E 105 é maior que 101, então tem que dar IMORTAL.
let saldoVitorias = calcularNivel(110, 5); 

let nivel = "";

// 3. A verificação
if (saldoVitorias <= 10) {
    nivel = "Ferro";
} else if (saldoVitorias <= 20) {
    nivel = "Bronze";
} else if (saldoVitorias <= 50) {
    nivel = "Prata";
} else if (saldoVitorias <= 80) {
    nivel = "Ouro";
} else if (saldoVitorias <= 90) {
    nivel = "Diamante";
} else if (saldoVitorias <= 100) {
    nivel = "Lendário";
} else {
    // Se for maior que 100, cai aqui
    nivel = "Imortal";
}

// 4. Mostra o resultado
console.log("O Herói tem de saldo de " + saldoVitorias + " está no nível de " + nivel);