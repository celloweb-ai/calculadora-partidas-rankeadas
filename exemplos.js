/**
 * Exemplos de uso da Calculadora de Partidas Rankeadas
 * Demonstra o uso com múltiplos jogadores usando laços de repetição
 */

const { calcularSaldoRankeadas, classificarNivel } = require('./index.js');

console.log('\n⚔️  CALCULADORA DE PARTIDAS RANKEADAS ⚔️\n');
console.log('='.repeat(60));
console.log('\n');

// Array de jogadores para demonstração
const jogadores = [
    { nome: "Arthas", vitorias: 5, derrotas: 12 },
    { nome: "Jaina", vitorias: 15, derrotas: 5 },
    { nome: "Thrall", vitorias: 35, derrotas: 10 },
    { nome: "Illidan", vitorias: 60, derrotas: 20 },
    { nome: "Sylvanas", vitorias: 85, derrotas: 40 },
    { nome: "Gul'dan", vitorias: 95, derrotas: 50 },
    { nome: "Anduin", vitorias: 110, derrotas: 30 },
    { nome: "Varian", vitorias: 8, derrotas: 3 },
    { nome: "Uther", vitorias: 45, derrotas: 15 },
    { nome: "Malfurion", vitorias: 88, derrotas: 22 }
];

// Laço de repetição para processar todos os jogadores
for (let i = 0; i < jogadores.length; i++) {
    const jogador = jogadores[i];
    const saldoVitorias = calcularSaldoRankeadas(jogador.vitorias, jogador.derrotas);
    const nivel = classificarNivel(jogador.vitorias);
    
    console.log(`O Herói ${jogador.nome} tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
}

console.log('\n');
console.log('='.repeat(60));

// Estatísticas adicionais usando estruturas de decisão e laços
let totalVitorias = 0;
let totalDerrotas = 0;
let jogadoresPositivos = 0;

for (let i = 0; i < jogadores.length; i++) {
    totalVitorias += jogadores[i].vitorias;
    totalDerrotas += jogadores[i].derrotas;
    
    const saldo = calcularSaldoRankeadas(jogadores[i].vitorias, jogadores[i].derrotas);
    if (saldo > 0) {
        jogadoresPositivos++;
    }
}

console.log('\n📊 ESTATÍSTICAS GERAIS:\n');
console.log(`Total de jogadores analisados: ${jogadores.length}`);
console.log(`Total de vitórias: ${totalVitorias}`);
console.log(`Total de derrotas: ${totalDerrotas}`);
console.log(`Saldo geral: ${totalVitorias - totalDerrotas}`);
console.log(`Jogadores com saldo positivo: ${jogadoresPositivos}`);
console.log(`Jogadores com saldo negativo: ${jogadores.length - jogadoresPositivos}`);
console.log('\n✅ Análise concluída!\n');

// Demonstração com entrada do usuário (exemplo comentado)
/*
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite a quantidade de vitórias: ', (vitorias) => {
    rl.question('Digite a quantidade de derrotas: ', (derrotas) => {
        const v = parseInt(vitorias);
        const d = parseInt(derrotas);
        const saldo = calcularSaldoRankeadas(v, d);
        const nivel = classificarNivel(v);
        console.log(`\nO Herói tem de saldo de ${saldo} está no nível de ${nivel}\n`);
        rl.close();
    });
});
*/
