function contarPalabras(texto) {
    let palabras = texto.toLowerCase().split(" ");
    let mapa = new Map();
    for (let palabra of palabras) {
        if (mapa.has(palabra)) {
            mapa.set(palabra, mapa.get(palabra) + 1);
        } else {
            mapa.set(palabra, 1);
        }
    }
    let resultado = "Conteo de palabras:\n";
    for (let [palabra, cantidad] of mapa) {
        resultado += palabra + ": " + cantidad + "\n";
    }
    return resultado;
}
let texto = prompt("Ingresa un texto o frase:");
let conteo = contarPalabras(texto);
alert(conteo);
