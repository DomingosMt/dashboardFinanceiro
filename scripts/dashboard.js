let transacoes = []

const dados = document.getElementById("dados")
const cardEntradas = document.getElementById("cardEntradas")
const cardSaidas = document.getElementById("cardSaidas")
const cardSaldo = document.getElementById("cardSaldo")

function renderizarTab () {
    if (transacoes.length === 0) {
        dados.innerHTML = `
        <tr>
            <td colspan='4' class='text-center py-4 px-6 text-lg'>
                Nenhuma transação cadastrada.
            </td>
        </tr>
        `
    }

    calcularTotais()
}

renderizarTab()

function adicionarTransacao (event) {
  event.preventDefault()
  const desc = document.getElementById("desc").value
  const valor = parseFloat(document.getElementById("valor").value)
  const tipo = document.getElementById("tipo").value

  const transacao = {
    data: new Date().toLocaleDateString("pt-br"),
    desc,
    tipo,
    valor
  }

  console.log(transacao)

  transacoes.push(transacao)

  dados.innerHTML = `${ transacoes.map((item, index)=>  (
      `<tr key=${index}>
        <td class="px-6 py-4 whitespace-nowrap">${item.data}</td>
        <td class="px-6 py-4 whitespace-nowrap">${item.desc}</td>
        <td class="${item.tipo === "entrada" ? "text-blue-500 " : "text-red-500 "}px-6 py-4 whitespace-nowrap">${item.tipo}</td>
        <td class="px-6 py-4 whitespace-nowrap">${item.valor}</td>
      </tr>`
    )
  ).join("")}
  `

  renderizarTab()
}

function calcularTotais () {
    const entradas = transacoes.filter((transacao)=> (
        transacao.tipo === "entrada"
    )).reduce((acc, transacao)=> (acc + transacao.valor), 0)

    const saidas = transacoes.filter((transacao)=> (
        transacao.tipo === "saida"
    )).reduce((acc, transacao)=> (acc + transacao.valor), 0)

    const saldo = entradas - saidas

    cardSaldo.innerHTML = `R$ ${saldo.toFixed(2)}`
    cardEntradas.innerHTML = `R$ ${entradas.toFixed(2)}`
    cardSaidas.innerHTML = `r$ ${saidas.toFixed(2)}`

    console.log("entradas:", entradas)
    console.log("saidas:", saidas)
}