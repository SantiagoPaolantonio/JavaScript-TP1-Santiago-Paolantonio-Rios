//1.- Escribe un programa de una sola línea que haga que aparezca en la pantalla un alert que diga “un mensaje”.

/* alert("un mensaje") */

//2.- Escribe un programa de una sola línea que escriba en la pantalla un texto que diga «Hello World» (document.write).

/* document.write("Hello World") */

//3.- Escribe un programa de una sola línea que escriba en la pantalla el resultado de sumar 3 + 5.

/* document.write(3 + 5) */

//4.- Escribe un programa de dos líneas que pida el nombre del usuario con un prompt y escriba un texto que diga «Hola nombreUsuario»

/* let userName = prompt("Escribe tu nombre de usuario");

document.write("Hola " + userName); */

//5.- Escribe un programa de tres líneas que pida un número, pida otro número y escriba el resultado de sumar estos dos números.
//Nota: Tener en cuenta la siguiente función: parseInt
//https://developer.mozilla.org/es/docs/Web/JavaScript/Referencia/Objetos_globales/parseInt

/* let num1 = parseInt(prompt("Escribe un numero"))

let num2 = parseInt(prompt("Escribe otro numero"))

document.write("la suma es " + (num1 + num2)) */

//6- Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor.

/* let num1 = parseInt(prompt("Escribe el primer numero"))

let num2 = parseInt(prompt("Escribe el segundo numero"))

if(num1 > num2){
    document.write("El numero mayor es " + num1)
} else{
    document.write("El numero mayor es " + num2)
} */

//7.- Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.

/* let num1 = parseInt(prompt("Escribe el primer numero"))

let num2 = parseInt(prompt("Escribe el segundo numero"))

let num3 = parseInt(prompt("Escribe el tercer numero")) 

num1=20
num2=30
num3=10

if(num1 > num2 && num1 > num3){

    document.write("El numero mayor es " + num1)

} else if(num2 > num1 && num2 > num3){

    document.write("El numero mayor es " + num2)

} else {
    document.write("El numero mayor es " + num3)
} */

//8.- Escribe un programa que pida un número y diga si es divisible por 2
//Ejemplo: 

//input: 10
//input: 15
//Output: El 10 es divisible por 2.
//Output: El 15 no es divisible por 2.

/* let num = parseInt(prompt("escribe el numero:"))

if (num % 2 === 0) {

    document.write("El número " + num + " es divisible por 2")

} else {

    document.write("El número " + num + " no es divisible por 2")

} */

//9.- Escribe un programa que pida una frase y escriba las vocales que aparecen

/* let frase = prompt("Escribe una frase").toLowerCase()
let vocales = ""

for (let i = 0; i < frase.length; i++) {
  let letra = frase.charAt(i)
  if ("aeiou".includes(letra) && !vocales.includes(letra)) {
    vocales += letra
  }
}

document.write("Las vocales que aparecen son: " + vocales) */

//10.- Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 (sólo hay que comprobar si lo es por uno de los cuatro)

/* let numero = +prompt("Ingrese un número:");

if (numero % 2 === 0) {

    document.write("El " + numero + " es divisible por 2")

} else if(numero % 3 === 0) {

    document.write("El " + numero + " es divisible por 3")

} else if(numero % 5 === 0) {

    document.write("El " + numero + " es divisible por 5")

} else if(numero % 7 === 0) {

    document.write("El " + numero + " es divisible por 7")

} else {

    document.write("El " + numero + " no divisible por 2, 3, 5 ni 7")

}
 */
//11.- Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible (hay que decir todos por los que es divisible)

/* let numero = +prompt("Ingrese un número:");

if (numero % 2 === 0) {

  document.write("El " + numero + " es divisible por 2 ")

} if(numero % 3 === 0) {

    document.write("El " + numero + " es divisible por 3 ")

} if(numero % 5 === 0) {

    document.write("El " + numero + " es divisible por 5 ")

} if(numero % 7 === 0) {

    document.write("El " + numero + " es divisible por 7 ")

} if(numero % 2 !== 0 && numero % 3 !== 0 && numero % 5 !== 0 && numero % 7 !== 0) {

    document.write("El " + numero + " no es divisible por 2, 3, 5 ni 7 ")

} */