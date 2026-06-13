// let listaUsuarios = [
//     {
//     nome : "Salles" ,
//     email : "sallesribeiro@gmail.com" , 
// }
// ]
// console.log(listaUsuarios[0].email)

//operadores
// == igual
// === estritamente igual
//!= Diferente
//!== Diferente

// let estado = "Está de férias"
// let numero1 = 10
// let numero2 = '10'

// if (numero1 > numero2 ) {
//     console.log("é maior")
// } else {
//     console.log("é menor")
// }

//exercicio 01

// let numero = Number(prompt("Digite o valor desejado:"))

// if (numero >= 0 ) {
//     alert("é positivo")
// } else {
//     alert("é negativo")
// }

//exercicio 02

// let numero = Number(prompt("Digite o valor desejado:"))

// if (numero % 2 === 0) {
//     alert ("é par") 
// } else {
//  alert ("é igual")
// }

//exercicio 03

// let numero1 = Number(prompt("Digite o primeiro numero:"))
// let numero2 = Number(prompt("Digite o segundo numero:"))

// if (numero1 > numero2) {
//     alert ("Número 1 maior que numero 2")
// } else if (numero1===numero2) {
//     alert("Numeros iguais")
// } else {
//     alert ("Numero 2 é maior")
// }


//exercicio 04

// let numero1 = Number(prompt("Digite a senha:"))

// if (numero1 === 1234 ) {
//     alert ("Acesso permitido")
// } else {
//     alert ("SENHA INCORRETA")
// }

//exercicio 04
// As	maçãs	 custam	 R$	 0,30	 cada	 se	 forem	 compradas	menos	 do	 que	 uma	
// dúzia,	 e	 R$	 0,25	 se	 forem	 compradas	 pelo	 menos	 doze.	 Escreva	 um	
// programa	 que	 leia	 o	 número	 de	 maçãs	 compradas,	 calcule	 e	 escreva	 o	
// valor	total	da	compra.

// let numeroMacas = 20

// if (numeroMacas < 12) {
//     console.log(`O numero de maças é ${numeroMacas} com um valor total de compra de R$ ${numeroMacas* 0.3 }`);
//  } else {
//      console.log(`O numero de maças é ${numeroMacas} com um valor total de compra de R$ ${numeroMacas* 0.25 }`);
//  }

// exercicio 05
// Escreva	 um	 programa	 para	 ler	 3	 valores	 inteiros	 (considere	 que	 	 não	
// serão	lidos	valores	iguais)	e	escrevê-los	em	ordem	crescente.

// let numero1
// let numero2
// let numero3 
// exercicio 06
//  Tendo	 como	 entrada	 a	 altura	 e	 o	 sexo	 (codificado	 da	 seguinte	 forma:	
// 1:feminino	 	 2:masculino)	 de	 uma	 pessoa,	 construa	 um	 programa	 que	
// calcule	e	imprima	seu	peso	ideal,	utilizando	as	seguintes	
// Fórmulas:	
// - para	homens:	(72.7 *	Altura)	– 58	
// - para	mulheres:	(62.1 *	Altura)	– 44.7

// let peso = 96
// let genero = 'M'
// let altura = 1.73

// if(genero === 'F') {
//     let pesoIdeal = (62.1 * altura) - 58
//     console.log(`Peso ideal: ${pesoIdeal.toFixed(2)}`);
// } else if (genero ==="M") {
//     let pesoIdeal = (72.7 * altura) - 58
//     console.log(`Peso ideal: ${pesoIdeal.toFixed(2)}`);
//     } else {
//     console.log("digite um valor válido");
//     }

// exercicio

// let letra = "a"

// if(letra ==="a" || letra ==="e" || letra ==="i" || letra ==="o" || letra ==="u" ) {
//  console.log("é vogal");
// } else {
//     console.log("é consoante");
// }

//  Faça um script que pede duas notas de um aluno. Em seguida ele deve calcular a média do aluno e dar o seguinte resultado:

//     A mensagem "Aprovado", se a média alcançada for maior ou igual a sete;
//     A mensagem "Reprovado", se a média for menor do que sete;
//     A mensagem "Aprovado com Distinção", se a média for igual a dez.

let nota1 = 10
let nota2 = 10

media = (nota1 + nota2) / 2 

if(media == 10) {
 console.log("Aprovado com Distinção");
} else if (media >= 7) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}



 
    