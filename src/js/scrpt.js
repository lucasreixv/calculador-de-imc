function calcular() {

    // Pega o peso digitado
    var peso = parseFloat(
        document.getElementById("peso").value.replace(",", ".")
    );

    // Pega a altura digitada
    var altura = parseFloat(
        document.getElementById("altura").value.replace(",", ".")
    );

    // Pega o sexo selecionado
    var sexoSelecionado =
        document.querySelector('input[name="sexo"]:checked');



    if (
        isNaN(peso) ||
        isNaN(altura) ||
        peso <= 0 ||
        altura <= 0 ||
        sexoSelecionado === null
    ) {

        document.getElementById("mensagem").innerHTML =
            "Preencha peso, altura e sexo corretamente!";

        return;
    }


    var sexo = sexoSelecionado.value;


    var imc = peso / (altura * altura);

    document.getElementById("resultadoIMC").value =
        imc.toFixed(2);


    var pesoIdeal;

    if (sexo === "M") {

        pesoIdeal = (72.7 * altura) - 58;

    } else {

        pesoIdeal = (62.1 * altura) - 44.7;
    }

    document.getElementById("pesoIdeal").value =
        pesoIdeal.toFixed(2) + " kg";



    var texto = "";

    if (sexo === "M") {

        // MASCULINO

        if (imc > 39.9) {

            texto = "Obesidade Mórbida";

        } else if (imc >= 30) {

            texto = "Obesidade Moderada";

        } else if (imc >= 25) {

            texto = "Obesidade Leve";

        } else if (imc >= 20) {

            texto = "Peso Normal";

        } else {

            texto = "Abaixo do Peso";
        }


    } else {

        // FEMININO

        if (imc > 38.9) {

            texto = "Obesidade Mórbida";

        } else if (imc >= 29) {

            texto = "Obesidade Moderada";

        } else if (imc >= 24) {

            texto = "Obesidade Leve";

        } else if (imc >= 19) {

            texto = "Peso Normal";

        } else {

            texto = "Abaixo do Peso";
        }
    }


    document.getElementById("mensagem").innerHTML =
        "Classificação: " + texto;



    var pesoMinimoSaudavel;
    var pesoMaximoSaudavel;


    if (sexo === "M") {

        
        // Peso normal: IMC de 20 até 24,9

        pesoMinimoSaudavel =
            20 * (altura * altura);

        pesoMaximoSaudavel =
            24.9 * (altura * altura);


    } else {

       
        // Peso normal: IMC de 19 até 23,9

        pesoMinimoSaudavel =
            19 * (altura * altura);

        pesoMaximoSaudavel =
            23.9 * (altura * altura);
    }


    // Campo onde aparecerá o ajuste
    var campoAjuste =
        document.getElementById("ajustePeso");



    if (peso < pesoMinimoSaudavel) {

        // Quanto precisa ganhar

        var diferenca =
            pesoMinimoSaudavel - peso;

        campoAjuste.value =
            diferenca.toFixed(2) + " kg";


    } else if (peso > pesoMaximoSaudavel) {

        // Quanto precisa perder

        var diferenca =
            peso - pesoMaximoSaudavel;

        campoAjuste.value =
            diferenca.toFixed(2) + " kg";


    } else {

       

        campoAjuste.value =
            "0 kg";
    }
}


function limpar() {

    document.getElementById("peso").value = "";

    document.getElementById("altura").value = "";

    document.getElementById("resultadoIMC").value = "";

    document.getElementById("pesoIdeal").value = "";

    document.getElementById("ajustePeso").value = "";

    document.getElementById("mensagem").innerHTML = "";

    // Volta para feminino
    document.getElementById("feminino").checked = true;

    // Coloca o cursor no campo peso
    document.getElementById("peso").focus();
}