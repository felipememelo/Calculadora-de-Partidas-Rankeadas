function calculadoraDeNivel(vitoria, derrotas) {

    let saldoVitorias = vitoria - derrotas;
    let nivel = "";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "imortal";
    }

    return {
        saldo: saldoVitorias,
        nivel: nivel
    };
}

let vitorias = 95;
let derrotas = 20;

let resultado = calculadoraDeNivel(vitorias, derrotas);

console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);
