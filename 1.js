function doblarNumeros(arr) {
    return arr.map(n => n * 2);
}
let cantidad = parseInt(prompt("¿Cuántos números vas a ingresar?"));
let numeros = [];
for (let i = 1; i <= cantidad; i++) {
    let valor = parseFloat(prompt("Número " + i + ":"));
    numeros.push(valor);
}
let resultado = doblarNumeros(numeros);
alert("Arreglo original: [" + numeros.join(", ") + "]\n" +
      "Doblados: [" + resultado.join(", ") + "]");
