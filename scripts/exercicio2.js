const numero1 = Number(prompt("Digite o primeiro número:"));
const numero2 = Number(prompt("Digite o segundo número:"));
const numero3 = Number(prompt("Digite o terceiro número:"));

function encontraMaiorNumero(num1, num2, num3) {
    if (num1 > num2 && num1 > num3) {
        alert(`O ${num1} é o maior número!`);
    } else if (num2 > num1 && num2 > num3){
        alert(`O ${num1} é o maior número!`);
    }
}