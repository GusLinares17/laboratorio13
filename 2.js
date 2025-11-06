function filtrarYTransformar(arr) {
    let positivos = arr.filter(num => num >= 0);
    let cuadrados = positivos.map(num => num * num);
    let suma = cuadrados.reduce((acum, val) => acum + val, 0);
    return suma;
}
let texto = prompt("Ingresa varios números separados por espacio:");
let numeros = texto.split(" ").map(Number); 
let resultado = filtrarYTransformar(numeros);
alert("La suma de los cuadrados de los números positivos es: " + resultado);
