
let num1 = Number(prompt("Ingrese el primer número:"));
let num2 = Number(prompt("Ingrese el segundo número:"));
let num3 = Number(prompt("Ingrese el tercer número:"));


if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.log("Error: Debes ingresar solo números.");
} else {


    if (num1 === num2 && num2 === num3) {
        console.log("Todos los números son iguales:", num1, num2, num3);
    } else {


        let numeros = [num1, num2, num3];


        numeros.sort((a, b) => a - b);
        console.log("Orden de menor a mayor:", numeros.join(", "));


        numeros.sort((a, b) => b - a);
        console.log("Orden de mayor a menor:", numeros.join(", "));
    }
}