// Exercício 5- botão de contato

//1. Pegando o botão e o parágrafo pelo id
const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

//2. Quando clicar no botão, essa função roda
botaoContato.addEventListener("click", function () {
    //textContent é o texto que fica dentro do elemento
    botaoContato.textContent = "Contato exibido";
    paragrafoContato.textContent = "brmqueiroz@gmail.com";
});

// Exercício 6- calculadora de média

//1. Pegando os campos, o botã e o parágrafo do resultado
const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const botaoCalcular = document.getElementById("botao-calcular");
const paragrafoResultado = document.getElementById("resultado");

//2. Quando clicar em calcular...
botaoCalcular.addEventListener("click", function () {
    // o .value sempre vem como texto, então o Number() transforma em número
    // sem isso, "7" + "8" viraria "78" em vez de 15!
    const nota1 = Number(campoNota1.value);
    const nota2 = Number(campoNota2.value);

// 3. Calcula a média: primeiro soma (por isso parênteses), depois divide
   const media = (nota1 + nota2) / 2;


// 4. Mostra o resultado na tela
   paragrafoResultado.textContent = "Sua média é " + media;

// 5. Mostra se foi Aprovado ou Reprovado

   if (media >= 6) {
        paragrafoResultado.textContent = "Sua média é " + media + " - Aprovado!";
    } else {
        paragrafoResultado.textContent = "Sua média é " + media + " - Reprovado!";
    }
});



