alert ("escolha seu combo")
let escolha = Number(prompt("escolha 1 para bug, 2 para deploy e 3 para senior"))


switch (escolha) {
    case 1:
         alert("combo bug hamburguer e refri")
         break
    
    case 2:
        alert("combo Deploy: Pizza e Suco")
        break


    case 3:
        alert("Combo Sênior: Salada e Água")
        break
        

    default:
        alert("ERRO! Escolha inválida")
}