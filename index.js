
const prompt = require("prompt-sync")()

const alimentos = [
    {
        nome: "Arroz",
        limite: 2
    },
    {
        nome: "Feijão",
        limite: 2
    },
    {
        nome: "Farinha",
        limite: 1
    },
    {
        nome: "Mistura",
        limite: 1
    }
]

function verificarQuantidade(colheres, limite) {
    if (colheres <= limite) {
        return "Você comeu bem, não desperdiçou nada"
    } else {
        return "Você colocou mais do que deveria, desperdiçou comida"
    }
}

function classificarAlimento(nome) {
    switch (nome) {
        case "Arroz":
            return "Alimento principal"

        case "Feijão":
            return "Legume"

        case "Farinha":
            return "Acompanhamento"

        case "Mistura":
            return "Proteína ou acompanhamento"

        default:
            return "Alimento não identificado"
    }
}

let i = 0

while (i < alimentos.length) {
    alimentos[i].colheres = Number(
        prompt(`Quantas colheres de ${alimentos[i].nome} você comeu? `)
    )

    alimentos[i].resultado = verificarQuantidade(
        alimentos[i].colheres,
        alimentos[i].limite
    )

    alimentos[i].categoria = classificarAlimento(
        alimentos[i].nome
    )

    i++
}

const resumo = []

for (let i = 0; i < alimentos.length; i++) {
    const alimento = alimentos[i]

    resumo.push(`
Alimento: ${alimento.nome}
Colheres: ${alimento.colheres}
Limite: ${alimento.limite}
Categoria: ${alimento.categoria}
Resultado: ${alimento.resultado}
`)
}

console.log(resumo.join("\n"))
