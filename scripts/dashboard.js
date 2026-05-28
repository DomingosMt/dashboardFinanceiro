let addTransacao = []

function adicionarTransacao (event) {
  event.preventDefault()
  const desc = document.getElementById("desc").value
  const valor = parseFloat(document.getElementById("valor").value)
  const tipo = document.getElementById("tipo").value
  const dados = document.getElementById("dados")

  const transacao = {
    data: new Date().toLocaleDateString("pt-br"),
    desc,
    tipo,
    valor
  }

  console.log(transacao)

  addTransacao.push(transacao)

  dados.innerHTML = `${ addTransacao.map((item, index)=>  (
      `<tr key=${index}>
        <td class="px-6 py-4 whitespace-nowrap">${item.data}</td>
        <td class="px-6 py-4 whitespace-nowrap">${item.desc}</td>
        <td class="px-6 py-4 whitespace-nowrap">${item.tipo}</td>
        <td class="px-6 py-4 whitespace-nowrap">${item.valor}</td>
      </tr>`
    )
  ).join("")}
  `
}

console.log(addTransacao)