/**
 * Calculadora de Partidas Rankeadas
 * Desafio DIO - Bootcamp
 * 
 * Este programa calcula o saldo de vitórias de um jogador e classifica
 * seu nível com base na quantidade total de vitórias.
 */

/**
 * Calcula o saldo de vitórias (vitórias - derrotas)
 * @param {number} vitorias - Quantidade de vitórias do jogador
 * @param {number} derrotas - Quantidade de derrotas do jogador
 * @returns {number} - Saldo de vitórias
 */
function calcularSaldoRankeadas(vitorias, derrotas) {
    return vitorias - derrotas;
}

/**
 * Classifica o nível do herói baseado na quantidade de vitórias
 * @param {number} vitorias - Quantidade de vitórias do jogador
 * @returns {string} - Nível do herói
 */
function classificarNivel(vitorias) {
    if (vitorias < 10) {
        return "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        return "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        return "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        return "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        return "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}

/**
 * Exibe o resultado da classificação do jogador
 * @param {number} vitorias - Quantidade de vitórias do jogador
 * @param {number} derrotas - Quantidade de derrotas do jogador
 */
function exibirResultado(vitorias, derrotas) {
    const saldoVitorias = calcularSaldoRankeadas(vitorias, derrotas);
    const nivel = classificarNivel(vitorias);
    
    console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
}

// Exemplo de uso
const vitorias = 85;
const derrotas = 30;

exibirResultado(vitorias, derrotas);

// Exportar funções para uso em outros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        calcularSaldoRankeadas, 
        classificarNivel, 
        exibirResultado 
    };
}
