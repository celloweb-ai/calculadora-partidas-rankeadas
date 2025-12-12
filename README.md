# ⚔️ Calculadora de Partidas Rankeadas

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![DIO](https://img.shields.io/badge/DIO-Bootcamp-blue?style=for-the-badge)

## 📋 Sobre o Projeto

Desafio prático do Bootcamp da **Digital Innovation One (DIO)** que implementa uma calculadora de partidas rankeadas. O sistema calcula o saldo de vitórias de um jogador e classifica seu nível com base no desempenho.

Este projeto demonstra o uso de conceitos fundamentais de programação em JavaScript:
- ✅ Variáveis
- ✅ Operadores
- ✅ Estruturas de decisão (if/else)
- ✅ Funções
- ✅ Laços de repetição

## 🎯 Objetivo

Criar uma função que recebe como parâmetro a quantidade de **vitórias** e **derrotas** de um jogador, calcula o saldo (vitórias - derrotas) e classifica o nível do herói.

### 🏆 Classificação por Níveis

| Vitórias | Nível |
|---|---|
| Menor que 10 | Ferro |
| Entre 11 e 20 | Bronze |
| Entre 21 e 50 | Prata |
| Entre 51 e 80 | Ouro |
| Entre 81 e 90 | Diamante |
| Entre 91 e 100 | Lendário |
| Maior ou igual a 101 | Imortal |

### 📊 Fórmula

```
Saldo de Rankeadas = Vitórias - Derrotas
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js instalado (versão 12 ou superior)
- Git instalado

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/celloweb-ai/calculadora-partidas-rankeadas.git
```

2. Entre no diretório do projeto:
```bash
cd calculadora-partidas-rankeadas
```

3. Execute o programa:
```bash
node index.js
```

## 💻 Uso

### Exemplo Básico

```javascript
const vitorias = 85;
const derrotas = 30;

exibirResultado(vitorias, derrotas);
// Saída: O Herói tem de saldo de 55 está no nível de Diamante
```

### Testando Múltiplos Jogadores

Execute o arquivo de exemplos:
```bash
node exemplos.js
```

Ou usando npm:
```bash
npm run exemplos
```

## 📂 Estrutura do Projeto

```
calculadora-partidas-rankeadas/
│
├── index.js           # Código principal da calculadora
├── exemplos.js        # Exemplos de uso com múltiplos jogadores
├── README.md          # Documentação do projeto
├── package.json       # Configurações do projeto
└── .gitignore         # Arquivos ignorados pelo Git
```

## 🔧 Funcionalidades

- **calcularSaldoRankeadas(vitorias, derrotas)**: Calcula o saldo de vitórias
- **classificarNivel(vitorias)**: Retorna o nível do herói baseado nas vitórias
- **exibirResultado(vitorias, derrotas)**: Exibe a mensagem formatada completa

## 📝 Saída Esperada

O programa exibe uma mensagem no formato:

```
O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}
```

## 🎓 Conceitos Aplicados

### Variáveis
```javascript
const vitorias = 85;
const derrotas = 30;
const saldoVitorias = calcularSaldoRankeadas(vitorias, derrotas);
```

### Operadores
```javascript
return vitorias - derrotas; // Operação aritmética
if (vitorias >= 11 && vitorias <= 20) // Operadores de comparação e lógicos
```

### Estruturas de Decisão
```javascript
if (vitorias < 10) {
    return "Ferro";
} else if (vitorias >= 11 && vitorias <= 20) {
    return "Bronze";
}
```

### Funções
```javascript
function calcularSaldoRankeadas(vitorias, derrotas) {
    return vitorias - derrotas;
}
```

### Laços de Repetição
```javascript
for (let i = 0; i < jogadores.length; i++) {
    exibirResultado(jogadores[i].vitorias, jogadores[i].derrotas);
}
```

## 💡 Exemplos de Classificação

| Jogador | Vitórias | Derrotas | Saldo | Nível |
|---------|----------|----------|-------|--------|
| Arthas | 5 | 12 | -7 | Ferro |
| Jaina | 15 | 5 | 10 | Bronze |
| Thrall | 35 | 10 | 25 | Prata |
| Illidan | 60 | 20 | 40 | Ouro |
| Sylvanas | 85 | 40 | 45 | Diamante |
| Gul'dan | 95 | 50 | 45 | Lendário |
| Anduin | 110 | 30 | 80 | Imortal |

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

**Marcus Vasconcellos**
- GitHub: [@celloweb-ai](https://github.com/celloweb-ai)
- LinkedIn: [Marcus Vasconcellos](https://www.linkedin.com/in/marcusvasconcellos)

## 🙏 Agradecimentos

- [Digital Innovation One (DIO)](https://www.dio.me/) pelo desafio e conteúdo educacional
- Comunidade de desenvolvedores que contribuem com feedback e melhorias

---

⭐ Se este projeto foi útil para você, considere dar uma estrela!
