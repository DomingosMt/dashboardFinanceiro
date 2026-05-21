
// função sem parâmetro e sem retorno
function dizerOi () {
    alert("Olá, boa noite")
}

dizerOi()

// função com parâmetro e sem retorno

function soma(num1, num2) {
    let resultado = num1 + num2

    console.log(resultado)
}

soma(7,2)

//função com parâmetro e com retorno

function subtracao(num1, num2) {
    let resultado = num1 - num2

    return resultado
}

console.log("resultado:", subtracao(20,10))

// função tipo "arrow function"
// hoisting - função do tipo function. O arquivo consegue identificar a função antes da declaração

const multiplicacao = (num1, num2) => {
    let resultado = num1 * num2
    return resultado
}

console.log(multiplicacao(3,3))

// função de callback

const frutas = ["Banana", "Maça", "Pêra", "Mamão"] // array -> lista

const filtroFrutas = frutas.filter((item) => {
    return item == "Banana"
})

console.log(filtroFrutas)