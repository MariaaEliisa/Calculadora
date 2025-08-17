let outputScreen = document.getElementById("outputscreen");

// exibir valores no visor
function display(num) {
    outputScreen.value += num;
}

// limpar tudo
function Limpar() {
    outputScreen.value = "";
}

// apaga o último caractere
function del() {
    outputScreen.value = outputScreen.value.slice(0, -1);
}

// calcula o resultado
function Calcular() {
    try {
        // converte e avalia a expressão
        let result = eval(outputScreen.value);
        
        // caso o resultado não seja número ou esteja vazio
        if (isNaN(result) || result === undefined) {
            outputScreen.value = "Erro";
        } else {
            outputScreen.value = result;
        }
    } catch (error) {
        // erros de sintaxe são exibidos no visor
        outputScreen.value = "Erro";
    }
}
