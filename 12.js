function gestionarEmpleados(empleados) {
    let mapa = new Map();
    for (let emp of empleados) {
        let area = emp.area;
        if (!mapa.has(area)) {
            mapa.set(area, { empleados: [], total: 0, cantidad: 0 });
        }
        let datos = mapa.get(area);
        datos.empleados.push(emp.nombre);
        datos.total += emp.salario;
        datos.cantidad++;
    }
    let resultado = {};
    for (let [area, datos] of mapa) {
        resultado[area] = {
            empleados: datos.empleados,
            promedio: (datos.total / datos.cantidad).toFixed(2)
        };
    }
    return resultado;
}
let texto = prompt("Ingresa los empleados (nombre-area-salario) separados por coma:");
let empleados = texto.split(",").map(item => {
    let [nombre, area, salario] = item.trim().split("-");
    return { nombre, area, salario: parseFloat(salario) };
});
let resultado = gestionarEmpleados(empleados);
let mensaje = "Resumen por áreas:\n\n";
for (let area in resultado) {
    mensaje += area + ":\n";
    mensaje += " Empleados: " + resultado[area].empleados.join(", ") + "\n";
    mensaje += " Promedio: " + resultado[area].promedio + "\n\n";
}
alert(mensaje);
