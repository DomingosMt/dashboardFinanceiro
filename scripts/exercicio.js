// Crie um programa que receba a quantidade total de alunos e a quantidade dos que estão presentes e mostre a quantidade de alunos faltantes


function controleFaltas() {
    const quantidadeAlunos = Number(prompt("Digite a quantidade total de alunos: "));
    const alunosPresentes = Number(prompt("Quantos destes alunos estão presentes?"));
    
    const alunosFaltantes = quantidadeAlunos - alunosPresentes
    alert(`A quantidade de alunos faltantes é: ${alunosFaltantes}`)
}

controleFaltas()