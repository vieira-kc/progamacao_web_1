let MaiorIdade = prompt("qual a sua idade:")

if (MaiorIdade >= 18){
    alert("escolha seu plano")
    let escolha = Number(prompt("plano basico:1 plano pro:2 plano vip:3"))

    switch(escolha){
        case 1:
            alert ("boa escolha os beneficios do plano basico são:")
            break


        case 2:
             alert ("boa escolha os beneficios do plano pro são:")
            break


        case 3:
             alert ("boa escolha os beneficios do plano vip são:")
            break

    } 
}else{
    alert("voce nao tem idade para um plano")
}