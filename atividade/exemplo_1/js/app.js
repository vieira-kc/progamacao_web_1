let nome = prompt("qual o seu nome?")
let nota1 = prompt("qual a sua primeira nota?")
let nota2 = prompt("qual a sua segunda nota?")
let notaFinal = (nota1 + nota2)/2

if (notaFinal >= 6) {
    alert("parabens voce passou"+ nome)
} else {
    alert("nota nao sastifatoria voce nao passou " + nome)
}